# Your Style — loyiha

Ochish: VS Code → papkani oching → index.html ustida o'ng tugma → "Open with Live Server".

## Kontent qayerda?  (Supabase'ga ko'chirishga tayyor)
js/data/gallery.js   24 interyer rasmi   (jadval: gallery_items)
js/data/articles.js  10 maqola           (jadval: articles)
js/data/videos.js    9 YouTube video     (jadval: videos)
js/data/news.js      8 namuna maqola     (jadval: news)
js/data/colors.js    ranglar ma'lumoti
Matn uz/ru/en: locales/*.json (interfeys), uslublar matni ham shu yerda.

## Rasmni almashtirish
Hamma rasm Pexels'dan. Fayllarda "px: 29149090" — bu Pexels rasm raqami.
Boshqa rasm qo'yish: pexels.com da rasmni toping, manzili oxiridagi raqamni (masalan .../photo/nom-1234567/) px ga yozing.
Rasm yuklanmasa, avtomatik zaxira rasm ko'rinadi.

## Videoni almashtirish
"yt: ..." — YouTube manzilidagi v= dan keyingi qism.

## Tarjimalar (uz / ru / en)
- Interfeys matnlari: `locales/*.json`.
- Kontent (galereya, maqola, video, yangilik, ranglar): inglizcha asl fayllar `js/data/*.js`, tarjimalar `js/data/tr-uz.js` va `js/data/tr-ru.js` (id bo'yicha).
- Yangi element qo'shsangiz, uni uchala tilda ham qo'shing (aks holda inglizcha ko'rinadi).
- Hero rasmi: `index.html` ichida `data-px="30666576"` ni boshqa Pexels raqamiga almashtiring.
