FORMIFY 3D – online продавница (MK / EN / SQ)

Супабејс поставување:
1. Создај Supabase проект и во SQL Editor изврши `supabase-setup.sql`.
   Ако проектот веќе постои, изврши ја ажурираната датотека за да ја синхронизираш шемата.
2. Во Authentication креирај го администраторскиот корисник со email и лозинка.
3. Во SQL Editor додади го корисникот во admin листата, заменувајќи ја email адресата:
   insert into public.site_admins (user_id)
   select id from auth.users where email = 'admin@example.com'
   on conflict do nothing;
4. Во `supabase-config.js` внеси ги Project URL и anon/public key од Project Settings → API.
   Никогаш не внесувај service_role key во овој frontend фајл.
5. Објави ги `index.html`, `admin.html`, `index.css`, `admin.css`, `index-app.js`, `admin-app.js`,
   `products-data.js`, `supabase-config.js`, `_headers`, `images/` и `favicon.png` на истиот домен.
   Каталогот е јавен; admin страната е достапна на `/admin.html` и бара Supabase најава.

Admin:
- Најави се со email и лозинка на администраторскиот корисник.
- Додај нова категорија со латиничен клуч, имиња на трите јазици, икона и боја. Изврши ја ажурираната `supabase-setup.sql` пред првото користење на оваа опција.
- Додај име и опис на македонски, англиски и албански; избери категорија и фотографија.
- Новите производи се чуваат во Supabase и се појавуваат во каталогот во реално време.
- Мигрираните производи може да се сокријат или повторно прикажат; производите додадени преку админот може да се избришат.
- Кога Supabase е конфигуриран, каталогот ги прикажува само активните Supabase производи. `image_path` може да биде патека во `product-images` или целосен јавен URL од истиот bucket.

Supabase шемата вклучува Row Level Security. Само корисници во `public.site_admins` можат
да менуваат производи или да прикачуваат/бришат слики. Сликите се јавно читливи за приказ во каталогот.

Безбедност:
- Supabase JS е фиксиран на верзија со SRI hash; при надградба ажурирај ги верзијата и hash заедно.
- Cloudflare Pages ги добива CSP, HSTS и останатите HTTP response headers од `_headers`. Вклучи „Always Use HTTPS“ во Cloudflare за пренасочување HTTP кон HTTPS.
- MFA е изборно; препорачливо е да го вклучиш за admin корисникот во Supabase Auth. Не прикачувај лични/приватни слики во јавниот `product-images` bucket.
