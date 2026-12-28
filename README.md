# edgarszilde.lv

Vienas lapas darbu arhīvs. Statisks HTML, ar Google Analytics tikai pēc apmeklētāja piekrišanas.

## Pirms publicēšanas

Failā `assets/js/analytics.js` ieraksti Google Analytics Measurement ID rindā `const GA_ID = "";`. Kamēr tas ir tukšs, analītika un piekrišanas josla ir izslēgtas.

## Struktūra

```
index.html          Darbu arhīvs
privacy.html        Privātuma politika
404.html            Lapa neesošām adresēm
assets/css/         Gatavais CSS (nelabot ar roku, to ģenerē no scss/)
assets/js/          main.js (gads kājenē), analytics.js (piekrišana un Google Analytics)
assets/images/      Portrets, ikonas, attēls saišu priekšskatījumam
assets/fonts/       Inter Tight un tā licence
scss/               Stila avoti: krāsas un izmēri ir _tokens.scss
robots.txt, sitemap.xml   Meklētājiem
CNAME, .nojekyll    Vajadzīgi tikai GitHub Pages
.htaccess           Vajadzīgs tikai Apache hostingā (ieslēdz 404 lapu)
```

## Jauns darbs

Failā `index.html` atrodi vajadzīgo gadu un nokopē vienu bloku:

```html
<li class="work">
  <h3 class="work__title">Nosaukums</h3>
  <p class="work__client">Klients</p>
  <p class="work__text">Apraksts.</p>
</li>
```

## Stila maiņa

Vajag Node.js. Pirmajā reizē `npm install`, pēc tam `npm run build` (vienreiz) vai `npm run watch` (automātiski).

## Publicēšana

Mapes saturu ieliec vietnes saknē. `node_modules/` nav jāpublicē.

## Google Analytics iestatījumi

- Admin > Data collection and modification > Data retention: 2 vai 14 mēneši (privātuma politikā rakstīts "ne ilgāk kā 14").
- Google signals atstāj izslēgtu.
- Ja mainās tas, ko vāc, papildini `privacy.html`.
