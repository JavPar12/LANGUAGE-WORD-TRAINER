# Language Word Trainer

WDD 330 final project. A web app to learn vocabulary: translate words and phrases,
read definitions and examples, save words in custom lists and practice them with
flashcards (spaced repetition and daily streak). It starts with Portuguese (BR),
and new languages are added by editing one configuration file.

Built with plain HTML, CSS and JavaScript (ES modules). No frameworks and no
external JavaScript libraries.

## Pages

| Page | File | What it does |
|---|---|---|
| Search | `index.html` | Translate (MyMemory), definitions and examples (Wiktionary), recent searches, save to a list |
| My Words | `my-words.html` | Search, filter (language, list), sort, paginate and delete saved words |
| Practice | `practice.html` | Flashcards, "I knew it" / "Review again", session stats and streak |

## Features

* Translate words and phrases, with definitions and examples.
* Custom vocabulary lists, filters, sorting and pagination.
* Flashcards with spaced repetition (Leitner boxes) and a daily streak.
* **Starter deck:** one click adds about 360 of the most common Portuguese (BR)
  words, in 11 themed lists, with Spanish or English meanings (it follows the
  "From" language).
* **Interface language:** English, Spanish or Portuguese (selector in the header,
  saved in localStorage; the first visit follows the language of the browser).
  Dictionary definitions stay in English because Wiktionary provides them in English.

## External data

* **MyMemory Translation API** - translated text, match quality, and alternative
  translations (quality, usage count, subject).
* **Wiktionary REST API** - part of speech, definitions and example sentences.
* **Free Dictionary API** (backup) - used when Wiktionary fails or has no entry.
* **localStorage** - saved words, lists, recent searches, language settings,
  spaced-repetition data (box and due date) and streak.

## Project structure

```
index.html / my-words.html / practice.html
css/styles.css
images/logo.svg
js/
  languages.js      language configuration (add new languages here)
  i18n.js           texts of the interface in English, Spanish and Portuguese
  starter-deck.js   starter deck data (add words here) and the code that installs it
  storage.js        safe localStorage wrapper
  settings.js       learning and source language
  vocabulary.js     saved words, lists, filters, spaced repetition
  progress.js       streak and cards reviewed today
  flashcards.js     one practice session
  api.js            MyMemory and Wiktionary requests
  ui.js             helpers to build the page safely
  app.js            shared objects and header/footer setup
  utils.js          date, shuffle, id and debounce helpers
  search-page.js    controller of the Search page
  words-page.js     controller of the My Words page
  practice-page.js  controller of the Practice page
```

## Run it on your computer

ES modules do not work when you open the file directly (`file://`), so use a
local server:

* VS Code: install the "Live Server" extension and click "Go Live", or
* terminal: `npx serve` in this folder.

## Check the code

```
npm install
npm run lint
```

## Publish it (GitHub Pages)

1. Upload this folder to a GitHub repository.
2. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Open the URL that GitHub shows. All paths are relative, so it works inside the
   repository sub-folder.

## How to add a language

Open `js/languages.js` and add one object to `LEARNING_LANGUAGES`:

```js
{ code: 'es', name: 'Spanish', wiktionaryCode: 'es' }
```

`code` is the MyMemory language code and `wiktionaryCode` is the language code
used by Wiktionary. Nothing else has to change.

## How to add words to the starter deck

Open `js/starter-deck.js` and add one line to any list:
`['word in Portuguese', 'palabra en español', 'word in English']`.
To add a whole new language, add a new key (for example `'fr'`) to `STARTER_DECKS`.

## How to add or change interface texts

Every text lives in `js/i18n.js`. Add the same key to the `en`, `es` and `pt`
blocks, then use it in the HTML with `data-i18n="key"` or in JavaScript with `t("key")`.

## AI assistance statement (CSE Generative AI Usage Policy)

AI tools, including Claude (Anthropic), were used as support during the development of this project. I used AI to help with some parts of the source code, styling, and logo creation, as well as to understand certain programming concepts and troubleshoot problems during development.

The project idea, planning, design decisions, testing, and review of the final implementation were carried out by me. I also made adjustments to the code and styling to fit the goals and requirements of the project.

AI tool reference:

Claude (Anthropic), used during December 2026. https://claude.ai/

## Credits

Translations by [MyMemory](https://mymemory.translated.net/). Dictionary data
from [Wiktionary](https://en.wiktionary.org/) (CC BY-SA 4.0).
