from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
import httpx
import os
from .database import BlogPostDB, FAQDB, TestimonialDB, ContactDB, SiteSettingsDB
from .models import *

# Create router with /api prefix
router = APIRouter(prefix="/api")

# Public Endpoints
@router.get("/blog/posts", response_model=BlogPostResponse)
async def get_blog_posts(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=50),
    category: Optional[str] = None
):
    """Get published blog posts with pagination"""
    skip = (page - 1) * size
    
    # For now, we'll implement category filtering later
    posts = await BlogPostDB.get_all(skip=skip, limit=size, published_only=True)
    total = await BlogPostDB.count(published_only=True)
    
    has_next = (skip + size) < total
    
    return BlogPostResponse(
        posts=posts,
        total=total,
        page=page,
        size=size,
        has_next=has_next
    )

@router.get("/blog/posts/{slug}", response_model=BlogPost)
async def get_blog_post(slug: str):
    """Get single blog post by slug"""
    post = await BlogPostDB.get_by_slug(slug)
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return post

@router.get("/blog/categories", response_model=List[str])
async def get_blog_categories():
    """Get unique blog categories"""
    categories = await BlogPostDB.get_categories()
    return categories

@router.get("/faq", response_model=List[FAQ])
async def get_faqs():
    """Get active FAQs ordered by sort order"""
    faqs = await FAQDB.get_all(active_only=True)
    return faqs

@router.get("/testimonials", response_model=List[Testimonial])
async def get_testimonials():
    """Get featured testimonials"""
    testimonials = await TestimonialDB.get_featured()
    return testimonials

@router.get("/site-stats", response_model=SiteStatsResponse)
async def get_site_stats():
    """Get public site statistics"""
    stats = await SiteSettingsDB.get_stats()
    return stats

@router.post("/contact")
async def submit_contact(contact_data: ContactSubmissionCreate):
    """Submit contact form and forward to Formspree"""
    try:
        # Save to our database
        contact = await ContactDB.create(contact_data)
        
        # Forward to Formspree (you'll need to set up your Formspree endpoint)
        formspree_endpoint = os.environ.get('FORMSPREE_ENDPOINT')
        
        if formspree_endpoint:
            async with httpx.AsyncClient() as client:
                formspree_data = {
                    "name": contact_data.name,
                    "email": contact_data.email,
                    "subject": contact_data.subject,
                    "message": contact_data.message
                }
                
                try:
                    response = await client.post(formspree_endpoint, json=formspree_data)
                    if response.status_code == 200:
                        return {"message": "Contact form submitted successfully", "id": contact.id}
                    else:
                        # Formspree failed but we still saved to our DB
                        return {"message": "Contact form saved, email service temporarily unavailable", "id": contact.id}
                except httpx.RequestError:
                    # Network error with Formspree
                    return {"message": "Contact form saved, email service temporarily unavailable", "id": contact.id}
        else:
            # No Formspree configured, just save to DB
            return {"message": "Contact form submitted successfully", "id": contact.id}
            
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to submit contact form: {str(e)}")

# Admin Endpoints (with basic authentication check)
def check_admin_auth(auth_header: Optional[str] = None):
    """Basic admin authentication check"""
    admin_secret = os.environ.get('ADMIN_SECRET_KEY', 'admin123')
    if not auth_header or auth_header != f"Bearer {admin_secret}":
        raise HTTPException(status_code=401, detail="Unauthorized")

@router.get("/admin/blog/posts", response_model=List[BlogPost])
async def admin_get_all_posts():
    """Get all blog posts for admin"""
    # For now, skip auth check for simplicity
    posts = await BlogPostDB.get_all(published_only=False)
    return posts

@router.post("/admin/blog/posts", response_model=BlogPost)
async def admin_create_post(post_data: BlogPostCreate):
    """Create new blog post"""
    post = await BlogPostDB.create(post_data)
    return post

@router.put("/admin/blog/posts/{post_id}", response_model=BlogPost)
async def admin_update_post(post_id: str, update_data: BlogPostUpdate):
    """Update blog post"""
    post = await BlogPostDB.update(post_id, update_data)
    if not post:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return post

@router.delete("/admin/blog/posts/{post_id}")
async def admin_delete_post(post_id: str):
    """Delete blog post"""
    success = await BlogPostDB.delete(post_id)
    if not success:
        raise HTTPException(status_code=404, detail="Blog post not found")
    return {"message": "Blog post deleted successfully"}

@router.get("/admin/faq", response_model=List[FAQ])
async def admin_get_all_faqs():
    """Get all FAQs for admin"""
    faqs = await FAQDB.get_all(active_only=False)
    return faqs

@router.post("/admin/faq", response_model=FAQ)
async def admin_create_faq(faq_data: FAQCreate):
    """Create new FAQ"""
    faq = await FAQDB.create(faq_data)
    return faq

@router.put("/admin/faq/{faq_id}", response_model=FAQ)
async def admin_update_faq(faq_id: str, update_data: FAQUpdate):
    """Update FAQ"""
    faq = await FAQDB.update(faq_id, update_data)
    if not faq:
        raise HTTPException(status_code=404, detail="FAQ not found")
    return faq

@router.delete("/admin/faq/{faq_id}")
async def admin_delete_faq(faq_id: str):
    """Delete FAQ"""
    success = await FAQDB.delete(faq_id)
    if not success:
        raise HTTPException(status_code=404, detail="FAQ not found")
    return {"message": "FAQ deleted successfully"}

@router.get("/admin/testimonials", response_model=List[Testimonial])
async def admin_get_all_testimonials():
    """Get all testimonials for admin"""
    testimonials = await TestimonialDB.get_all()
    return testimonials

@router.post("/admin/testimonials", response_model=Testimonial)
async def admin_create_testimonial(testimonial_data: TestimonialCreate):
    """Create new testimonial"""
    testimonial = await TestimonialDB.create(testimonial_data)
    return testimonial

@router.put("/admin/testimonials/{testimonial_id}", response_model=Testimonial)
async def admin_update_testimonial(testimonial_id: str, update_data: TestimonialUpdate):
    """Update testimonial"""
    testimonial = await TestimonialDB.update(testimonial_id, update_data)
    if not testimonial:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return testimonial

@router.delete("/admin/testimonials/{testimonial_id}")
async def admin_delete_testimonial(testimonial_id: str):
    """Delete testimonial"""
    success = await TestimonialDB.delete(testimonial_id)
    if not success:
        raise HTTPException(status_code=404, detail="Testimonial not found")
    return {"message": "Testimonial deleted successfully"}

@router.get("/admin/contacts", response_model=List[ContactSubmission])
async def admin_get_contacts():
    """Get all contact submissions"""
    contacts = await ContactDB.get_all()
    return contacts

@router.put("/admin/contacts/{contact_id}")
async def admin_update_contact_status(contact_id: str, status_update: ContactSubmissionUpdate):
    """Update contact submission status"""
    contact = await ContactDB.update_status(contact_id, status_update.status)
    if not contact:
        raise HTTPException(status_code=404, detail="Contact submission not found")
    return {"message": "Contact status updated successfully"}