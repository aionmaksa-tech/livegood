import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log(`🔄 API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ API Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.config.method?.toUpperCase()} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ API Response Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Blog API
export const blogAPI = {
  // Get all blog posts with pagination
  getPosts: async (page = 1, size = 10, category = null) => {
    const params = { page, size };
    if (category) params.category = category;
    
    const response = await apiClient.get('/blog/posts', { params });
    return response.data;
  },

  // Get single blog post by slug
  getPost: async (slug) => {
    const response = await apiClient.get(`/blog/posts/${slug}`);
    return response.data;
  },

  // Get blog categories
  getCategories: async () => {
    const response = await apiClient.get('/blog/categories');
    return response.data;
  }
};

// FAQ API
export const faqAPI = {
  // Get all active FAQs
  getFAQs: async () => {
    const response = await apiClient.get('/faq');
    return response.data;
  }
};

// Testimonial API
export const testimonialAPI = {
  // Get featured testimonials
  getTestimonials: async () => {
    const response = await apiClient.get('/testimonials');
    return response.data;
  }
};

// Site Stats API
export const siteAPI = {
  // Get site statistics
  getStats: async () => {
    const response = await apiClient.get('/site-stats');
    return response.data;
  }
};

// Contact API
export const contactAPI = {
  // Submit contact form
  submitContact: async (contactData) => {
    const response = await apiClient.post('/contact', contactData);
    return response.data;
  }
};

// Admin API (for CMS functionality)
export const adminAPI = {
  // Blog Posts
  getAllPosts: async () => {
    const response = await apiClient.get('/admin/blog/posts');
    return response.data;
  },

  createPost: async (postData) => {
    const response = await apiClient.post('/admin/blog/posts', postData);
    return response.data;
  },

  updatePost: async (postId, updateData) => {
    const response = await apiClient.put(`/admin/blog/posts/${postId}`, updateData);
    return response.data;
  },

  deletePost: async (postId) => {
    const response = await apiClient.delete(`/admin/blog/posts/${postId}`);
    return response.data;
  },

  // FAQs
  getAllFAQs: async () => {
    const response = await apiClient.get('/admin/faq');
    return response.data;
  },

  createFAQ: async (faqData) => {
    const response = await apiClient.post('/admin/faq', faqData);
    return response.data;
  },

  updateFAQ: async (faqId, updateData) => {
    const response = await apiClient.put(`/admin/faq/${faqId}`, updateData);
    return response.data;
  },

  deleteFAQ: async (faqId) => {
    const response = await apiClient.delete(`/admin/faq/${faqId}`);
    return response.data;
  },

  // Testimonials
  getAllTestimonials: async () => {
    const response = await apiClient.get('/admin/testimonials');
    return response.data;
  },

  createTestimonial: async (testimonialData) => {
    const response = await apiClient.post('/admin/testimonials', testimonialData);
    return response.data;
  },

  updateTestimonial: async (testimonialId, updateData) => {
    const response = await apiClient.put(`/admin/testimonials/${testimonialId}`, updateData);
    return response.data;
  },

  deleteTestimonial: async (testimonialId) => {
    const response = await apiClient.delete(`/admin/testimonials/${testimonialId}`);
    return response.data;
  },

  // Contacts
  getContacts: async () => {
    const response = await apiClient.get('/admin/contacts');
    return response.data;
  },

  updateContactStatus: async (contactId, status) => {
    const response = await apiClient.put(`/admin/contacts/${contactId}`, { status });
    return response.data;
  }
};

// Utility functions
export const handleAPIError = (error, fallbackMessage = 'Something went wrong') => {
  if (error.response?.data?.detail) {
    return error.response.data.detail;
  } else if (error.message) {
    return error.message;
  } else {
    return fallbackMessage;
  }
};

export const createLoadingState = () => ({
  loading: true,
  error: null,
  data: null
});

export const createSuccessState = (data) => ({
  loading: false,
  error: null,
  data
});

export const createErrorState = (error) => ({
  loading: false,
  error: handleAPIError(error),
  data: null
});

export default apiClient;