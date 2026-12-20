export const languages = {
  en: 'English',
  fr: 'Français'
};

export const defaultLang = 'en';

export const translations = {
  en: {
    // Meta
    'meta.title': 'Tuello - Mock APIs, record & replay tests, catch visual regressions',
    'meta.description': 'Free Chrome extension for front-end developers and QA engineers: mock XHR/fetch APIs, record and replay test scenarios with visual regression, share HTML test reports, track analytics tags and format JSON.',

    // Header
    'nav.features': 'Features',
    'nav.demo': 'Demo',
    'nav.screenshots': 'Screenshots',
    'nav.install': 'Install Free',

    // Hero
    'hero.badge': 'Free & Open Source Chrome Extension',
    'hero.title.1': 'Mock APIs.',
    'hero.title.2': 'Replay tests.',
    'hero.title.3': 'Catch regressions.',
    'hero.subtitle': 'A free toolkit for front-end developers and QA engineers: mock APIs, record and replay test scenarios with visual regression, share HTML test reports, and inspect what your pages send — right from Chrome, no setup, no backend changes.',
    'hero.cta.chrome': 'Add to Chrome - It\'s Free',
    'hero.cta.github': 'View on GitHub',
    'hero.playground': 'Try it now on the Tuello Playground, a demo shop made for testing →',
    'hero.stats.tools': 'Tools in one extension',
    'hero.stats.manifest': 'Manifest v3',
    'hero.stats.local': 'Data stored locally',

    // Features
    'features.title.1': 'Everything You Need,',
    'features.title.2': 'One Extension',
    'features.subtitle': 'From API mocks to shareable test reports, everything runs in your browser.',
    'features.mock.title': 'Mock HTTP Requests',
    'features.mock.desc': 'Intercept XHR and fetch in real time. Record real API responses, edit the JSON and replay them instantly. Several mocks per URL chosen by request body, profiles, and export as a JavaScript library for offline or demo versions.',
    'features.spy.title': 'Record & Replay Scenarios',
    'features.spy.desc': 'Record clicks, inputs, navigation and scrolling, iframes included, from a circular menu under your cursor. Locate elements by label or by image, add comments and annotated screenshots, pick the replay speed, then replay with visual comparison and synchronized HTTP mocks.',
    'features.report.title': 'Shareable Test Reports',
    'features.report.desc': 'One self-contained HTML report per session: recorded actions, HTTP requests with headers and bodies, console logs, and a side-by-side visual comparison (reference, actual, difference).',
    'features.playwright.title': 'Playwright Export',
    'features.playwright.desc': 'Add checks to a scenario recorded on your local app, then export it as a Playwright test to run in your CI.',
    'features.form.title': 'Form Memory',
    'features.form.desc': 'Remember a filled-in form with Alt+Shift+E, then fill it in again in one go with Alt+Shift+F. It stays on your computer, passwords are never saved and the form is never submitted for you.',
    'features.mosaic.title': 'Mosaic',
    'features.mosaic.desc': 'All your environments at a glance: your sites as visual tiles grouped by category. Import your bookmarks in one click, pin favorites, and attach a scenario that plays when a site opens.',
    'features.track.title': 'Track Analytics & Resources',
    'features.track.desc': 'Watch HTTP requests and their payload (analytics tags, tracking calls…) and track HTML tags, attributes (aria-*, data-*) or text as you navigate. Regular expressions supported.',
    'features.search.title': 'Search Elements',
    'features.search.desc': 'Find elements by tag, attribute, text or CSS selector, highlighted live with a match count. Display any attribute value next to matching elements.',
    'features.json.title': 'JSON Tools',
    'features.json.desc': 'Paste broken JSON: every error is located and explained, with one-click repair. Full-screen editor, conversion of JavaScript objects copied from your code, and an interactive viewer for API responses.',

    // Demo
    'demo.title.1': 'See It',
    'demo.title.2': 'In Action',
    'demo.subtitle': 'A 3-minute tour of Tuello: mocks, JSON repair, form memory, replay with visual comparison, reports and Mosaic.',
    'demo.video.title': 'Tuello demo video',
    'demo.video.play': 'Watch the demo (3 min)',
    'demo.video.links': 'Watch on YouTube:',
    'demo.playground.title': 'Try it yourself',
    'demo.playground.desc': 'The Tuello Playground is a fake shop built to try every feature: mock the product list, record a checkout, simulate a release and catch the visual regression.',
    'demo.playground.cta': 'Open the Playground',

    // Screenshots
    'screenshots.title.1': 'Explore',
    'screenshots.title.2': 'Every Feature',
    'screenshots.subtitle': 'Captured on the Tuello Playground with the Tuello panel open.',
    'screenshots.mock.title': 'HTTP Mocks',
    'screenshots.mock.desc': 'Change a price in the JSON, reload, and the page follows',
    'screenshots.spy.title': 'Record & Replay',
    'screenshots.spy.desc': 'Reorder, edit or delete any recorded action before you replay it',
    'screenshots.report.title': 'Test Reports',
    'screenshots.report.desc': 'See at a glance what changed between two versions of a page',
    'screenshots.mosaic.title': 'Mosaic',
    'screenshots.mosaic.desc': 'Open the right environment in one click or from the keyboard',
    'screenshots.search.title': 'Element Search',
    'screenshots.search.desc': 'Check how many elements match a selector, right on the page',
    'screenshots.json.title': 'JSON Formatter',
    'screenshots.json.desc': 'Jump from one error to the next in full screen, then repair them all in one click',

    // CTA
    'cta.title.1': 'Ready to Boost Your',
    'cta.title.2': 'Productivity',
    'cta.subtitle': 'Free, open source, and your mocks and recordings stay in your browser. Install Tuello in seconds.',
    'cta.button.install': 'Install Tuello Now',
    'cta.button.github': 'Star on GitHub',

    // Footer
    'footer.description': 'Free Chrome extension for front-end developers and QA teams: API mocks, record & replay, visual reports, mosaic and element search.',
    'footer.product': 'Product',
    'footer.resources': 'Resources',
    'footer.playground': 'Playground',
    'footer.report': 'Report Issue',
    'footer.changelog': 'Changelog',
    'footer.install': 'Install',
    'footer.chrome': 'Chrome Web Store',
    'footer.copyright': 'Tuello. Open source under GPL v3 License.',
    'footer.made': 'Made with',
    'footer.for': 'for developers'
  },
  fr: {
    // Meta
    'meta.title': 'Tuello - Mockez vos API, rejouez vos tests, détectez les régressions',
    'meta.description': 'Extension Chrome gratuite pour les développeurs front et les équipes de recette : mockez vos API (XHR/fetch), enregistrez et rejouez vos scénarios avec comparaison visuelle, partagez des rapports HTML, suivez vos tags analytics et formatez le JSON.',

    // Header
    'nav.features': 'Fonctionnalités',
    'nav.demo': 'Démo',
    'nav.screenshots': 'Captures',
    'nav.install': 'Installer',

    // Hero
    'hero.badge': 'Extension Chrome gratuite & open source',
    'hero.title.1': 'Mockez vos API.',
    'hero.title.2': 'Rejouez vos tests.',
    'hero.title.3': 'Détectez les régressions.',
    'hero.subtitle': 'Une boîte à outils gratuite pour les développeurs front et les équipes de recette : mockez vos API, enregistrez et rejouez vos scénarios de test avec comparaison visuelle, partagez des rapports HTML, et inspectez ce que vos pages envoient — directement dans Chrome, sans installation ni modification du backend.',
    'hero.cta.chrome': 'Ajouter à Chrome - Gratuit',
    'hero.cta.github': 'Voir sur GitHub',
    'hero.playground': 'Essayez-le sur le Tuello Playground, une boutique de démo faite pour tester →',
    'hero.stats.tools': 'Outils en une extension',
    'hero.stats.manifest': 'Manifest v3',
    'hero.stats.local': 'Données stockées en local',

    // Features
    'features.title.1': 'Tout ce dont vous avez besoin,',
    'features.title.2': 'Une seule extension',
    'features.subtitle': 'Des mocks d\'API aux rapports de test à partager, tout se passe dans votre navigateur.',
    'features.mock.title': 'Mocks HTTP',
    'features.mock.desc': 'Interceptez XHR et fetch en temps réel. Enregistrez les vraies réponses, modifiez le JSON, rejouez instantanément. Plusieurs mocks par URL selon le body de la requête, profils, et export en librairie JavaScript pour des versions démo ou hors ligne.',
    'features.spy.title': 'Enregistrement & rejeu',
    'features.spy.desc': 'Enregistrez clics, saisies, navigation et scroll, iframes comprises, depuis un menu circulaire sous votre curseur. Ciblez les éléments par libellé ou par image, ajoutez commentaires et captures annotées, choisissez la vitesse, puis rejouez avec comparaison visuelle et mocks HTTP synchronisés.',
    'features.report.title': 'Rapports de test à partager',
    'features.report.desc': 'Un rapport HTML autonome par session : actions enregistrées, requêtes HTTP (headers, corps), logs console et comparaison visuelle côte à côte (référence, capture réelle, différence).',
    'features.playwright.title': 'Export Playwright',
    'features.playwright.desc': 'Ajoutez des vérifications à un scénario enregistré sur votre application locale, puis exportez-le en test Playwright à exécuter dans votre CI.',
    'features.form.title': 'Mémoire de formulaire',
    'features.form.desc': 'Mémorisez un formulaire rempli avec Alt+Maj+E, puis remplissez-le à nouveau d\'un coup avec Alt+Maj+F. Tout reste sur votre poste, les mots de passe ne sont jamais mémorisés et le formulaire n\'est jamais validé à votre place.',
    'features.mosaic.title': 'Mosaïque',
    'features.mosaic.desc': 'Tous vos environnements d\'un coup d\'œil : vos sites en tuiles visuelles, par catégorie. Importez vos favoris en un clic, épinglez vos préférés et associez un scénario joué à l\'ouverture du site.',
    'features.track.title': 'Suivi des tags et ressources',
    'features.track.desc': 'Surveillez les requêtes HTTP et leur contenu (tags analytics, appels de tracking…) et suivez balises, attributs (aria-*, data-*) ou textes au fil de la navigation. Expressions régulières supportées.',
    'features.search.title': 'Recherche d\'éléments',
    'features.search.desc': 'Par balise, attribut, texte ou sélecteur CSS, surlignés en direct avec le nombre de résultats. Affichez n\'importe quel attribut à côté des éléments trouvés.',
    'features.json.title': 'Outils JSON',
    'features.json.desc': 'Collez un JSON cassé : chaque erreur est localisée et expliquée, avec réparation en un clic. Éditeur plein écran, conversion des objets JavaScript copiés depuis votre code et visualiseur interactif des réponses d\'API.',

    // Demo
    'demo.title.1': 'Voyez-le',
    'demo.title.2': 'en action',
    'demo.subtitle': 'Le tour de Tuello en 3 minutes : mocks, réparation JSON, mémoire de formulaire, rejeu avec comparaison visuelle, rapports et mosaïque.',
    'demo.video.title': 'Vidéo de démo de Tuello',
    'demo.video.play': 'Voir la démo (3 min)',
    'demo.video.links': 'Voir sur YouTube :',
    'demo.playground.title': 'Essayez par vous-même',
    'demo.playground.desc': 'Le Tuello Playground est une fausse boutique faite pour tester chaque fonctionnalité : mockez la liste des produits, enregistrez une commande, simulez une release et détectez la régression visuelle.',
    'demo.playground.cta': 'Ouvrir le Playground',

    // Screenshots
    'screenshots.title.1': 'Explorez',
    'screenshots.title.2': 'chaque fonctionnalité',
    'screenshots.subtitle': 'Captures réalisées sur le Tuello Playground, panneau Tuello ouvert.',
    'screenshots.mock.title': 'Mocks HTTP',
    'screenshots.mock.desc': 'Changez un prix dans le JSON, rechargez, la page suit',
    'screenshots.spy.title': 'Enregistrement & rejeu',
    'screenshots.spy.desc': 'Réordonnez, modifiez ou supprimez chaque action avant de rejouer',
    'screenshots.report.title': 'Rapports de test',
    'screenshots.report.desc': 'Voyez d\'un coup d\'œil ce qui a changé entre deux versions d\'une page',
    'screenshots.mosaic.title': 'Mosaïque',
    'screenshots.mosaic.desc': 'Ouvrez le bon environnement en un clic ou au clavier',
    'screenshots.search.title': 'Recherche d\'éléments',
    'screenshots.search.desc': 'Vérifiez combien d\'éléments correspondent à un sélecteur, sur la page',
    'screenshots.json.title': 'Formateur JSON',
    'screenshots.json.desc': 'Passez d\'une erreur à l\'autre en plein écran, puis réparez tout en un clic',

    // CTA
    'cta.title.1': 'Prêt à booster votre',
    'cta.title.2': 'productivité',
    'cta.subtitle': 'Gratuit, open source, et vos mocks et enregistrements restent dans votre navigateur. Installez Tuello en quelques secondes.',
    'cta.button.install': 'Installer Tuello',
    'cta.button.github': 'Star sur GitHub',

    // Footer
    'footer.description': 'Extension Chrome gratuite pour les développeurs front et les équipes de recette : mocks d\'API, enregistrement et rejeu, rapports visuels, mosaïque et recherche d\'éléments.',
    'footer.product': 'Produit',
    'footer.resources': 'Ressources',
    'footer.playground': 'Playground',
    'footer.report': 'Signaler un bug',
    'footer.changelog': 'Changelog',
    'footer.install': 'Installer',
    'footer.chrome': 'Chrome Web Store',
    'footer.copyright': 'Tuello. Open source sous licence GPL v3.',
    'footer.made': 'Fait avec',
    'footer.for': 'pour les développeurs'
  }
} as const;

export function t(lang: keyof typeof translations, key: keyof typeof translations['en']): string {
  return translations[lang][key] || translations['en'][key] || key;
}

export function getLanguageFromURL(url: URL): keyof typeof translations {
  const [, lang] = url.pathname.split('/');
  if (lang in translations) return lang as keyof typeof translations;
  return defaultLang;
}
