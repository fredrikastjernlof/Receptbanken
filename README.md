# 👩‍🍳 Laboration 3 – Receptbanken med Vue.js

## 🧾 Beskrivning

Detta repository innehåller en Single-Page-Application (SPA) skapad med Vue.js för Laboration 3.

Receptbanken är en applikation där jag och mina vänner kan samla recept vi tycker om eller vill prova tillsammans.

Applikationen kommunicerar med ett REST-API från en tidigare laboration via Fetch API.

---

## 🎯 Syfte

Syftet med uppgiften är att:

- Lära mig använda Vue.js för att skapa en webbapplikation
- Arbeta med komponenter, props, emits och reaktiv data
- Använda Vue Router för navigering mellan olika vyer
- Konsumera ett REST-API med Fetch API
- Kunna skapa, läsa och radera recept via webbtjänsten
- Skapa ett responsivt och användarvänligt gränssnitt

---

## 🛠️ Tekniker

Projektet är byggt med:

- Vue.js 3
- Vue Router
- JavaScript
- HTML
- CSS
- Bootstrap 5
- Fetch API
- Vite

---

## ✨ Funktionalitet

### Recept

- Visa alla sparade recept
- Visa detaljer för ett enskilt recept
- Skapa nya recept
- Redigera befintliga recept
- Ta bort recept efter bekräftelse
- Lägga till, redigera och ta bort ingredienser i receptformuläret
- Ange tillagningstid och tillagningsinstruktioner
- Markera om ett recept är testat eller inte

### Navigering

- Navigering mellan startsida, recept och Om Vue med Vue Router
- Markering av aktiv sida i huvudmenyn
- Responsiv meny för mindre skärmar med hjälp av Bootstrap

---

## ✅ Validering

Applikationen innehåller validering av receptformuläret för att ge tydlig feedback till användaren.

Exempel på funktionalitet:

- Kontroll av obligatoriska fält
- Kontroll av tillagningstid och ingrediensmängder
- Tydliga felmeddelanden vid felaktig inmatning
- Visuell felmarkering på formulärfält
- Felhantering vid misslyckade API-anrop
- Uppdatering av innehåll utan att hela sidan laddas om

---

## 🌐 Koppling till backend

Receptbanken använder ett REST-API som skapades i en tidigare laboration.

Webbtjänsten hanterar recept med CRUD-operationer och använder MongoDB för datalagring.

[Backend-repository](https://github.com/fredrikastjernlof/REST-webbtj-nst-med-backend-ramverk.git)

För att använda applikationen lokalt behöver även backend-servern vara igång.

API:et förväntas vara tillgängligt på `http://localhost:3000`.

---

## 🚀 Installation & körning

1. Klona repositoryt:

```bash
git clone REPOSITORY_URL
```

2. Installera dependencies:

```bash
npm install
```

3. Starta utvecklingsservern:

```bash
npm run dev
```

4. Starta även REST-API:et enligt instruktionerna i backend-projektet.

5. Bygg projektet:

```bash
npm run build
```

6. Förhandsgranska den byggda versionen:

```bash
npm run preview
```

---

## 🌐 Redovisning

Laborationen redovisas genom en videodemonstration av applikationens funktionalitet.

[Länk till videodemonstration](https://youtu.be/q6nWA1AI5ic) 

---

## 🙌 Det här tar jag med mig från uppgiften

- Vue påminner mycket om Angular, och jag gillar hur man kan dela upp applikationen i komponenter.
- Props och emits kändes krångligare än de faktiskt var. När jag började använda dem blev det tydligare hur komponenterna kommunicerar.
- Bootstrap gjorde det enklare att fokusera på funktionaliteten i stället för att lägga alltför mycket tid på CSS.
- Det var roligt att koppla ihop Vue-applikationen med mitt tidigare REST-API och få hela CRUD-flödet att fungera.