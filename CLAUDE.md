# AI Dictionary · TÜV AUSTRIA

AI glossary for AI ambassadors and employees of TÜV AUSTRIA. Provided by dbrains academy. English is the primary language, German is the second language. Sister project of the dbrains "KI-Wörterbuch" (separate repository, separate content).

## Structure

- `dictionary-en/<Key>.md`: English entry. `dictionary/<Key>.md`: German entry with the same file name. The file name (German term) is the key in both languages; the English display name is the `title` field.
- `dictionary/packs/<pack>/`, `dictionary-en/packs/<pack>/`: add-ons (`copilot` for Microsoft Copilot and Copilot Studio, `agentic` for agentic AI in depth).
- `internal/Curriculum.md`: chapters and order of the main dictionary. `internal/packs/<pack>.md`: curriculum per add-on.
- `internal/templates/`: templates for the generated READMEs (`README.md` English, `README.de.md` German, `README-<pack>.md`, `README-<pack>.de.md`). Never edit generated files by hand.
- `internal/generate-readme.ts` builds all READMEs. `internal/validate.ts` checks front matter, length, links, required blocks and pack rules (`--require-en` also fails on missing translations).
- `site/`: graph website (Vite, 3d-force-graph) in TÜV AUSTRIA branding. Brand colours and fonts are tokens in `site/src/style.css` and `palette()` in `site/src/main.ts`. UI texts are in `site/src/i18n.ts`. Logos are in `site/public/`.

## Working rules

- New term: create the file in `dictionary/` and `dictionary-en/`, add it to `internal/Curriculum.md` (or the pack curriculum), run `npm run validate -- --require-en` and `npm run generate`.
- Main entries never link to pack terms. Pack entries may link to main terms and to terms of any pack.
- Links between entries: `[text](./Key.md)`, first occurrence only.
- Writing rules in `internal/STYLEGUIDE.md` apply to every entry: plain language, "you", no dashes as punctuation.
- Word lists are approved by the owner before entries are written.
- Commits carry no AI attribution lines.
