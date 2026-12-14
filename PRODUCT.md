# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Everyone who might hire a Hawaii event planner, with equal weight: destination couples planning a Hawaii wedding from the mainland or abroad, local couples, corporate and nonprofit clients (galas, foundation dinners), and families planning celebrations of life and milestones. Most arrive comparing planners and deciding who to trust with a once-in-a-lifetime or high-stakes event.

## Product Purpose
Marketing site for neu events, a boutique wedding and event planning company in Hawaii. Success is a visitor trusting neu events enough to send an inquiry (inquiry modal / contact page).

## Positioning
Trusted for 25 years: founded in 2000 by Mona L. Hirata-Sung in Waikiki, award-winning, hundreds of weddings and events, recognized by the State of Hawai'i on its 25th anniversary. The first impression should say "the safe, proven pair of hands in Hawaii."

## Operating Context
Visitors browse on phones and desktops, often from outside Hawaii, comparing planners. The site links to The Knot, Oahu Wedding Association and Equally Wed listings. Inquiries go through a LeadConnector form in a modal.

## Capabilities and Constraints
- Next.js 15 app on Vercel; gallery and Instagram feed come from Convex.
- Home page copy and photos are fixed: a redesign keeps them exactly as they are.
- Hero photos in `public/images/hero/` are about 1024px wide; layouts must never display them larger than they hold up.
- `/old_index` (legacy look) and `/index_old` (backup of the v2 home page) are kept for reference, noindexed and out of the sitemap.

## Brand Commitments
- Name is written lowercase: "neu events". Existing logo at `public/images/logo.png`.
- Primary brand color is the mauve-taupe used on "Explore Our Services" (#685a59). Beige/sand is welcome; avoid green and teal.
- Craft bar reference: infiniteevents.com (minimalist, sophisticated, expensive-feeling).
- 25th anniversary badge (`AnniversaryBadgeV2`).

## Evidence on Hand
Real photos in `public/images/` (hero, featured, services, gallery, testimonials, awards, press), real testimonials and awards in `lib/data.ts`, team bios in `lib/about-data.ts`, press logos (The Knot, Oahu Wedding Association, Equally Wed). Do not invent awards, figures or testimonials.

## Product Principles
- Trust first: longevity, awards and real work lead over mood.
- Every kind of event belongs: weddings, events, celebrations of life, travel.
- Let the photography carry the feeling; the design stays quiet around it.
