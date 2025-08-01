# LiveGood Website Backend Integration Contracts

## Overview
Converting the frontend from mock data to a fully functional backend with CMS capabilities, SEO optimization, and analytics integration.

## Database Models

### 1. BlogPost Model
```python
class BlogPost:
    id: str
    title: str
    slug: str (auto-generated from title)
    excerpt: str
    content: str (Markdown supported)
    author: str
    category: str
    image_url: str
    date_published: datetime
    read_time: str
    is_published: bool
    meta_title: str (SEO)
    meta_description: str (SEO)
    created_at: datetime
    updated_at: datetime
```

### 2. FAQ Model
```python
class FAQ:
    id: str
    question: str
    answer: str
    order: int (for sorting)
    is_active: bool
    created_at: datetime
    updated_at: datetime
```

### 3. Testimonial Model
```python
class Testimonial:
    id: str
    name: str
    location: str
    text: str
    rating: int (1-5)
    is_featured: bool
    created_at: datetime
```

### 4. ContactSubmission Model
```python
class ContactSubmission:
    id: str
    name: str
    email: str
    subject: str
    message: str
    status: str (new, responded, spam)
    submitted_at: datetime
```

### 5. SiteSettings Model
```python
class SiteSettings:
    id: str
    key: str (unique)
    value: str
    description: str
    updated_at: datetime
```

## API Endpoints

### Public Endpoints (Frontend Consumption)
- `GET /api/blog/posts` - Get published blog posts (paginated)
- `GET /api/blog/posts/{slug}` - Get single blog post by slug
- `GET /api/blog/categories` - Get unique categories
- `GET /api/faq` - Get active FAQs (ordered)
- `GET /api/testimonials` - Get featured testimonials
- `POST /api/contact` - Submit contact form (integrates with Formspree)
- `GET /api/site-stats` - Get public site statistics

### Admin/CMS Endpoints
- `GET /api/admin/blog/posts` - Get all blog posts (admin)
- `POST /api/admin/blog/posts` - Create new blog post
- `PUT /api/admin/blog/posts/{id}` - Update blog post
- `DELETE /api/admin/blog/posts/{id}` - Delete blog post
- `GET /api/admin/faq` - Get all FAQs (admin)
- `POST /api/admin/faq` - Create new FAQ
- `PUT /api/admin/faq/{id}` - Update FAQ
- `DELETE /api/admin/faq/{id}` - Delete FAQ
- `GET /api/admin/testimonials` - Get all testimonials
- `POST /api/admin/testimonials` - Create testimonial
- `PUT /api/admin/testimonials/{id}` - Update testimonial
- `DELETE /api/admin/testimonials/{id}` - Delete testimonial
- `GET /api/admin/contacts` - Get contact submissions
- `PUT /api/admin/contacts/{id}` - Update contact status

## Frontend Integration Changes

### Remove Mock Data
- Delete `/app/frontend/src/mock.js`
- Update components to use API calls instead of mock data

### API Integration Points
1. **Home Page**: 
   - Fetch testimonials from `/api/testimonials`
   - Fetch site stats from `/api/site-stats`

2. **Blog Page**: 
   - Fetch posts from `/api/blog/posts`
   - Fetch categories from `/api/blog/categories`

3. **BlogPost Page**: 
   - Fetch single post from `/api/blog/posts/{slug}`

4. **FAQ Page**: 
   - Fetch FAQs from `/api/faq`

5. **Contact Page**: 
   - Submit form to `/api/contact` (Formspree integration)

### SEO Implementation
- Add React Helmet for dynamic meta tags
- Implement structured data (JSON-LD)
- Add Open Graph tags
- Add Twitter Card tags

### Analytics Integration
- Add Google Analytics 4 script
- Add GTAG configuration
- Track page views and events

## Backend Implementation Plan

### Phase 1: Database & Models
- Create MongoDB models using Motor/PyMongo
- Set up database collections with proper indexing
- Create initial data seeding script

### Phase 2: API Endpoints
- Implement all public endpoints
- Add proper error handling and validation
- Implement pagination for blog posts

### Phase 3: Admin/CMS Features
- Create admin endpoints with basic authentication
- Add file upload capability for images
- Implement slug generation and validation

### Phase 4: External Integrations
- Integrate Formspree for contact form
- Add Google Analytics setup
- Implement SEO meta tag generation

### Phase 5: Frontend Integration
- Remove mock data dependencies
- Add API service layer with axios
- Update components to use real data
- Add loading states and error handling

## Configuration Requirements

### Environment Variables (Backend)
```
MONGO_URL=existing
DB_NAME=existing
FORMSPREE_ENDPOINT=https://formspree.io/f/{your-form-id}
GOOGLE_ANALYTICS_ID=G-XXXXXXXXXX (to be provided)
ADMIN_SECRET_KEY=generated-secret-for-basic-auth
```

### Environment Variables (Frontend)
```
REACT_APP_BACKEND_URL=existing
REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

## Security Considerations
- Basic HTTP authentication for admin endpoints
- Input validation and sanitization
- Rate limiting for contact form
- CORS configuration
- SQL injection prevention (using ODM)

## Migration Strategy
1. Build backend with sample data that matches current mock data
2. Test all endpoints individually
3. Update frontend components one by one
4. Remove mock data dependencies
5. Add SEO and analytics
6. Final testing and deployment

## Success Criteria
- ✅ All pages load dynamic content from backend
- ✅ Contact form successfully submits via Formspree
- ✅ Blog posts display with proper SEO meta tags
- ✅ FAQ accordion works with database content
- ✅ Testimonials load from database
- ✅ Google Analytics tracking active
- ✅ Admin endpoints functional for content management
- ✅ Responsive design maintained
- ✅ Performance optimized (loading states, caching)

## Future Enhancements
- Image upload and management system
- Rich text editor for blog posts
- Email newsletter integration
- Advanced analytics dashboard
- User authentication system
- Comment system for blog posts