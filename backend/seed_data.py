from datetime import datetime, timedelta
from .database import BlogPostDB, FAQDB, TestimonialDB, SiteSettingsDB
from .models import BlogPostCreate, FAQCreate, TestimonialCreate

async def seed_initial_data():
    """Seed the database with initial data matching the mock data"""
    
    # Seed Blog Posts
    blog_posts_data = [
        {
            "title": "The Science Behind Premium Supplements: Why Quality Matters",
            "excerpt": "Discover how LiveGood's commitment to premium ingredients and third-party testing ensures you get the most from your wellness routine.",
            "content": """When it comes to supplements, quality makes all the difference. LiveGood's approach to wellness products goes beyond just affordable pricing – we prioritize premium ingredients, rigorous testing, and transparent sourcing.

## What Sets Premium Supplements Apart

Premium supplements differ from cheaper alternatives in several key ways:

- **Third-party testing**: Every batch is independently verified for purity and potency
- **Bioavailable forms**: We use forms of nutrients your body can actually absorb
- **No artificial fillers**: Clean formulations without unnecessary additives
- **GMP certified facilities**: Manufactured to pharmaceutical standards

## The LiveGood Difference

Our commitment to quality means you can trust that what's on the label is what's in the bottle. This attention to detail, combined with our direct-to-consumer model, allows us to offer premium products at up to 75% less than retail prices.

Whether you're looking to support your daily wellness routine or exploring income opportunities through our affiliate program, quality should never be compromised.""",
            "author": "LiveGood Team",
            "category": "Health & Wellness",
            "read_time": "5 min read",
            "image_url": "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop",
            "meta_title": "The Science Behind Premium Supplements - LiveGood Quality Standards",
            "meta_description": "Learn why LiveGood's premium supplement quality matters. Third-party testing, bioavailable forms, and GMP certification ensure maximum effectiveness."
        },
        {
            "title": "Building Passive Income: A Modern Approach to Network Marketing",
            "excerpt": "Learn how LiveGood's innovative 2x15 matrix system creates sustainable income opportunities without the traditional MLM drawbacks.",
            "content": """Network marketing has evolved, and LiveGood represents the next generation of affiliate opportunities. Our 2x15 matrix compensation plan offers a fair, transparent way to build passive income.

## Understanding the 2x15 Matrix

Unlike traditional MLM structures that favor early adopters, our matrix system:

- **Limits width to 2 positions**: Everyone starts on equal footing
- **Goes 15 levels deep**: Creates substantial earning potential
- **No auto-ship requirements**: Join for the products you actually want
- **Global accessibility**: Opportunity available worldwide

## Why This Model Works

The beauty of the 2x15 matrix lies in its simplicity and fairness:

1. **Lower barrier to entry**: $49.95 monthly membership vs. hundreds elsewhere
2. **Real product value**: Premium supplements at wholesale prices
3. **Passive income potential**: Earnings from your entire matrix, not just personal sales
4. **Sustainable growth**: Model designed for long-term success

## Getting Started

Success in network marketing comes down to consistency and authentic sharing. With LiveGood's quality products and fair compensation plan, you have the foundation for sustainable income growth.""",
            "author": "Marketing Team",
            "category": "Business",
            "read_time": "7 min read",
            "image_url": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
            "meta_title": "Building Passive Income with LiveGood's 2x15 Matrix System",
            "meta_description": "Discover how LiveGood's fair 2x15 matrix compensation plan creates sustainable passive income without traditional MLM drawbacks."
        },
        {
            "title": "5 Essential Nutrients Your Body Needs Daily",
            "excerpt": "Explore the fundamental nutrients that support optimal health and discover how to ensure you're getting enough through diet and supplementation.",
            "content": """Maintaining optimal health requires consistent intake of essential nutrients. While a balanced diet is the foundation, high-quality supplements can help fill nutritional gaps in our modern lifestyle.

## The Essential Five

### 1. Vitamin D3
Often called the "sunshine vitamin," D3 supports immune function, bone health, and mood regulation. Most people don't get enough from sun exposure alone.

### 2. Omega-3 Fatty Acids
These healthy fats support heart health, brain function, and reduce inflammation throughout the body.

### 3. Magnesium
Involved in over 300 enzymatic reactions, magnesium supports muscle function, energy production, and stress management.

### 4. Vitamin B12
Essential for energy metabolism, nerve function, and red blood cell formation. Particularly important for those following plant-based diets.

### 5. Probiotics
Support digestive health and immune function by maintaining a healthy gut microbiome.

## Quality Matters

When choosing supplements, look for:
- Third-party testing for purity
- Bioavailable forms of nutrients
- GMP certified manufacturing
- Transparent ingredient sourcing

LiveGood's commitment to these standards ensures you're getting premium nutrition at accessible prices, supporting both your health and your wallet.""",
            "author": "Nutrition Team",
            "category": "Nutrition",
            "read_time": "6 min read",
            "image_url": "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?w=800&h=400&fit=crop",
            "meta_title": "5 Essential Daily Nutrients for Optimal Health - LiveGood Guide",
            "meta_description": "Learn about 5 essential nutrients your body needs daily: Vitamin D3, Omega-3s, Magnesium, B12, and Probiotics. Quality supplementation tips included."
        }
    ]
    
    for blog_data in blog_posts_data:
        blog_post = BlogPostCreate(**blog_data)
        await BlogPostDB.create(blog_post)
    
    # Seed FAQs
    faq_data = [
        {
            "question": "What exactly is LiveGood?",
            "answer": "LiveGood is a membership-based wellness company that offers premium health products at wholesale prices. Members save up to 75% on high-quality supplements while having the opportunity to earn income through our affiliate program.",
            "order": 1
        },
        {
            "question": "How does the 2x15 matrix compensation plan work?",
            "answer": "The 2x15 matrix means you can have 2 people directly under you, and the matrix goes 15 levels deep. You earn commissions from everyone in your matrix, not just your direct referrals. This creates potential for significant passive income as your matrix fills.",
            "order": 2
        },
        {
            "question": "Is there a monthly auto-ship requirement?",
            "answer": "No! Unlike traditional MLM companies, LiveGood doesn't require expensive monthly auto-ship orders. You only purchase products you actually want and need.",
            "order": 3
        },
        {
            "question": "What makes LiveGood products different from store-bought supplements?",
            "answer": "LiveGood products are manufactured in GMP-certified facilities, third-party tested for purity and potency, and made with premium bioavailable ingredients. We cut out retail markups, offering pharmaceutical-grade supplements at wholesale prices.",
            "order": 4
        },
        {
            "question": "How much does it cost to join LiveGood?",
            "answer": "Membership is just $49.95 per month or $499.95 annually. This gives you access to wholesale pricing on all products and the ability to participate in the compensation plan.",
            "order": 5
        },
        {
            "question": "Can I make money without recruiting others?",
            "answer": "While the biggest income potential comes from building a team, you can earn retail commissions by selling products directly to customers. However, the matrix system is designed to create passive income through team building.",
            "order": 6
        },
        {
            "question": "Is LiveGood available internationally?",
            "answer": "Yes! LiveGood is expanding globally and is currently available in multiple countries. Check the official website for the most current list of available markets.",
            "order": 7
        },
        {
            "question": "What kind of support do new members receive?",
            "answer": "New members get access to training materials, marketing tools, and ongoing support from their sponsor and the LiveGood community. There are regular training calls and resources to help you succeed.",
            "order": 8
        },
        {
            "question": "Are the products safe and tested?",
            "answer": "Absolutely. All LiveGood products are manufactured in FDA-registered, GMP-certified facilities and undergo rigorous third-party testing for purity, potency, and safety.",
            "order": 9
        },
        {
            "question": "How do I get started?",
            "answer": "Simply click any 'Join Now' button on this website to visit the LiveGood enrollment page. Choose your membership type, and you'll have immediate access to wholesale pricing and business opportunity.",
            "order": 10
        }
    ]
    
    for faq in faq_data:
        faq_item = FAQCreate(**faq)
        await FAQDB.create(faq_item)
    
    # Seed Testimonials
    testimonial_data = [
        {
            "name": "Sarah Johnson",
            "location": "California, USA",
            "text": "I've been using LiveGood supplements for 6 months now, and the quality is outstanding. Plus, I'm saving over $200 monthly compared to what I was paying at the health store.",
            "rating": 5
        },
        {
            "name": "Mike Chen",
            "location": "Ontario, Canada",
            "text": "The income opportunity is real. I started part-time and now I'm earning enough to cover all my family's supplement needs plus extra income every month.",
            "rating": 5
        },
        {
            "name": "Emma Rodriguez",
            "location": "Texas, USA", 
            "text": "What I love about LiveGood is the transparency. No hidden fees, no forced purchases, just quality products at honest prices.",
            "rating": 5
        }
    ]
    
    for testimonial in testimonial_data:
        testimonial_item = TestimonialCreate(**testimonial)
        await TestimonialDB.create(testimonial_item)
    
    print("✅ Initial data seeded successfully!")

async def check_and_seed():
    """Check if data exists, if not seed it"""
    try:
        # Check if we already have data
        blog_count = await BlogPostDB.count()
        if blog_count == 0:
            await seed_initial_data()
        else:
            print(f"✅ Database already has {blog_count} blog posts, skipping seed")
    except Exception as e:
        print(f"❌ Error during seeding: {e}")
        # If error, try to seed anyway
        await seed_initial_data()