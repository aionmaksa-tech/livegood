from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime
import uuid

# Blog Post Models
class BlogPost(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    slug: str
    excerpt: str
    content: str
    author: str
    category: str
    image_url: str
    date_published: datetime = Field(default_factory=datetime.utcnow)
    read_time: str
    is_published: bool = True
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class BlogPostCreate(BaseModel):
    title: str
    excerpt: str
    content: str
    author: str
    category: str
    image_url: str
    read_time: str
    is_published: bool = True
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    author: Optional[str] = None
    category: Optional[str] = None
    image_url: Optional[str] = None
    read_time: Optional[str] = None
    is_published: Optional[bool] = None
    meta_title: Optional[str] = None
    meta_description: Optional[str] = None

# FAQ Models
class FAQ(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    question: str
    answer: str
    order: int = 0
    is_active: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class FAQCreate(BaseModel):
    question: str
    answer: str
    order: int = 0
    is_active: bool = True

class FAQUpdate(BaseModel):
    question: Optional[str] = None
    answer: Optional[str] = None
    order: Optional[int] = None
    is_active: Optional[bool] = None

# Testimonial Models
class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    location: str
    text: str
    rating: int = Field(ge=1, le=5)
    is_featured: bool = True
    created_at: datetime = Field(default_factory=datetime.utcnow)

class TestimonialCreate(BaseModel):
    name: str
    location: str
    text: str
    rating: int = Field(ge=1, le=5)
    is_featured: bool = True

class TestimonialUpdate(BaseModel):
    name: Optional[str] = None
    location: Optional[str] = None
    text: Optional[str] = None
    rating: Optional[int] = Field(None, ge=1, le=5)
    is_featured: Optional[bool] = None

# Contact Models
class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    status: str = "new"  # new, responded, spam
    submitted_at: datetime = Field(default_factory=datetime.utcnow)

class ContactSubmissionCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str

class ContactSubmissionUpdate(BaseModel):
    status: str

# Site Settings Models
class SiteSettings(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    key: str
    value: str
    description: Optional[str] = None
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class SiteSettingsCreate(BaseModel):
    key: str
    value: str
    description: Optional[str] = None

class SiteSettingsUpdate(BaseModel):
    value: str
    description: Optional[str] = None

# Response Models
class BlogPostResponse(BaseModel):
    posts: List[BlogPost]
    total: int
    page: int
    size: int
    has_next: bool

class SiteStatsResponse(BaseModel):
    members_saved: str
    countries: str
    products_offered: str
    avg_savings: str
    total_blog_posts: int
    total_testimonials: int