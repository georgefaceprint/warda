-- ============================================================================
-- WARDA STAYS - MASAKI, DAR ES SALAAM
-- PRODUCTION SEEDING SCRIPT: REAL-WORLD MASAKI LOCATIONS & LANDMARKS
-- ============================================================================
-- Clear existing data (respecting foreign key cascades)
TRUNCATE TABLE public.nearby_amenities CASCADE;
TRUNCATE TABLE public.utilities CASCADE;
TRUNCATE TABLE public.listings CASCADE;
TRUNCATE TABLE public.properties CASCADE;

-- ============================================================================
-- 1. INSERT PROPERTIES (PREMIUM MASAKI LOCATIONS)
-- Using fixed UUIDs for referential integrity across seeded tables
-- ============================================================================
INSERT INTO public.properties (
    id, name, slug, description, category, address, masaki_zone, latitude, longitude, cover_image_url, gallery_image_urls, rating, reviews_count, is_featured
) VALUES
(
    'a1111111-1111-4111-8111-111111111111',
    'The Sea Cliff Horizon Penthouses',
    'sea-cliff-horizon-penthouses',
    'Perched directly along the dramatic limestone cliffs of Toure Drive, these ultra-luxury penthouses offer panoramic 360-degree vistas of the Indian Ocean and Bongoyo Island. Designed for executive diplomats and discerning travelers, featuring private infinity plunge pools, Italian marble bathrooms, and dedicated concierge services.',
    'penthouse',
    'Toure Drive (Adjacent to Sea Cliff Hotel), Masaki, Dar es Salaam',
    'Toure Drive',
    -6.73852000,
    39.29410000,
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    4.98,
    142,
    true
),
(
    'b2222222-2222-4222-8222-222222222222',
    'Chole Road Executive Suites & Residences',
    'chole-road-executive-suites',
    'Located in the heart of Masaki diplomatic enclave on quiet shaded Chole Road, this executive apartment complex blends modern Scandinavian minimalist interior architecture with tropical Tanzanian hardwoods. Ideal for remote workers and corporate relocations requiring high-speed fiber connectivity and 100% power redundancy.',
    'executive_apartment',
    'Plot 412, Chole Road, Masaki, Dar es Salaam',
    'Chole Road',
    -6.74891000,
    39.28340000,
    'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1600&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80'
    ],
    4.92,
    98,
    true
),
(
    'c3333333-3333-4333-8333-333333333333',
    'Haile Selassie Botanical Studios',
    'haile-selassie-botanical-studios',
    'A boutique collection of designer studio lofts situated along the vibrant Haile Selassie Road corridor. Steps away from Dar es Salaam premier dining and cafe scene. Features acoustic soundproof double-glazed windows, smart automated lighting, and an oasis rooftop garden with communal coworking lounges.',
    'studio',
    'Haile Selassie Road (Near Village Supermarket), Masaki, Dar es Salaam',
    'Haile Selassie Road',
    -6.75230000,
    39.27980000,
    'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=1600&q=80',
    ARRAY[
        'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502005229762-bff1b1c5a2c4?auto=format&fit=crop&w=1200&q=80'
    ],
    4.87,
    76,
    false
);

-- ============================================================================
-- 2. INSERT LISTINGS (DUAL-CURRENCY PRICING STRATEGY: USD & TZS)
-- Exchange Rate Baseline: 1 USD = 2,600 TZS (Standard Dar es Salaam commercial rate)
-- ============================================================================
INSERT INTO public.listings (
    id, property_id, title, stay_type, price_per_night_usd, price_per_night_tzs, monthly_rate_usd, monthly_rate_tzs, cleaning_fee_usd, cleaning_fee_tzs, security_deposit_usd, security_deposit_tzs, max_guests, bedrooms, bathrooms, square_meters, floor_level, has_ocean_view, has_private_balcony, is_available
) VALUES
-- Property 1: Sea Cliff Horizon Penthouses
(
    'd4444444-4444-4444-8444-444444444444',
    'a1111111-1111-4111-8111-111111111111',
    'The Royal Oceanfront 3-Bedroom Penthouse Suite',
    'flexible_dual',
    420.00,
    1092000.00,
    9500.00,
    24700000.00,
    60.00,
    156000.00,
    500.00,
    1300000.00,
    6,
    3,
    3,
    285,
    8,
    true,
    true,
    true
),
(
    'e5555555-5555-4555-8555-555555555555',
    'a1111111-1111-4111-8111-111111111111',
    'Cliffside 2-Bedroom Luxury Sky Residence',
    'short_term',
    295.00,
    767000.00,
    NULL,
    NULL,
    45.00,
    117000.00,
    300.00,
    780000.00,
    4,
    2,
    2,
    175,
    6,
    true,
    true,
    true
),

