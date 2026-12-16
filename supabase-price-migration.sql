ALTER TABLE public.products
  ADD COLUMN IF NOT EXISTS price INTEGER;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conname = 'products_price_nonnegative_check'
      AND conrelid = 'public.products'::regclass
  ) THEN
    ALTER TABLE public.products
      ADD CONSTRAINT products_price_nonnegative_check
      CHECK (price IS NULL OR price >= 0);
  END IF;
END
$$;
