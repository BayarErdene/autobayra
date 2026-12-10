# AutoBayra — Машин захиалга · Засвар · Түрээс (SPA)

Монголд машин захиалах, засварын газартай холбох, өдөр сараар түрээслэх үйлчилгээний сайтын **ерөнхий бүтэц** (Single Page Application).

## Гурван үндсэн цэс
| Цэс | Hash | Зорилго |
|-----|------|---------|
| Машин захиалах | `#/order` | Гадаадаас машин захиалах, үнийн тооцоонд багтах зардал |
| Засвар | `#/repair` | Засварын төрөл сонгож засварын газартай холбох, цаг товлох |
| Түрээс | `#/rental` | Өдрөөр / сараар түрээслэх, хугацаанаас хамаарсан үнийн тооцоо |

Нэмэлт: `#/home` (нүүр, дэвсгэр нь машины зурагтай hero), `#/404`.

## Ажиллуулах
```bash
npm install
npm run build:css    # Sass -> CSS (эсвэл npm run sass — watch)
npm start            # http://localhost:8080
```
`index.html`-ийг file:// гэж нээж болохгүй (ES module), заавал local server-ээр нээнэ.

## Бүтэц
```
autobayra/
├── package.json
└── src/
    ├── index.html
    ├── css/main.css           (Sass-аас compile хийгдсэн)
    ├── scss/                  main.scss + components/ + layouts/
    ├── img/                   hero-car.svg (дэвсгэр), logo.svg
    └── js/
        ├── app.js  router.js  routes.js
        ├── pages/             home, order, repair, rental, notFound
        ├── layouts/           heroLayout.js, pageLayout.js
        ├── components/        navbar, footer, featureCard, stepList, noteBox
        └── i18n/              i18n.js, translations.js  (mn / en)
```

## Дараагийн шат
- Захиалгын үнийн тооцоолуур (машины үнэ + тээвэр + татвар + хураамж)
- Засварын газрын жагсаалт (JSON) ба цаг товлолт
- Түрээсийн тарифын өгөгдөл ба өдөр/сарын тооцоолуур