-- Property 2: Chole Road Executive Suites
(
    'f6666666-6666-4666-8666-666666666666',
    'b2222222-2222-4222-8222-222222222222',
    'Diplomatic 2-Bedroom Apartment with Private Garden',
    'long_term',
    185.00,
    481000.00,
    3800.00,
    9880000.00,
    35.00,
    91000.00,
    400.00,
    1040000.00,
    4,
    2,
    2,
    140,
    1,
    false,
    true,
    true
),
(
    'g7777777-7777-4777-8777-777777777777',
    'b2222222-2222-4222-8222-222222222222',
    'Nordic Deluxe 1-Bedroom Executive Suite',
    'flexible_dual',
    135.00,
    351000.00,
    2700.00,
    7020000.00,
    25.00,
    65000.00,
    250.00,
    650000.00,
    2,
    1,
    1,
    85,
    3,
    false,
    true,
    true
),

-- Property 3: Haile Selassie Botanical Studios
(
    'h8888888-8888-4888-8888-888888888888',
    'c3333333-3333-4333-8333-333333333333',
    'The Botanical Loft - Smart Tech Studio',
    'flexible_dual',
    95.00,
    247000.00,
    1850.00,
    4810000.00,
    20.00,
    52000.00,
    150.00,
    390000.00,
    2,
    1,
    1,
    55,
    2,
    false,
    true,
    true
),
(
    'i9999999-9999-4999-8999-999999999999',
    'c3333333-3333-4333-8333-333333333333',
    'Urban Oasis Corner Studio with Terrace',
    'short_term',
    110.00,
    286000.00,
    NULL,
    NULL,
    20.00,
    52000.00,
    150.00,
    390000.00,
    2,
    1,
    1,
    62,
    4,
    false,
    true,
    true
);

-- ============================================================================
-- 3. INSERT UTILITIES & AMENITIES FOR LISTINGS
-- Ensuring critical Tanzanian infrastructure requirements are represented
-- ============================================================================
INSERT INTO public.utilities (listing_id, utility_name, utility_category, description, is_included_in_rent, icon_identifier) VALUES
-- For Royal Oceanfront Penthouse
('d4444444-4444-4444-8444-444444444444', '24/7 Industrial Silent Backup Generator', 'power_backup', 'Automatic Transfer Switch (ATS) ensures zero-second power interruption during TANESCO grid outages.', true, 'zap'),
('d4444444-4444-4444-8444-444444444444', 'Dual-Source Water System (DAWASA + Deep Borehole)', 'water_security', 'On-site reverse osmosis filtration and 50,000L reserve tanks ensure constant pressurized clean water.', true, 'droplet'),
('d4444444-4444-4444-8444-444444444444', 'Dedicated Fiber Optic Internet (100 Mbps)', 'connectivity', 'Uncapped symmetrical fiber link with Starlink satellite failover backup for seamless remote video conferences.', true, 'wifi'),
('d4444444-4444-4444-8444-444444444444', 'Inverter VRF Air Conditioning in All Rooms', 'climate_control', 'Whisper-quiet climate control with independent zone temperature regulators.', true, 'wind'),
('d4444444-4444-4444-8444-444444444444', '24/7 KK Security Guards & Biometric Access', 'security', 'Armed perimeter response, CCTV surveillance, and secure subterranean elevator direct to penthouse lobby.', true, 'shield'),
('d4444444-4444-4444-8444-444444444444', 'Private Infinity Plunge Pool on Terrace', 'luxury_perk', 'Heated salt-water plunge pool overlooking the Indian Ocean.', true, 'life-buoy'),

-- For Diplomatic 2-Bedroom Apartment (Chole Road)
('f6666666-6666-4666-8666-666666666666', '24/7 Full Power Backup Generator', 'power_backup', 'Perkins 150kVA standby generator powering air conditioners, appliances, and lighting without restrictions.', true, 'zap'),
('f6666666-6666-4666-8666-666666666666', 'Purified Borehole Water Supply', 'water_security', 'Multi-stage UV and carbon filtration water system.', true, 'droplet'),
('f6666666-6666-4666-8666-666666666666', 'High-Speed Wi-Fi & Workstation Setup', 'connectivity', 'Ergonomic Herman Miller desk setup with 50 Mbps dedicated fiber internet connection.', true, 'wifi'),
('f6666666-6666-4666-8666-666666666666', 'Daily Housekeeping & Laundry Service', 'services', 'Complimentary weekday cleaning and linen change service included for long-term stays.', true, 'home'),

