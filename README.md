# Character Generator

A single-file web app that rolls a complete fictional character: name, bio, background, story, family, secret and goal. Fill in the details you already know, leave the rest blank, and the generator randomizes everything else.

The project is three plain files (HTML, CSS and JavaScript) with no build step and no libraries.

## Features

- **Full character sheet:** name, role, age, gender, setting, story style, two personality traits, bio, background, story, family, secret and goal.
- **Random or custom:** every input is optional. Anything left empty is randomized.
- **Eight settings:** Fantasy, Sci-fi, Modern, Ancient world, Medieval, Renaissance, 18th century and 19th century. Each has its own surnames, jobs, places and story events.
- **Four story styles:** Epic, Drama, Action and Historical. The style changes the stakes and the closing line of the story.
- **Family generator:** marital status plus sons and daughters. Each child gets an age, labeled Child, Teen or Adult.
- **Pronoun-aware text:** male, female and non-binary characters get matching pronouns and verb forms (he is, she is, they are).
- **Possibility counter:** shows how many different characters are possible with your current input.
- **Surprise me:** clears every field and rolls a fully random character.
- **Copy text:** copies the whole sheet as plain text to the clipboard.
- **Light and dark mode:** follows the system setting, and works on phones and desktops.

## How to use

1. Open `index.html` in any modern browser. No server or install is needed. Keep `style.css` and `script.js` in the same folder.
2. Optionally fill in the **Your input** panel on the left.
3. Click **Generate character** to roll a new character.
4. Click **Surprise me** to reset all fields and randomize everything.
5. Click **Copy text** to copy the character sheet.

The page loads the Alegreya fonts from Google Fonts. Without an internet connection it falls back to Georgia and system fonts, and everything else still works.

## Input fields

| Field | Type | Notes |
| --- | --- | --- |
| Name | Text, up to 40 characters | Random first and last name if empty |
| Gender | Random / Male / Female / Non-binary | Controls pronouns and the first-name pool |
| Age | Number, 1 to 120 | Random from 18 to 80 if empty |
| Setting | Dropdown | Picks the surnames, jobs, places and events |
| Story style | Random / Epic / Drama / Action / Historical | Changes the stakes and ending of the story |
| Role or job | Text, up to 40 characters | Random job for the setting if empty |
| Story keyword | Text, up to 60 characters | Worked into the story as a recurring clue |
| Marital status | Dropdown | Random if empty. Characters under 21 only roll Single, In a relationship or Engaged |
| Sons / Daughters | Number, 0 to 9 each | If both are empty, the number of children is random (0 to 4) |

## Character sheet sections

- **Header:** name, role, and chips for age, gender, setting, story style and the two traits.
- **Bio:** a short introduction.
- **Background:** childhood, the traits it shaped, and a personal weakness.
- **Story:** a starting event, a goal, the stakes and an ending, plus your keyword if you gave one.
- **Family:** marital status and the sons and daughters with their life stage and age.
- **Secret and Goal:** shown side by side.

### Family rules

- Children are always at least 18 years younger than the character.
- If a character is under 18, no children are generated. If you asked for children anyway, the sheet says "too young for children".
- Children are listed oldest first.

## How many possibilities?

With every field left empty, the counter in the app shows about **37 quintillion** (3.7 × 10¹⁹) combinations. Each field you fill in removes that part of the randomness and lowers the number.

## How it works

- All text comes from word lists stored in one JavaScript object, `D`, near the top of `script.js`. Each list is organized by setting (`D.place.fantasy`, `D.job.scifi`, `D.event.c19` and so on).
- Story sentences use placeholders such as `{n}` (first name), `{s}` (he/she/they), `{o}` (him/her/them), `{p}` (his/her/their) and `{is}`, `{was}`, `{has}` (verb forms). The `fill()` function replaces them based on the character's gender.
- `build()` assembles a character from the form values and random picks. `render()` draws the sheet and stores a plain-text copy for the Copy button. `total()` updates the possibility counter.
- User-entered text is HTML-escaped before it is shown on the page.

## Customizing

- **Add names, jobs, places or events:** add entries to the matching list in `D`. Keep each list's structure the same.
- **Add a new setting:** add lists for `last`, `job`, `place` and `event` under a new key, add an `<option>` to the Setting dropdown, add its label to the `gl` object in `render()`, and add the key to the random picker in `build()`.
- **Change colors:** edit the CSS variables at the top of `style.css`. Dark-mode values are defined separately.

## Project structure

```
index.html   # page markup, links to the CSS and JavaScript
style.css    # all styles, including light and dark themes
script.js    # word lists, generator logic and button handlers
README.md
```

## Browser support

Any current browser (Chrome, Edge, Firefox, Safari, mobile browsers). The Copy button uses the Clipboard API and falls back to an older copy method when it is unavailable.
