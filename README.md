# edgarszilde.lv

Vienas lapas darbu arhīvs. Statisks HTML, ar Google Analytics tikai pēc apmeklētāja piekrišanas.

## Struktūra

```
index.html          Darbu arhīvs angliski
lv/                 Tā pati lapa un privātuma politika latviski
privacy.html        Privātuma politika
404.html            Lapa neesošām adresēm
assets/css/         Gatavais CSS (nelabot ar roku, to ģenerē no scss/)
assets/js/          main.js (gads kājenē), analytics.js (piekrišana un Google Analytics, teksti abās valodās)
assets/images/      Portrets, ikonas, attēls saišu priekšskatījumam
assets/fonts/       Inter Tight un tā licence
scss/               Stila avoti: krāsas un izmēri ir _tokens.scss
robots.txt, sitemap.xml   Meklētājiem
CNAME, .nojekyll    Vajadzīgi tikai GitHub Pages
.htaccess           Vajadzīgs tikai Apache hostingā (ieslēdz 404 lapu)
```

## Jauns darbs

Failā `index.html` (angliski) un `lv/index.html` (latviski) atrodi vajadzīgo gadu un nokopē vienu bloku:

```html
<li class="work">
  <h3 class="work__title">Nosaukums</h3>
  <div class="work__meta">
    <p class="work__client">Klients</p>
    <p class="work__tags">SD, UX, UI</p>
  </div>
  <p class="work__text">Apraksts.</p>
</li>
```

## Stila maiņa

Vajag Node.js. Pirmajā reizē `npm install`, pēc tam `npm run build` (vienreiz) vai `npm run watch` (automātiski).

## Publicēšana

Mapes saturu ieliec vietnes saknē. `node_modules/` nav jāpublicē.

## Google Analytics iestatījumi

- Measurement ID ir `assets/js/analytics.js` rindā `const GA_ID`. Ja to iztukšo, analītika un piekrišanas josla izslēdzas.
- Admin > Data collection and modification > Data retention: 2 vai 14 mēneši (privātuma politikā rakstīts "ne ilgāk kā 14").
- Google signals atstāj izslēgtu.
- Ja mainās tas, ko vāc, papildini `privacy.html`.
