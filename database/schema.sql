-- ============================================================================
-- WARDA STAYS - MASAKI, DAR ES SALAAM (LUXURY BOOKING PLATFORM)
-- PRODUCTION POSTGRESQL / SUPABASE DATABASE SCHEMA MIGRATIONS
-- ============================================================================
-- Enable UUID extension for cryptographic primary keys
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable PostGIS or standard coordinate storage (using precise NUMERIC types for latitude/longitude)
-- Set timezone to East Africa Time (EAT / Dar es Salaam)
SET TIME ZONE 'Africa/Dar_es_Salaam';

-- ============================================================================
-- 1. PROPERTIES TABLE
-- Represents the physical buildings, apartment complexes, or villa estates in Masaki.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.properties (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    slug VARCHAR(255) UNIQUE NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(50) NOT NULL CHECK (category IN ('studio', 'executive_apartment', 'penthouse')),
    address VARCHAR(255) NOT NULL,
    masaki_zone VARCHAR(100) NOT NULL, -- e.g., 'Chole Road', 'Haile Selassie Road', 'Toure Drive'
    latitude NUMERIC(10, 8) NOT NULL,  -- e.g., -6.74680000 for Masaki peninsula
    longitude NUMERIC(11, 8) NOT NULL, -- e.g., 39.28950000 for Dar es Salaam coastline
    cover_image_url TEXT NOT NULL,
    gallery_image_urls TEXT[] DEFAULT '{}',
    rating NUMERIC(3, 2) NOT NULL DEFAULT 4.90 CHECK (rating >= 1.00 AND rating <= 5.00),
    reviews_count INTEGER NOT NULL DEFAULT 0 CHECK (reviews_count >= 0),
    is_featured BOOLEAN NOT NULL DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast category and zonal filtering
CREATE INDEX IF NOT EXISTS idx_properties_category ON public.properties(category);
CREATE INDEX IF NOT EXISTS idx_properties_masaki_zone ON public.properties(masaki_zone);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON public.properties(is_featured) WHERE is_featured = true;

-- ============================================================================
-- 2. LISTINGS TABLE
-- Represents specific bookable units within a property, supporting both short-term
-- (nightly) and long-term (monthly) executive rentals with dual currency pricing.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.listings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    stay_type VARCHAR(50) NOT NULL CHECK (stay_type IN ('short_term', 'long_term', 'flexible_dual')),
    
    -- Dual Currency Pricing Strategy
    -- Precise data typing: NUMERIC(10,2) for USD and NUMERIC(15,2) for Tanzanian Shillings (TZS)
    price_per_night_usd NUMERIC(10, 2) NOT NULL CHECK (price_per_night_usd >= 0),
    price_per_night_tzs NUMERIC(15, 2) NOT NULL CHECK (price_per_night_tzs >= 0),
    monthly_rate_usd NUMERIC(10, 2) CHECK (monthly_rate_usd >= 0),
    monthly_rate_tzs NUMERIC(15, 2) CHECK (monthly_rate_tzs >= 0),
    cleaning_fee_usd NUMERIC(10, 2) NOT NULL DEFAULT 25.00,
    cleaning_fee_tzs NUMERIC(15, 2) NOT NULL DEFAULT 65000.00,
    security_deposit_usd NUMERIC(10, 2) NOT NULL DEFAULT 150.00,
    security_deposit_tzs NUMERIC(15, 2) NOT NULL DEFAULT 390000.00,
    
    -- Structural Specifications
    max_guests INTEGER NOT NULL DEFAULT 2 CHECK (max_guests > 0),
    bedrooms INTEGER NOT NULL DEFAULT 1 CHECK (bedrooms >= 0),
    bathrooms INTEGER NOT NULL DEFAULT 1 CHECK (bathrooms >= 0),
    square_meters INTEGER NOT NULL CHECK (square_meters > 0),
    floor_level INTEGER NOT NULL DEFAULT 1,
    has_ocean_view BOOLEAN NOT NULL DEFAULT false,
    has_private_balcony BOOLEAN NOT NULL DEFAULT true,
    is_available BOOLEAN NOT NULL DEFAULT true,
    
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Index for fast pricing and availability searches
CREATE INDEX IF NOT EXISTS idx_listings_property_id ON public.listings(property_id);
CREATE INDEX IF NOT EXISTS idx_listings_stay_type ON public.listings(stay_type);
CREATE INDEX IF NOT EXISTS idx_listings_price_usd ON public.listings(price_per_night_usd);
CREATE INDEX IF NOT EXISTS idx_listings_price_tzs ON public.listings(price_per_night_tzs);
CREATE INDEX IF NOT EXISTS idx_listings_availability ON public.listings(is_available) WHERE is_available = true;

-- ============================================================================
-- 3. UTILITIES TABLE
-- Represents essential amenities and utilities associated with listings. In Dar es Salaam,
-- features like 24/7 Backup Generators, Borehole water systems, and fiber internet are critical.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.utilities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    listing_id UUID NOT NULL REFERENCES public.listings(id) ON DELETE CASCADE,
    utility_name VARCHAR(150) NOT NULL,
    utility_category VARCHAR(50) NOT NULL CHECK (utility_category IN ('power_backup', 'water_security', 'connectivity', 'climate_control', 'security', 'luxury_perk', 'services')),
    description TEXT,
    is_included_in_rent BOOLEAN NOT NULL DEFAULT true,
    monthly_surcharge_usd NUMERIC(10, 2) NOT NULL DEFAULT 0.00 CHECK (monthly_surcharge_usd >= 0),
    monthly_surcharge_tzs NUMERIC(15, 2) NOT NULL DEFAULT 0.00 CHECK (monthly_surcharge_tzs >= 0),
    icon_identifier VARCHAR(100) NOT NULL DEFAULT 'check-circle',
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_utilities_listing_id ON public.utilities(listing_id);
CREATE INDEX IF NOT EXISTS idx_utilities_category ON public.utilities(utility_category);

-- ============================================================================
-- 4. NEARBY_AMENITIES TABLE
-- Represents neighborhood landmarks, restaurants, cafes, supermarkets, and waterfronts in Masaki.
-- Used to dynamically seed the neighborhood guide and calculate walking times.
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.nearby_amenities (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL CHECK (category IN (
        'Dining / Cliffside Seafood',
        'Attractions / Island Boats',
        'Cafes / Remote Work',
        'Shopping / Imported Goods',
        'Shopping / Local Retail',
        'Nightlife / Social Hub',
        'Healthcare / Pharmacy',
        'Embassies / Diplomatic'
    )),
    distance_meters INTEGER NOT NULL CHECK (distance_meters >= 0),
    walking_time_minutes INTEGER NOT NULL CHECK (walking_time_minutes >= 0),
    description TEXT NOT NULL,
    image_url TEXT NOT NULL,
    google_maps_url TEXT,
    is_masaki_landmark BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_nearby_amenities_property_id ON public.nearby_amenities(property_id);
CREATE INDEX IF NOT EXISTS idx_nearby_amenities_category ON public.nearby_amenities(category);
CREATE INDEX IF NOT EXISTS idx_nearby_amenities_distance ON public.nearby_amenities(distance_meters);

-- ============================================================================
-- AUTOMATED UPDATED_AT TRIGGER FUNCTION
-- ============================================================================
CREATE OR REPLACE FUNCTION public.trigger_set_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE TRIGGER set_timestamp_properties
BEFORE UPDATE ON public.properties
FOR EACH ROW
EXECUTE FUNCTION public.trigger_set_timestamp();

CREATE OR REPLACE TRIGGER set_timestamp_listings
BEFORE UPDATE ON public.listings
FOR EACH ROW
EXECUTE FUNCTION public.trigger_set_timestamp();

-- ============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES FOR SUPABASE COMPATIBILITY
-- ============================================================================
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.utilities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.nearby_amenities ENABLE ROW LEVEL SECURITY;

-- Read policies (Public read access for all guests)
CREATE POLICY "Allow public read access on properties" ON public.properties FOR SELECT USING (true);
CREATE POLICY "Allow public read access on listings" ON public.listings FOR SELECT USING (true);
CREATE POLICY "Allow public read access on utilities" ON public.utilities FOR SELECT USING (true);
CREATE POLICY "Allow public read access on nearby_amenities" ON public.nearby_amenities FOR SELECT USING (true);
