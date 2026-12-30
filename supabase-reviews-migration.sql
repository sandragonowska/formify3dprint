CREATE TABLE IF NOT EXISTS public.customer_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  display_name TEXT NOT NULL CHECK (length(btrim(display_name)) BETWEEN 1 AND 80),
  instagram_username TEXT CHECK (
    instagram_username IS NULL
    OR instagram_username ~ '^[A-Za-z0-9._]{1,30}$'
  ),
  rating SMALLINT NOT NULL DEFAULT 5 CHECK (rating BETWEEN 1 AND 5),
  review_text_mk TEXT NOT NULL CHECK (length(btrim(review_text_mk)) BETWEEN 1 AND 2000),
  review_text_en TEXT CHECK (review_text_en IS NULL OR length(review_text_en) <= 2000),
  review_text_sq TEXT CHECK (review_text_sq IS NULL OR length(review_text_sq) <= 2000),
  product_name_mk TEXT NOT NULL CHECK (length(btrim(product_name_mk)) BETWEEN 1 AND 120),
  product_name_en TEXT CHECK (product_name_en IS NULL OR length(product_name_en) <= 120),
  product_name_sq TEXT CHECK (product_name_sq IS NULL OR length(product_name_sq) <= 120),
  product_color_mk TEXT CHECK (product_color_mk IS NULL OR length(product_color_mk) <= 60),
  product_color_en TEXT CHECK (product_color_en IS NULL OR length(product_color_en) <= 60),
  product_color_sq TEXT CHECK (product_color_sq IS NULL OR length(product_color_sq) <= 60),
  city_mk TEXT CHECK (city_mk IS NULL OR length(city_mk) <= 80),
  city_en TEXT CHECK (city_en IS NULL OR length(city_en) <= 80),
  city_sq TEXT CHECK (city_sq IS NULL OR length(city_sq) <= 80),
  review_date DATE NOT NULL DEFAULT CURRENT_DATE,
  consent_to_publish BOOLEAN NOT NULL DEFAULT FALSE,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT customer_reviews_published_consent_check
    CHECK (NOT is_published OR consent_to_publish)
);

CREATE INDEX IF NOT EXISTS customer_reviews_public_order_idx
  ON public.customer_reviews (review_date DESC, created_at DESC)
  WHERE is_published AND consent_to_publish;

ALTER TABLE public.customer_reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Published customer reviews are public"
  ON public.customer_reviews;
CREATE POLICY "Published customer reviews are public"
  ON public.customer_reviews
  FOR SELECT
  TO anon, authenticated
  USING (is_published AND consent_to_publish);

DROP POLICY IF EXISTS "Site admins manage customer reviews"
  ON public.customer_reviews;
CREATE POLICY "Site admins manage customer reviews"
  ON public.customer_reviews
  FOR ALL
  TO authenticated
  USING (public.is_site_admin())
  WITH CHECK (public.is_site_admin());

GRANT SELECT ON public.customer_reviews TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON public.customer_reviews TO authenticated;

INSERT INTO public.customer_reviews (
  display_name, instagram_username, rating, review_date,
  review_text_mk, review_text_en, review_text_sq,
  product_name_mk, product_name_en, product_name_sq,
  product_color_mk, product_color_en, product_color_sq,
  city_mk, city_en, city_sq, consent_to_publish, is_published
)
SELECT
  seed.display_name, seed.instagram_username, seed.rating, seed.review_date::date,
  seed.review_text_mk, seed.review_text_en, seed.review_text_sq,
  seed.product_name_mk, seed.product_name_en, seed.product_name_sq,
  seed.product_color_mk, seed.product_color_en, seed.product_color_sq,
  seed.city_mk, seed.city_en, seed.city_sq, TRUE, TRUE
FROM (VALUES
  (
    'Vladimir', 'gonovski', 5, '2026-12-15',
    'Сликата на светло изгледа многу чисто и детално — подарокот помина одлично, а стигна точно како што се договоривме.',
    'The image looks crisp and detailed when lit — it made a wonderful gift and arrived exactly as agreed.',
    'Kur ndriçohet, fotografia duket shumë e pastër dhe me detaje — dhurata u prit shumë mirë dhe mbërriti pikërisht siç ramë dakord.',
    'Lithophane слика', 'Lithophane light picture', 'Fotografi Lithophane',
    'Бела', 'White', 'E bardhë',
    'Скопје', 'Skopje', 'Shkup'
  ),
  (
    'Nikolche', 'anakievskinikolce', 5, '2026-12-05',
    'Името излезе прецизно, без груби рабови, и бојата е иста како на сликите. Нарачката преку Viber траеше буквално минута.',
    'The name came out precise, without rough edges, and the color matches the photos. Ordering through Viber literally took a minute.',
    'Emri doli i saktë, pa skaje të ashpra, dhe ngjyra është si në fotografi. Porosia përmes Viber zgjati fjalë për fjalë një minutë.',
    'Персонализирано кутивче за накит', 'Personalized jewelry box', 'Kuti bizhuterish e personalizuar',
    'Розова', 'Pink', 'Rozë',
    'Битола', 'Bitola', 'Manastir'
  ),
  (
    'Dalibor', 'dakitrajkov', 5, '2026-12-17',
    'Приврзоците и таговите со имињата на ќерките излегоа преубави, многу убаво изработени. Од новогодишните елки и ѕвончиња сме презадоволни — сè е толку прецизно, а плус нè изненадивте и со подарок. Фала ви многу!',
    'The keychains and tags with our daughters'' names turned out beautiful and were very nicely made. We are delighted with the Christmas trees and bells — everything is so precise, and you even surprised us with a gift. Thank you so much!',
    'Varëset dhe etiketat me emrat e vajzave dolën shumë të bukura dhe të punuara me shumë kujdes. Jemi shumë të kënaqur me bredhat e Vitit të Ri dhe këmbanat — gjithçka është kaq e saktë, dhe na surprizuat edhe me një dhuratë. Ju faleminderit shumë!',
    'Приврзоци, тагови, елки и ѕвончиња', 'Name keychains, tags, trees & bells', 'Varëse me emra, etiketa, bredha dhe këmbana',
    NULL, NULL, NULL,
    'Скопје', 'Skopje', 'Shkup'
  )
) AS seed(
  display_name, instagram_username, rating, review_date,
  review_text_mk, review_text_en, review_text_sq,
  product_name_mk, product_name_en, product_name_sq,
  product_color_mk, product_color_en, product_color_sq,
  city_mk, city_en, city_sq
)
WHERE NOT EXISTS (
  SELECT 1
  FROM public.customer_reviews AS existing
  WHERE existing.instagram_username = seed.instagram_username
    AND existing.review_date = seed.review_date::date
);
