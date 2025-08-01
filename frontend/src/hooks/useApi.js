import { useState, useEffect, useCallback } from 'react';
import { createLoadingState, createSuccessState, createErrorState } from '../services/api';

// Custom hook for API calls with loading states
export const useApi = (apiCall, dependencies = []) => {
  const [state, setState] = useState(createLoadingState());

  const fetchData = useCallback(async () => {
    try {
      setState(createLoadingState());
      const data = await apiCall();
      setState(createSuccessState(data));
    } catch (error) {
      setState(createErrorState(error));
    }
  }, dependencies);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return {
    ...state,
    refetch: fetchData
  };
};

// Hook for API calls that need to be triggered manually
export const useApiCall = () => {
  const [state, setState] = useState({
    loading: false,
    error: null,
    data: null
  });

  const execute = useCallback(async (apiCall) => {
    try {
      setState(createLoadingState());
      const data = await apiCall();
      setState(createSuccessState(data));
      return data;
    } catch (error) {
      setState(createErrorState(error));
      throw error;
    }
  }, []);

  return {
    ...state,
    execute
  };
};

// Hook for paginated data
export const usePaginatedApi = (apiCall, initialPage = 1, pageSize = 10) => {
  const [state, setState] = useState(createLoadingState());
  const [page, setPage] = useState(initialPage);

  const fetchData = useCallback(async (pageNum = page) => {
    try {
      setState(prev => ({ ...prev, loading: true }));
      const data = await apiCall(pageNum, pageSize);
      setState(createSuccessState(data));
    } catch (error) {
      setState(createErrorState(error));
    }
  }, [apiCall, page, pageSize]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const nextPage = useCallback(() => {
    if (state.data?.has_next) {
      const nextPageNum = page + 1;
      setPage(nextPageNum);
      fetchData(nextPageNum);
    }
  }, [state.data?.has_next, page, fetchData]);

  const previousPage = useCallback(() => {
    if (page > 1) {
      const prevPageNum = page - 1;
      setPage(prevPageNum);
      fetchData(prevPageNum);
    }
  }, [page, fetchData]);

  const goToPage = useCallback((pageNum) => {
    setPage(pageNum);
    fetchData(pageNum);
  }, [fetchData]);

  return {
    ...state,
    page,
    nextPage,
    previousPage,
    goToPage,
    refetch: fetchData,
    hasNext: state.data?.has_next || false,
    hasPrevious: page > 1,
    total: state.data?.total || 0
  };
};

export default useApi;