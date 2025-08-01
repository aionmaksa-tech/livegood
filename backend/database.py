from motor.motor_asyncio import AsyncIOMotorClient
from typing import List, Optional
from datetime import datetime
import os
import re
from .models import *

# Database connection
mongo_url = os.environ.get('MONGO_URL')
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get('DB_NAME', 'livegood')]

# Collections
blog_posts_collection = db.blog_posts
faqs_collection = db.faqs
testimonials_collection = db.testimonials
contacts_collection = db.contacts
site_settings_collection = db.site_settings

def generate_slug(title: str) -> str:
    """Generate URL-friendly slug from title"""
    slug = title.lower()
    slug = re.sub(r'[^\w\s-]', '', slug)
    slug = re.sub(r'[-\s]+', '-', slug)
    return slug.strip('-')

# Blog Post Operations
class BlogPostDB:
    @staticmethod
    async def create(post_data: BlogPostCreate) -> BlogPost:
        post_dict = post_data.dict()
        post_dict['slug'] = generate_slug(post_data.title)
        post = BlogPost(**post_dict)
        
        # Set meta fields if not provided
        if not post.meta_title:
            post.meta_title = post.title
        if not post.meta_description:
            post.meta_description = post.excerpt
        
        await blog_posts_collection.insert_one(post.dict())
        return post
    
    @staticmethod
    async def get_all(skip: int = 0, limit: int = 10, published_only: bool = True) -> List[BlogPost]:
        query = {"is_published": True} if published_only else {}
        cursor = blog_posts_collection.find(query).sort("date_published", -1).skip(skip).limit(limit)
        posts = await cursor.to_list(length=limit)
        return [BlogPost(**post) for post in posts]
    
    @staticmethod
    async def get_by_slug(slug: str) -> Optional[BlogPost]:
        post = await blog_posts_collection.find_one({"slug": slug, "is_published": True})
        return BlogPost(**post) if post else None
    
    @staticmethod
    async def get_by_id(post_id: str) -> Optional[BlogPost]:
        post = await blog_posts_collection.find_one({"id": post_id})
        return BlogPost(**post) if post else None
    
    @staticmethod
    async def update(post_id: str, update_data: BlogPostUpdate) -> Optional[BlogPost]:
        update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
        if 'title' in update_dict:
            update_dict['slug'] = generate_slug(update_dict['title'])
        update_dict['updated_at'] = datetime.utcnow()
        
        result = await blog_posts_collection.update_one(
            {"id": post_id}, 
            {"$set": update_dict}
        )
        if result.modified_count:
            return await BlogPostDB.get_by_id(post_id)
        return None
    
    @staticmethod
    async def delete(post_id: str) -> bool:
        result = await blog_posts_collection.delete_one({"id": post_id})
        return result.deleted_count > 0
    
    @staticmethod
    async def get_categories() -> List[str]:
        categories = await blog_posts_collection.distinct("category", {"is_published": True})
        return categories
    
    @staticmethod
    async def count(published_only: bool = True) -> int:
        query = {"is_published": True} if published_only else {}
        return await blog_posts_collection.count_documents(query)

# FAQ Operations
class FAQDB:
    @staticmethod
    async def create(faq_data: FAQCreate) -> FAQ:
        faq = FAQ(**faq_data.dict())
        await faqs_collection.insert_one(faq.dict())
        return faq
    
    @staticmethod
    async def get_all(active_only: bool = True) -> List[FAQ]:
        query = {"is_active": True} if active_only else {}
        cursor = faqs_collection.find(query).sort("order", 1)
        faqs = await cursor.to_list(length=None)
        return [FAQ(**faq) for faq in faqs]
    
    @staticmethod
    async def get_by_id(faq_id: str) -> Optional[FAQ]:
        faq = await faqs_collection.find_one({"id": faq_id})
        return FAQ(**faq) if faq else None
    
    @staticmethod
    async def update(faq_id: str, update_data: FAQUpdate) -> Optional[FAQ]:
        update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
        update_dict['updated_at'] = datetime.utcnow()
        
        result = await faqs_collection.update_one(
            {"id": faq_id}, 
            {"$set": update_dict}
        )
        if result.modified_count:
            return await FAQDB.get_by_id(faq_id)
        return None
    
    @staticmethod
    async def delete(faq_id: str) -> bool:
        result = await faqs_collection.delete_one({"id": faq_id})
        return result.deleted_count > 0

