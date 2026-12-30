# Formify 3D

### Personalized 3D-printed products and gifts

Formify 3D is an online catalog for discovering personalized 3D-printed gifts, decorations, accessories, and toys. Browse products by category, review their photos and descriptions, and send an order request through WhatsApp, Viber, or Instagram.

The site is available in Macedonian, English, and Albanian. Product codes and direct product links help customers identify the item they are asking about. Availability, personalization options, pricing, and delivery are confirmed directly with Formify 3D. Delivery is available across North Macedonia.

This website is a product catalog and order-request channel; submitting a request does not itself confirm an order.

### Managing customer reviews

Run `supabase-reviews-migration.sql` once in the Supabase SQL Editor before using the Reviews tab in `admin.html`. The migration creates the reviews table and access policies, and copies the three current public reviews into it.

In Admin, add the customer's original review, product, rating, date, and optional Instagram username. Confirm the customer's permission before saving; new reviews stay unpublished unless “Објави ја веднаш на сајтот” is selected. Only reviews with publication consent and the published status are returned to the public site. Profile photos are not required; the site uses the reviewer's initial.

Visit [formify3d.org](https://formify3d.org/).