-- For Botanical Loft Studio (Haile Selassie)
('h8888888-8888-4888-8888-888888888888', 'Solar + Battery Inverter Hybrid Backup', 'power_backup', 'Eco-friendly Tesla Powerwall inverter system maintaining lights, Wi-Fi, and laptop charging silently 24/7.', true, 'zap'),
('h8888888-8888-4888-8888-888888888888', '5G / Fiber Dual Connectivity', 'connectivity', 'Blazing fast Wi-Fi 6 mesh network optimized for remote workers and digital nomads.', true, 'wifi'),
('h8888888-8888-4888-8888-888888888888', 'Smart Keyless Entry & Video Intercom', 'security', 'Digital keypad access and mobile app door release for effortless check-in and delivery management.', true, 'key');

-- ============================================================================
-- 4. INSERT NEARBY AMENITIES (MASAKI REAL-WORLD LANDMARKS & HOTSPOTS)
-- High-definition Unsplash architectural imagery mappings as required
-- ============================================================================
INSERT INTO public.nearby_amenities (property_id, name, category, distance_meters, walking_time_minutes, description, image_url, google_maps_url, is_masaki_landmark) VALUES
-- Attached to Property 1 (Toure Drive - Sea Cliff)
(
    'a1111111-1111-4111-8111-111111111111',
    'Karambezi Cafe',
    'Dining / Cliffside Seafood',
    150,
    2,
    'Dar es Salaam premier cliffside dining destination. Famous for giant seafood platters, fresh Indian Ocean lobster, sunset cocktails, and dramatic wooden deck seating cantilevered over the ocean waves.',
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80',
    'https://maps.google.com/?q=Karambezi+Cafe+Dar+es+Salaam',
    true
),
(
    'a1111111-1111-4111-8111-111111111111',
    'The Slipway Waterfront & Marina',
    'Attractions / Island Boats',
    1200,
    14,
    'Iconic peninsula shopping and leisure complex on theMsasani Bay waterfront. Embarkation point for traditional dhow boats and speedboats to Bongoyo and Mbudya marine reserve islands. Features craft markets and gelato boutiques.',
    'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
    'https://maps.google.com/?q=The+Slipway+Dar+es+Salaam',
    true
),

-- Attached to Property 2 (Chole Road)
(
    'b2222222-2222-4222-8222-222222222222',
    'Cafe Blanc',
    'Cafes / Remote Work',
    300,
    4,
    'An artisanal French-Tanzanian bakery and specialty coffee house. Renowned among diplomats and remote professionals for its serene shaded courtyard, buttery croissants, single-origin Kilimanjaro espresso, and reliable high-speed Wi-Fi.',
    'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1000&q=80',
    'https://maps.google.com/?q=Cafe+Blanc+Masaki',
    true
),
(
    'b2222222-2222-4222-8222-222222222222',
    'Village Supermarket Masaki',
    'Shopping / Imported Goods',
    650,
    8,
    'The premier upscale international supermarket in Dar es Salaam. Features an extensive selection of imported European cheeses, organic wines, fresh artisanal bakeries, gluten-free pantry items, and premium imported meats.',
    'https://images.unsplash.com/photo-1534723452862-4c874018d66d?auto=format&fit=crop&w=1000&q=80',
    'https://maps.google.com/?q=Village+Supermarket+Masaki',
    true
),

-- Attached to Property 3 (Haile Selassie Road)
(
    'c3333333-3333-4333-8333-333333333333',
    'Shoppers Plaza Masaki',
    'Shopping / Local Retail',
    400,
    5,
    'Comprehensive local and regional shopping hub offering everyday grocery essentials, fresh tropical Tanzanian fruits, banking ATMs, SIM card registration kiosks, and local pharmacy supplies under one air-conditioned roof.',
    'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&w=1000&q=80',
    'https://maps.google.com/?q=Shoppers+Plaza+Masaki',
    true
),
(
    'c3333333-3333-4333-8333-333333333333',
    'The Slow Leopard',
    'Nightlife / Social Hub',
    250,
    3,
    'Masaki favorite social burger bar and sports lounge. Celebrated for legendary gourmet gourmet smash burgers, ice-cold local Serengeti and Kilimanjaro beers on tap, live rugby/football broadcasts, and vibrant weekend expat gatherings.',
    'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1000&q=80',
    'https://maps.google.com/?q=The+Slow+Leopard+Masaki',
    true
);

-- Output summary verification for seeding script
SELECT 
    (SELECT COUNT(*) FROM public.properties) AS properties_seeded,
    (SELECT COUNT(*) FROM public.listings) AS listings_seeded,
    (SELECT COUNT(*) FROM public.utilities) AS utilities_seeded,
    (SELECT COUNT(*) FROM public.nearby_amenities) AS landmarks_seeded;
