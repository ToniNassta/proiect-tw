Numele aplciatiei: Electronics Store

Descriere: Va fi o aplicatie web care reprezinta un magazin online al unei companii de produse electrice si electrocasnice.

modul de rulare: Se deschide fisirul index.html in browser folosind extensia Live Server, prin apasarea butonului din dreapta jos "Go Live".

campurile: id, numeProdus, statusInStoc, statusCerere.

## Stage 1 : HTML and CSSStage 1: static mockup with HTML and CSS

## AI usage

In conversatia unu am aboradat mai multe teme folosind inteligenta artificiala:

- Am preluat textul pentru etichete si denumiri de produse
- Am corectat cod HTML
- Am creat borduri
- Am corectat cod CSS
- Am intrebat despre linii de cod pe care nu le intelegeam
  Crearea de permalink-uri si altfe lucruri referitoarea la README si etapa-01.md

AI usage:[Etapa 01](https://github.com/ToniNassta/proiect-tw/blob/4cb4dc9ed635cb2d0acd50a20ffebe96d5d6aa8b/ai-log/etapa-01.md)

Tabelul cu cerintele

| ID    | Requirement                                          | Where (permalink)                                                                                                                       | How to check     |
| ----- | ---------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- | ---------------- |
| S1-R1 | README: description, fields, sample data, how to run | [README](https://github.com/ToniNassta/proiect-tw/blob/4cb4dc9ed635cb2d0acd50a20ffebe96d5d6aa8b/README.md)                              | read             |
| S1-R2 | AI usage section                                     | [Etapa 01 (etapa-01.md)](https://github.com/ToniNassta/proiect-tw/blob/4cb4dc9ed635cb2d0acd50a20ffebe96d5d6aa8b/ai-log/etapa-01.md)     | read             |
| S1-R3 | AI log for stage 1                                   | [Etapa 01 (etapa-01.md)](https://github.com/ToniNassta/proiect-tw/blob/4cb4dc9ed635cb2d0acd50a20ffebe96d5d6aa8b/ai-log/etapa-01.md)     | read             |
| S1-R4 | header, form (text + select), 3 cards with own data  | [index.html#L10-L64] (https://github.com/ToniNassta/proiect-tw/blob/00dd890bc83041608c94ad42e31674959b93bc7b/index.html#L10-L64)        | open the page    |
| S1-R5 | finished card looks different                        | [style.css#L84-L87. (.done)] (https://github.com/ToniNassta/proiect-tw/blob/00dd890bc83041608c94ad42e31674959b93bc7b/style.css#L84-L87) | look at the card |
| S1-R6 | 2 columns on desktop, 1 under 700px                  | [style.css#L89-L93 (@media)] (https://github.com/ToniNassta/proiect-tw/blob/00dd890bc83041608c94ad42e31674959b93bc7b/style.css#L89-L93) | resize < 700px   |
| S1-R7 | visible focus, readable dark theme                   | [style.css#L148-L162] (https://github.com/ToniNassta/proiect-tw/blob/00dd890bc83041608c94ad42e31674959b93bc7b/style.css#L148-L162)      | Tab; dark mode   |
| S1-R8 | commit “Stage 1” pushed                              | [Link to commits] (https://github.com/ToniNassta/proiect-tw/commits/master/)                                                            | commit history   |

## Stage 2: data logic

AI usage:[Etapa 02](https://github.com/ToniNassta/proiect-tw/blob/daf3b88b4765d7e5615cddfc1aee88ff20ec53b7/ai-log/etapa-02.md)

| ID    | Requirement                              | Where (permalink)                                                                                                                    | How to check         |
| ----- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ | -------------------- |
| S2-R1 | JS file linked, logs on page load        | [index.html#L68](https://github.com/ToniNassta/proiect-tw/blob/daf3b88b4765d7e5615cddfc1aee88ff20ec53b7/index.html#L68)              | open page, F12       |
| S2-R2 | 3+ items with id, name, state, tag       | [produse.js#L9-L34.](https://github.com/ToniNassta/proiect-tw/blob/daf3b88b4765d7e5615cddfc1aee88ff20ec53b7/produse.js#L9-L34)       | read                 |
| S2-R3 | list, count, search, add, toggle, delete | [produse.js#L44-L110](https://github.com/ToniNassta/proiect-tw/blob/daf3b88b4765d7e5615cddfc1aee88ff20ec53b7/produse.js#L44-L110)    | console output       |
| S2-R4 | add rejects empty name and invalid tag   | [produse.js#L84-L100](https://github.com/ToniNassta/proiect-tw/blob/daf3b88b4765d7e5615cddfc1aee88ff20ec53b7/produse.js#L84-L100)    | last 2 console lines |
| S2-R5 | original array unchanged after add       | [produse.js#L145-L148](https://github.com/ToniNassta/proiect-tw/blob/daf3b88b4765d7e5615cddfc1aee88ff20ec53b7/produse.js#L145-L148). | console line         |
| S2-R6 | AI log                                   | [etapa-02 (ai-log)](https://github.com/ToniNassta/proiect-tw/blob/677a929dd67d095aab36cd552222339d7736e961/ai-log/etapa-02.md)       | read                 |
| S2-R7 | commit "Stage 2" pushed                  | [link catre toate commit-urile](https://github.com/ToniNassta/proiect-tw/commits/master/)                                            | commit history       |

## Stage 3: Vite and React project

The app now lives in `frontend/`, built with Vite. The data from stage 2
moved into the main component; the list is still printed raw.

## How to run

cd frontend
npm install
npm run dev
Then open the address printed in the terminal (http://localhost:5173).

| ID    | Requirement                             | Where (permalink)                                                                                                                                   | How to check             |
| ----- | --------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------ |
| S3-R1 | npm run dev starts without errors       | [frontend/package.json](https://github.com/ToniNassta/proiect-tw/blob/f4346bf63b2e1198740dbd13f60995ac553cecaa/frontend/package.json)               | npm install, npm run dev |
| S3-R2 | app name and counter computed from data | [frontend/src/App.jsx#L35-L37](https://github.com/ToniNassta/proiect-tw/blob/f4346bf63b2e1198740dbd13f60995ac553cecaa/frontend/src/App.jsx#L35-L37) | edit data, save          |
| S3-R3 | data from README, not from the example  | [frontend/src/App.jsx#L1-L26](https://github.com/ToniNassta/proiect-tw/blob/f4346bf63b2e1198740dbd13f60995ac553cecaa/frontend/src/App.jsx#L1-L26)   | compare with README      |
| S3-R4 | stage 1 styles reused                   | [frontend/src/App.css](https://github.com/ToniNassta/proiect-tw/blob/f4346bf63b2e1198740dbd13f60995ac553cecaa/frontend/src/App.css)                 | look at the page         |
| S3-R5 | node_modules ignored, build passes      | [frontend/.gitignore](https://github.com/ToniNassta/proiect-tw/blob/f4346bf63b2e1198740dbd13f60995ac553cecaa/frontend/.gitignore)                   | npm run build            |
| S3-R6 | README Stage 3 section + AI log         | README.md, ai-log/[etapa-03.md](https://github.com/ToniNassta/proiect-tw/blob/f4346bf63b2e1198740dbd13f60995ac553cecaa/ai-log/etapa-03.md)          | read                     |
| S3-R7 | commit "Stage 3" pushed                 | [link to the commit](https://github.com/ToniNassta/proiect-tw/commits/master/)                                                                      | commit history           |

## Stage 4: components

The list is rendered from the data, through two components:

- `TaskList` receives the whole array and renders one card per item
- `TaskCard` receives a single item through props and displays it

## Tabelul 4.2: Tabelul de verificare al Etapei 4

| ID    | Requirement                         | Where (permalink)                                                                                                                                             | How to check       |
| ----- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| S4-R1 | 2+ components in src/components/    | [frontend/src/components/](https://github.com/ToniNassta/proiect-tw/tree/e84e387f764d00472a80a08138012365e44e32f6/frontend/src/components)                    | open folder        |
| S4-R2 | card receives data through props    | [ProdusCard.jsx#L8](https://github.com/ToniNassta/proiect-tw/blob/e84e387f764d00472a80a08138012365e44e32f6/frontend/src/components/ProdusCard.jsx#L8)         | read               |
| S4-R3 | map + key={id}, no console warnings | [ProdusList.jsx#L9-L10](https://github.com/ToniNassta/proiect-tw/blob/e84e387f764d00472a80a08138012365e44e32f6/frontend/src/components/ProdusList.jsx#L9-L10) | F12, Console       |
| S4-R4 | message for empty list              | [ProdusList.jsx#L5-L6](https://github.com/ToniNassta/proiect-tw/blob/e84e387f764d00472a80a08138012365e44e32f6/frontend/src/components/ProdusList.jsx#L5-L6)   | set array to []    |
| S4-R5 | state changes the card look         | [ProdusCard.jsx#L10](https://github.com/ToniNassta/proiect-tw/blob/e84e387f764d00472a80a08138012365e44e32f6/frontend/src/components/ProdusCard.jsx#L10)       | toggle a done flag |
| S4-R6 | README Stage 4 section + AI log     | [ai-log/etapa-04.md](https://github.com/ToniNassta/proiect-tw/blob/df5db633d89e6ee02b063933b8d8718ab5b10073/ai-log/etapa-04.md)                               | read               |
| S4-R7 | commit "Stage 4" pushed             | [link catre toate commit-urile](https://github.com/ToniNassta/proiect-tw/commits/master/)                                                                     | commit history     |

## Stage 5: local state and events

The list lives in React state. Checking and deleting work from the page,
and the counters in the header follow automatically. A button in the
header switches between light and dark mode. Changes are lost on refresh,
which is what stage 6 and stage 10 fix.

| ID    | Requirement                                     | Where (permalink)                                                                                                                                                                                                                                                                                           | How to check                         |
| ----- | ----------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| S5-R1 | list kept in useState, in App                   | [App.jsx#L39](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/App.jsx#L39)                                                                                                                                                                              | read                                 |
| S5-R2 | toggling changes state and card look            | [App.jsx#L231-L324](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/App.jsx#L231-L234), [ProdusCard.jsx#L17-L22](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/components/ProdusCard.jsx#L17-L22) | click a checkbox                     |
| S5-R3 | delete removes the item                         | [App.jsx#L231-L234](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/App.jsx#L231-L234), [ProdusCard.jsx#L34-L53](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/components/ProdusCard.jsx#L34-L53) | click Delete                         |
| S5-R4 | header counter derived, not in state            | [App.jsx#L115-L124](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/App.jsx#L115-L124)                                                                                                                                                                  | toggle, watch header                 |
| S5-R5 | immutable updates (no push, splice, assignment) | [App.jsx#L50-L62](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/App.jsx#L50-L62)                                                                                                                                                                      | read                                 |
| S5-R6 | light / dark toggle: state + data-theme on html | [App.jsx#L40-L46](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/App.jsx#L40-L46), [App.css#L30-L75](https://github.com/ToniNassta/proiect-tw/blob/43924193a2e90cf28313c0ad68a1953087803ec2/frontend/src/App.css#L30-L75)                              | click the button, both system themes |
| S5-R7 | no console warnings; README + AI log            | [ai-log/etapa-05.md](https://github.com/ToniNassta/proiect-tw/blob/4970d61fd08b6f1b03885f149aa801aa3471c081/ai-log/etapa-05.md)                                                                                                                                                                             | F12, Console                         |
| S5-R8 | commit "Stage 5" pushed                         | [link catre toate commit-urile](https://github.com/ToniNassta/proiect-tw/commits/master/)                                                                                                                                                                                                                   | commit history                       |

## Stage 6: data from a mock API

The list is served by json-server from `db.json`. The app fetches it on load
and shows a loading state and an error state.
npm run api # terminal 1, http://localhost:3001
npm run dev # terminal 2, http://localhost:5173

**Tabelul 6.2: Tabelul de verificare al Etapei 6**

| ID    | Requirement                          | Where (permalink)                                                                                                                                                                                                                                                 | How to check              |
| ----- | ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- |
| S6-R1 | npm run api starts, route shows JSON | [package.json#L11](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/frontend/package.json#L11), [db.json](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/frontend/db.json)          | open localhost:3001/tasks |
| S6-R2 | data no longer in React code         | [App.jsx#L40 (useState([]))](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/frontend/src/App.jsx#L40)                                                                                                                     | read                      |
| S6-R3 | loading message while waiting        | [App.jsx#252](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/frontend/src/App.jsx#L252)                                                                                                                                   | --delay 4000              |
| S6-R4 | error message when API is down       | [App.jsx#L253-L258](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/frontend/src/App.jsx#L253-L258)                                                                                                                        | stop npm run api, refresh |
| S6-R5 | fetch only in api.js, URL from env   | [api.js#L2-L8](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/frontend/src/api.js#L2-L8), [.env.example](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/frontend/.env.example#L1) | search for fetch          |
| S6-R6 | AI log                               | [ai-log/etapa-06.md](https://github.com/ToniNassta/proiect-tw/blob/d4e04d7d3738948292181283b771ad3ca86b3cfe/ai-log/etapa-06.md)                                                                                                                                   | read                      |
| S6-R7 | commit "Stage 6" pushed              | [link catre toate commiturile](https://github.com/ToniNassta/proiect-tw/commits/master/)                                                                                                                                                                          | commit history            |

## Stage 7: form and validation

Products can be added from the page. The form is controlled and validated,
and every change (add, toggle, delete) goes to the API before it shows up
in the list.

| ID    | Requirement                                                 | Where (permalink)                                                                                                                                                                                                                                                                                                                           | How to check                      |
| ----- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| S7-R1 | controlled form: value + onChange on every field            | [ProduseForm.jsx#L147-L184.](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/components/ProduseForm.jsx#L147-L184)                                                                                                                                                                      | read                              |
| S7-R2 | empty title shows an error, nothing is sent                 | [ProduseForm.jsx#L107-L121 (valideaza)](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/components/ProduseForm.jsx#L107-L121)                                                                                                                                                           | submit empty, watch Network       |
| S7-R3 | added item shows in the list and survives refresh           | [App.jsx#L52-L55(handleAdd)](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/App.jsx#L52-L55), [api.js#L24-L26](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/api.js#L24-L26)                                                     | add, refresh                      |
| S7-R4 | toggle and delete survive refresh                           | [App.jsx#L57-L78](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/App.jsx#L57-L78)                                                                                                                                                                                                      | toggle/delete, refresh            |
| S7-R5 | button disabled while sending, form cleared only on success | [ProduseForm.jsx#L192-L199](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/components/ProduseForm.jsx#L192-L199),[ProduseForm.jsx#L115-L138](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/components/ProduseForm.jsx#L115-L138) | --delay 3000; stop API and submit |
| S7-R6 | tw.json and the data-testid attributes from table 7.3       | [tw.json](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/tw.json), [ProdusCard.jsx#L11-L45](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/frontend/src/components/ProdusCard.jsx#L11-L45)                                                                  | querySelectorAll in the console   |
| S7-R7 | README Stage 7 section + AI log                             | [ai-log/etapa-07.md](https://github.com/ToniNassta/proiect-tw/blob/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/ai-log/etapa-07.md)                                                                                                                                                                                                             | read                              |
| S7-R8 | commit "Stage 7" pushed                                     | [link catre toate commit-urile](https://github.com/ToniNassta/proiect-tw/commits/317697c4abf7757cc6ddd5353d3ca8d230b5b3a2/)                                                                                                                                                                                                                 | commit history                    |

## Stage 8: routing and detail page

Three pages behind React Router: the list, a detail page at `/produseArr/:id`,
and an about page, plus a 404 page. Component styles moved to CSS Modules.

| ID    | Requirement                                                                  | Where (permalink)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | How to check                      |
| ----- | ---------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| S8-R1 | header navigation changes page without reload                                | [App.jsx](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/App.jsx#L10-L17),[Layout.jsx#L36-L62](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/components/Layout.jsx#L36-L62)                                                                                                                                                                                                                                                                                                             | click links, watch Network        |
| S8-R2 | click on an item opens its detail page                                       | [ProdusCard.jsx#L28-L36.](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/components/ProdusCard.jsx#L28-L36), [ProdusDetaliuPage.jsx](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/Pages/ProdusDetaliuPage.jsx)                                                                                                                                                                                                                                                                         | click a title                     |
| S8-R3 | refresh on the detail URL works; missing id shows an error                   | ProdusDetaliuPage.jsx#L...                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         | refresh /tasks/1, open /tasks/999 |
| S8-R4 | unknown URL shows the app 404 page                                           | [App.jsx#L15. (path="\*")](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/App.jsx#L15), [NotFoundPage.jsx](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/Pages/NotFoundPage.jsx)                                                                                                                                                                                                                                                                                                        | open /ceva                        |
| S8-R5 | each component has its .module.css; index.css only shared styles             | [src/components](https://github.com/ToniNassta/proiect-tw/tree/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/components), [src/pages](https://github.com/ToniNassta/proiect-tw/tree/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/Pages), [index.css](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/index.css)                                                                                                                                                                                                               | read                              |
| S8-R6 | data-testid attributes from tables 7.3 and 8.2; detail route /<resource>/:id | [Layout.jsx](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/components/Layout.jsx), [ProdusCard.jsx](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/components/ProdusCard.jsx), [ProdusDetaliuPage.jsx](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/Pages/ProdusDetaliuPage.jsx), [NotFoundPage.jsx](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/frontend/src/Pages/NotFoundPage.jsx) | querySelector in the console      |
| S8-R7 | README Stage 8 section + AI log                                              | [ai-log/etapa-08.md](https://github.com/ToniNassta/proiect-tw/blob/6fc7ce1d8a356de474b796a49a68d31152242198/ai-log/etapa-08.md)                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | read                              |
| S8-R8 | commit "Stage 8" pushed                                                      | [link catere toate commit-urile](https://github.com/ToniNassta/proiect-tw/commits/6fc7ce1d8a356de474b796a49a68d31152242198/)                                                                                                                                                                                                                                                                                                                                                                                                                                                                       | commit history                    |

# Stage 9: own backend

json-server is gone. The API is an Express server in `backend/`, with REST
routes, server side validation and CORS. Data is still kept in memory and
resets on restart.

# How to run

cd backend & npm install & npm run dev
cd frontend & npm install & npm run dev

## Tabelul 9.5: Tabelul de verificare al Etapei 9

| ID    | Requirement                                    | Where                                                                                                                                                                                                                                                                          | How to check                |
| ----- | ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| S9-R1 | npm run dev in backend/ starts the API on 3001 | [backend/package.json](https://github.com/ToniNassta/proiect-tw/blob/6eac3985e74b446c57063f724e9a458de1f89199/backend/package.json), [backend/src/server.js](https://github.com/ToniNassta/proiect-tw/blob/6eac3985e74b446c57063f724e9a458de1f89199/backend/src/server.js)     | run it, open /health        |
| S9-R2 | all five routes answer with the right codes    | [backend/src/routes/produse.js#L35-L89](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/routes/produse.js#L35-L89)                                                                                                                                            | curl commands from README   |
| S9-R3 | invalid data returns 400 with a clear message  | [backend/src/validation.js#L12-L22](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/validation.js#L12-L22)                                                                                                                                                    | POST with empty title       |
| S9-R4 | React app works with json-server removed       | [frontend/package.json](https://github.com/ToniNassta/proiect-tw/blob/6eac3985e74b446c57063f724e9a458de1f89199/frontend/package.json), [frontend/src/api.js#L1](https://github.com/ToniNassta/proiect-tw/blob/6eac3985e74b446c57063f724e9a458de1f89199/frontend/src/api.js#L1) | stop everything but backend |
| S9-R5 | no CORS errors in the browser console          | [backend/src/app.js#L9(cors)](https://github.com/ToniNassta/proiect-tw/blob/6eac3985e74b446c57063f724e9a458de1f89199/backend/src/app.js#L9)                                                                                                                                    | open console                |
| S9-R6 | README Stage 9 section + AI log                | [ai-log/etapa-09.md](https://github.com/ToniNassta/proiect-tw/blob/bbeeaa9e1b45a14a1ba400701806bbbaec75d9e7/ai-log/etapa-09.md)                                                                                                                                                | read                        |
| S9-R7 | commit "Stage 9" pushed                        | [link catre toate commit-urile](https://github.com/ToniNassta/proiect-tw/commits/master/)                                                                                                                                                                                      | commit history              |

## Stage 10: MariaDB and full CRUD

MariaDB runs in Docker. Data lives in three tables, with foreign keys,
parameterized queries and a JOIN that brings the category name with every
task. Editing is done on the detail page.
cp .env.example .env
docker compose up -d

**Tabelul 10.5: Ce face programul de verificare, pe cerințe**

| Cerința    | Ce face programul                                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| **S10-R1** | tabelele și cheile străine, citite din baza pornită (`SHOW TABLES`, `information_schema`)                                                   |
| **S10-R2** | un element adăugat prin API trebuie să existe și după repornirea serverului                                                                 |
| **S10-R3** | `GET /categorii` (cheia `categories` din `tw.json`) dă numele categoriilor; elementele din listă trebuie să conțină unul dintre aceste nume |
| **S10-R4** | testele din Etapa 7, plus editarea și ștergerea din pagina de detaliu (`detail-edit`, `detail-delete`)                                      |
| **S10-R5** | un titlu cu ghilimele, punct și virgulă și `DROP TABLE` se salvează și se citește intact; `GET /tasks/1 OR 1=1` nu întoarce 200             |
| **S10-R7** | `docker compose down -v`, apoi `up -d`: datele adăugate dispar, iar datele din `schema.sql` revin                                           |

Cerința S10-R6 se verifică din cod, ca până acum.

## Stage 11: authentication

Register and login with hashed passwords and JWT. Every task belongs to a
user, and the user id always comes from the token, never from the request
body. Demo accounts: ana@electronics.local and bogdan@electronics.local,
password parola123.

| ID     | Requirement                                                             | Where (permalink)                                                                                                                                                                                    | How to check                         |
| ------ | ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| S11-R1 | register creates an account; password stored only as a bcrypt hash      | [routes/auth.js#L27-L56](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/routes/auth.js#L27-L56)                                                                                    | SELECT parola_hash FROM users        |
| S11-R2 | wrong login returns 401 with a message that does not say what was wrong | [routes/auth.js#L59-L76](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/routes/auth.js#L59-L76)                                                                                    | wrong password, unknown email        |
| S11-R3 | protected route returns 401 without token                               | [app.js#L25](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/app.js#L25), [middleware/auth.js](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/middleware/auth.js) | curl without header                  |
| S11-R4 | two users see different lists                                           | [routes/produse.js (req.user.id)](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/routes/produse.js)                                                                                | log in as Ana, then Bogdan           |
| S11-R5 | another user's item gives 404 on read, update and delete                | [routes/produse.js#L29-L41 (loadProdus)](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/routes/produse.js#L29-L41)                                                                 | curl with Ana's token on Bogdan's id |
| S11-R6 | user_id comes only from req.user.id                                     | [routes/produse.js](https://github.com/ToniNassta/proiect-tw/blob/master/backend/src/routes/produse.js)                                                                                              | search for DEMO_USER_ID              |
| S11-R7 | refresh keeps the session, logout closes it                             | [AuthContext.jsx#L12-L26](https://github.com/ToniNassta/proiect-tw/blob/master/frontend/src/auth/AuthContext.jsx#L12-L26)                                                                            | refresh, then Ieșire                 |
| S11-R8 | README Stage 11 section + AI log                                        | [README.md](https://github.com/ToniNassta/proiect-tw/blob/master/README.md), [ai-log/etapa-11.md](https://github.com/ToniNassta/proiect-tw/blob/master/ai-log/etapa-11.md)                           | read                                 |
| S11-R9 | commit "Stage 11" pushed                                                | [link to the commits](https://github.com/ToniNassta/proiect-tw/commits/master/)                                                                                                                      | commit history                       |

## Status

- [x] Stage 1: static mockup
- [x] Stage 2: data logic in JavaScript
- [x] Stage 3: Vite and React project
- [x] Stage 4: components rendered from data
- [x] Stage 5: local state and events
- [x] Stage 6: data from a mock API
- [x] Stage 7: form and validation
- [x] Stage 9: own backend with Express
- [x] Stage 10: MariaDB and full CRUD
- [x] Stage 11: authentication with JWT
- [ ] Stage 12: Docker Compose
