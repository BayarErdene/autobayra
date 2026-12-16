# AutoBayra — SPA (машин захиалга · засвар · түрээс)

Номын 2.10–2.13 бүлгийн SPA жишээг **авто үйлчилгээ** сэдвээр бүрэн өөрчилсөн төсөл.

## Онцлог

- Hash-based SPA router (`#/home`, `#/order`, `#/repair`, `#/rental`)
- Олон хэл: **Монгол (mn) · English (en) · Русский (ru)** — товчлуураар ээлжлэн солино
- Машин захиалгын каталог, үнийн тооцоо (тээвэр, гааль, үйлчилгээний хураамж)
- Засварын газрын жагсаалт
- Түрээсийн калькулятор
- Бодит машины зурагтай hero background

## Ажиллуулах

```bash
# Ямар ч статик сервер
npx serve .
# эсвэл
python3 -m http.server 8080
```

Дараа нь `http://localhost:8080` дээр нээнэ.

## GitHub Pages

Энэ хавтсыг `username.github.io/autobayra/` руу push хийнэ.

Одоогийн live: https://bayarerdene.github.io/autobayra/

## Бүтэц

```
index.html
css/main.css
js/app.js, router.js, routes.js, config.js
js/i18n/          — орчуулга (mn/en/ru)
js/pages/         — хуудас бүр
js/components/    — UI эд анги
js/services/      — өгөгдөл, үнэ, зураг
data/             — cars, shops, rentals, images JSON
img/              — logo, hero, cars/*
```

## Өөрчлөлт (энэ хувилбар)

1. Орос хэл нэмсэн (`ru` translations + 3-хэлний toggle)
2. Hero дэвсгэрийг **бодит машины зураг** болгосон (`img/hero-car-real.jpg`)
3. Машины өгөгдөлд `ru` талбар нэмсэн
4. Дизайн: hero overlay-г бодит зурагт тохируулж тодруулсан