# Testimonial Operations
class TestimonialDB:
    @staticmethod
    async def create(testimonial_data: TestimonialCreate) -> Testimonial:
        testimonial = Testimonial(**testimonial_data.dict())
        await testimonials_collection.insert_one(testimonial.dict())
        return testimonial
    
    @staticmethod
    async def get_featured() -> List[Testimonial]:
        cursor = testimonials_collection.find({"is_featured": True}).sort("created_at", -1)
        testimonials = await cursor.to_list(length=None)
        return [Testimonial(**testimonial) for testimonial in testimonials]
    
    @staticmethod
    async def get_all() -> List[Testimonial]:
        cursor = testimonials_collection.find({}).sort("created_at", -1)
        testimonials = await cursor.to_list(length=None)
        return [Testimonial(**testimonial) for testimonial in testimonials]
    
    @staticmethod
    async def get_by_id(testimonial_id: str) -> Optional[Testimonial]:
        testimonial = await testimonials_collection.find_one({"id": testimonial_id})
        return Testimonial(**testimonial) if testimonial else None
    
    @staticmethod
    async def update(testimonial_id: str, update_data: TestimonialUpdate) -> Optional[Testimonial]:
        update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
        
        result = await testimonials_collection.update_one(
            {"id": testimonial_id}, 
            {"$set": update_dict}
        )
        if result.modified_count:
            return await TestimonialDB.get_by_id(testimonial_id)
        return None
    
    @staticmethod
    async def delete(testimonial_id: str) -> bool:
        result = await testimonials_collection.delete_one({"id": testimonial_id})
        return result.deleted_count > 0
    
    @staticmethod
    async def count() -> int:
        return await testimonials_collection.count_documents({"is_featured": True})

# Contact Operations
class ContactDB:
    @staticmethod
    async def create(contact_data: ContactSubmissionCreate) -> ContactSubmission:
        contact = ContactSubmission(**contact_data.dict())
        await contacts_collection.insert_one(contact.dict())
        return contact
    
    @staticmethod
    async def get_all() -> List[ContactSubmission]:
        cursor = contacts_collection.find({}).sort("submitted_at", -1)
        contacts = await cursor.to_list(length=None)
        return [ContactSubmission(**contact) for contact in contacts]
    
    @staticmethod
    async def update_status(contact_id: str, status: str) -> Optional[ContactSubmission]:
        result = await contacts_collection.update_one(
            {"id": contact_id}, 
            {"$set": {"status": status}}
        )
        if result.modified_count:
            contact = await contacts_collection.find_one({"id": contact_id})
            return ContactSubmission(**contact) if contact else None
        return None

# Site Settings Operations
class SiteSettingsDB:
    @staticmethod
    async def get_stats() -> SiteStatsResponse:
        # Get current stats
        total_posts = await BlogPostDB.count(published_only=True)
        total_testimonials = await TestimonialDB.count()
        
        return SiteStatsResponse(
            members_saved="Over $2.5M",
            countries="25+", 
            products_offered="15+",
            avg_savings="75%",
            total_blog_posts=total_posts,
            total_testimonials=total_testimonials
        )
    
    @staticmethod
    async def get_setting(key: str) -> Optional[str]:
        setting = await site_settings_collection.find_one({"key": key})
        return setting["value"] if setting else None
    
    @staticmethod
    async def set_setting(key: str, value: str, description: str = None) -> SiteSettings:
        setting_data = {
            "key": key,
            "value": value,
            "description": description,
            "updated_at": datetime.utcnow()
        }
        
        # Upsert the setting
        await site_settings_collection.update_one(
            {"key": key},
            {"$set": setting_data},
            upsert=True
        )
        
        setting = await site_settings_collection.find_one({"key": key})
        return SiteSettings(**setting)