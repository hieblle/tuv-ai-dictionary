export type Lang = "de" | "en";

type Strings = {
  title: string;
  titleHtml: string;
  brandTitle: string;
  providedBy: string;
  about: string;
  licenseLabel: string;
  license: string;
  infoBody: (count: number, packs: string[]) => string;
  dictionary: string;
  hiddenTerms: string;
  showHidden: (n: number) => string;
  showAll: string;
  hideAll: string;
  searchPlaceholder: string;
  noResults: string;
  hiddenMatches: (n: number) => string;
  hint: string;
  chapter: string;
  chapters: string;
  explanation: string;
  misconception: string;
  dialogue: string;
  connectedWith: string;
  extension: string;
  stand: string;
  terms: (n: number) => string;
  readInDictionary: string;
  copyLink: string;
  copyMarkdown: string;
  linkCopied: string;
  markdownCopied: string;
  copyFailed: string;
  start: string;
  end: string;
  theme: string;
  close: string;
};

export const UI: Record<Lang, Strings> = {
  de: {
    title: "KI-Wörterbuch · TÜV AUSTRIA",
    titleHtml: "KI-Wörterbuch",
    brandTitle: "KI-Wörterbuch",
    providedBy: "bereitgestellt von",
    about: "Über",
    licenseLabel: "Lizenz",
    license:
      "Inhalte von dbrains academy, CC BY 4.0. Code MIT. TÜV AUSTRIA und das TÜV-AUSTRIA-Logo sind Marken von TÜV AUSTRIA.",
    infoBody: (count, packs) =>
      `<p>Prompt, Kontextfenster, Grounding, Agent, Harness: Die Begriffe rund um KI fallen in jedem Workshop und bei jeder Copilot-Einführung, und oft weiß niemand genau, was sie bedeuten.</p>
       <p>Dieses Wörterbuch erklärt ${count} Begriffe in einfacher Sprache, mit Beispielen aus dem Arbeitsalltag. Die Begriffe sind als Netz dargestellt, weil sie zusammenhängen: Klick auf einen Begriff und folge den Verbindungen.</p>
       <p>Über die Kapitelliste rechts unten blendest du Kapitel ein und aus.${packs.length ? ` Dort findest du auch ${packs.length === 1 ? "die Erweiterung" : "die Erweiterungen"} ${packs.join(" und ")} mit vertiefenden Begriffen, standardmäßig ausgeblendet.` : ""}</p>
       <p>Für AI Ambassadors und Mitarbeitende von TÜV AUSTRIA. Bereitgestellt von <a href="https://dbrains.academy" target="_blank" rel="noopener">dbrains academy</a>.</p>`,
    searchPlaceholder: "Begriff suchen …",
    noResults: "Kein Begriff gefunden",
    hiddenMatches: (n) => `${n} Treffer in ausgeblendeten Kapiteln. Einblenden?`,
    dictionary: "Wörterbuch",
    showAll: "Alle Kapitel einblenden",
    hideAll: "Alle Kapitel ausblenden",
    hiddenTerms: "Ausgeblendet",
    showHidden: (n) => `${n} ${n === 1 ? "verbundenen Begriff" : "verbundene Begriffe"} einblenden`,
    hint: "Ziehen zum Drehen · Scrollen zum Zoomen · Klick auf einen Begriff",
    chapter: "Kapitel",
    chapters: "Kapitel",
    explanation: "Erklärung",
    misconception: "Typischer Irrtum",
    dialogue: "Im Alltag",
    connectedWith: "Verbunden mit",
    extension: "Erweiterung",
    stand: "Stand",
    terms: (n) => `${n} Begriffe`,
    readInDictionary: "Im Wörterbuch lesen",
    copyLink: "Link kopieren",
    copyMarkdown: "Markdown kopieren",
    linkCopied: "Link kopiert",
    markdownCopied: "Markdown kopiert",
    copyFailed: "Kopieren nicht möglich",
    start: "Anfang",
    end: "Ende",
    theme: "Hell/Dunkel umschalten",
    close: "Schließen",
  },
  en: {
    title: "AI Dictionary · TÜV AUSTRIA",
    titleHtml: "AI Dictionary",
    brandTitle: "AI Dictionary",
    providedBy: "provided by",
    about: "About",
    licenseLabel: "License",
    license:
      "Content by dbrains academy, CC BY 4.0. Code MIT. TÜV AUSTRIA and the TÜV AUSTRIA logo are trademarks of TÜV AUSTRIA.",
    infoBody: (count, packs) =>
      `<p>Prompt, context window, grounding, agent, harness: AI vocabulary comes up in every workshop and every Copilot rollout, and often nobody knows exactly what it means.</p>
       <p>This dictionary explains ${count} terms in plain language, with examples from everyday work. The terms form a network because they are connected: click a term and follow the threads.</p>
       <p>Use the chapter list in the bottom right to show and hide chapters.${packs.length ? ` That is also where you find the ${packs.join(" and ")} ${packs.length === 1 ? "add-on" : "add-ons"} with deeper terms, hidden by default.` : ""}</p>
       <p>For AI ambassadors and employees of TÜV AUSTRIA. Provided by <a href="https://dbrains.academy" target="_blank" rel="noopener">dbrains academy</a>.</p>`,
    searchPlaceholder: "Search a term …",
    noResults: "No term found",
    hiddenMatches: (n) => `${n} ${n === 1 ? "match" : "matches"} in hidden chapters. Show them?`,
    dictionary: "Dictionary",
    showAll: "Show all chapters",
    hideAll: "Hide all chapters",
    hiddenTerms: "Hidden",
    showHidden: (n) => `Show ${n} connected ${n === 1 ? "term" : "terms"}`,
    hint: "Drag to rotate · Scroll to zoom · Click a term",
    chapter: "Chapter",
    chapters: "Chapters",
    explanation: "Explanation",
    misconception: "Common misconception",
    dialogue: "In practice",
    connectedWith: "Connected with",
    extension: "Add-on",
    stand: "As of",
    terms: (n) => `${n} terms`,
    readInDictionary: "Read in the dictionary",
    copyLink: "Copy link",
    copyMarkdown: "Copy Markdown",
    linkCopied: "Link copied",
    markdownCopied: "Markdown copied",
    copyFailed: "Copying not possible",
    start: "Start",
    end: "End",
    theme: "Toggle light/dark",
    close: "Close",
  },
};
