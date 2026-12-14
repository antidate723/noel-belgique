# Noël en Belgique – site cu animații (React + Vite)

## Cum pornești proiectul
1. Instalează Node.js (https://nodejs.org, versiunea LTS).
2. Deschide un terminal în folderul proiectului și rulează:
   ```
   npm install
   npm run dev
   ```
3. Deschide adresa afișată (de obicei http://localhost:5173). Modificările se văd live.

## Unde schimbi textul
**Tot textul este în `src/content.js`.** Nu trebuie să atingi alt fișier.
- Orașele sunt la `mapSection`, la sfârșitul fișierului. Fiecare oraș are o pagină întreagă: puteți scrie oricât text (intro, secțiuni nelimitate, citat, „Le saviez-vous ?”). Instrucțiunile sunt scrise chiar acolo.

## Unde pui pozele
În `public/poze/<oraș>/` (ex: `public/poze/bruxelles/1.jpg`), apoi le treci în `content.js` la `photos`.
Detalii în `public/poze/CITESTE.txt`. Dacă o poză lipsește, pe site apare un dreptunghi cu numele fișierului care lipsește.
- Poți adăuga / șterge elemente din liste (`timeline`, `traditions`, `food`, `markets`).
- Cardurile și animațiile se adaptează automat la numărul de elemente.
- La final, în `footer.credits`, pune numele echipei și al clasei.

## Pentru predare / publicare
```
npm run build
```
Rezultatul este în folderul `dist/` (poți urca acel folder pe Netlify, Vercel sau GitHub Pages).

## Ce face fiecare componentă (`src/components`)
- `Snow.jsx` – ninsoare fină și lentă pe canvas
- `Hero.jsx` – titlul, descrierea și filetul cu culorile drapelului belgian
- `Skyline.jsx` – orașul cu case în stil flamand, ferestre luminate (static)
- `Marquee.jsx` – rând static cu cuvinte-cheie
- `Intro.jsx` – textul care se aprinde cuvânt cu cuvânt la scroll
- `Countdown.jsx` – numărătoare inversă până la Crăciun
- `Timeline.jsx` – calendarul vertical, linia se umple la scroll
- `Traditions.jsx` – carduri care se întorc la click
- `MapTour.jsx` – **harta interactivă**: intră în pagină înclinată 3D, se mișcă după mouse; click pe un oraș → camera plonjează, se deschide un portal și intri în capitolul orașului. „Ville suivante” zboară direct în orașul următor. Esc sau „Fermer” te scot înapoi pe hartă.
- `CityChapter.jsx` – **capitolul unui oraș**: scena desenată sus, apoi intro, secțiuni (câte vreți), citat, bilețele „Le saviez-vous ?” și pozele polaroid care stau lângă text.
- `PhotoSlider.jsx` – sliderul de poze din fiecare oraș (merge singur, săgeți, swipe pe telefon)
- `CityScene.jsx` – desenele orașelor (cer cu stele, case, monument, chalete de târg, ghirlande), pe straturi care se mișcă diferit (parallax, inclusiv după mouse)
- `Food.jsx` – listă cu linii fine
- `Markets.jsx` – tab-uri subliniate, cu indicator care alunecă
- `Gift.jsx` – „Le saviez-vous ?”, un fapt care se afișează la click
- `Footer.jsx` – „Joyeux Noël” în franceză, neerlandeză și germană
- `Icon.jsx` – pictograme în linie (săgeată, rotire, chevron)

## Culori
Se schimbă din `:root` la începutul fișierului `src/styles.css`. Fundalul și textul sunt neutre calde, iar accentul este un chihlimbar (`--accent`).
