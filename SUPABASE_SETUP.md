# Supabase Setup for CiX Luxury App

## Database Tables

Run these SQL commands in your Supabase SQL editor:

### 1. Users Table (Auto-created by Supabase Auth)
```sql
-- Users are automatically managed by Supabase Auth
-- No additional setup needed
```

### 2. Products Table
```sql
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  category VARCHAR(100),
  subcategory VARCHAR(100),
  images TEXT[],
  sizes VARCHAR(50)[],
  colors VARCHAR(50)[],
  material VARCHAR(100),
  care_instructions TEXT,
  styling_tips TEXT,
  in_stock BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Cart Items Table
```sql
CREATE TABLE cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);
```

### 4. Orders Table
```sql
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  total_amount DECIMAL(10,2) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  shipping_address JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Order Items Table
```sql
CREATE TABLE order_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 6. Wishlist Table
```sql
CREATE TABLE wishlist (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);
```

## Row Level Security (RLS)

Enable RLS and create policies:

```sql
-- Enable RLS on all tables
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE wishlist ENABLE ROW LEVEL SECURITY;

-- Products: Anyone can read
CREATE POLICY "Products are viewable by everyone" ON products
  FOR SELECT USING (true);

-- Cart items: Users can only see their own
CREATE POLICY "Users can view own cart items" ON cart_items
  FOR ALL USING (auth.uid() = user_id);

-- Orders: Users can only see their own
CREATE POLICY "Users can view own orders" ON orders
  FOR ALL USING (auth.uid() = user_id);

-- Order items: Users can only see their own
CREATE POLICY "Users can view own order items" ON order_items
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM orders WHERE orders.id = order_items.order_id AND orders.user_id = auth.uid()
    )
  );

-- Wishlist: Users can only see their own
CREATE POLICY "Users can view own wishlist" ON wishlist
  FOR ALL USING (auth.uid() = user_id);
```

## Sample Data

Insert some sample products:

```sql
INSERT INTO products (name, description, price, category, images) VALUES
('Elegant Evening Dress', 'A stunning evening dress crafted from the finest silk.', 599.00, 'Dresses', ARRAY['https://example.com/dress1.jpg']),
('Classic Watch', 'Timeless design meets modern precision.', 1299.00, 'Watches', ARRAY['https://example.com/watch1.jpg']),
('Luxury Handbag', 'Premium leather handbag with gold accents.', 899.00, 'Accessories', ARRAY['https://example.com/bag1.jpg']),
('Designer Sunglasses', 'Sophisticated eyewear for the modern woman.', 299.00, 'Accessories', ARRAY['https://example.com/sunglasses1.jpg']);
```

## Environment Variables

Set these in your Supabase project:

1. Go to Settings > API
2. Copy the URL and anon key
3. Add to your app's environment variables:
   - `EXPO_PUBLIC_SUPABASE_URL`
   - `EXPO_PUBLIC_SUPABASE_ANON_KEY`

## Testing

1. Create a test user account
2. Add products to cart
3. Complete checkout process
4. Verify orders are created in the database

The app is now ready with a simple, clean Supabase backend!
