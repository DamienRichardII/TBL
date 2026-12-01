/**
 * Traduction FR → EN côté navigateur (sans toucher aux composants).
 * Le site est écrit en français ; en mode anglais, chaque texte est remplacé à l'affichage
 * par sa traduction (dictionnaire exact, préfixes pour les longs paragraphes, motifs pour les textes dynamiques).
 * Tout texte absent du dictionnaire (noms, pseudos, titres YouTube) reste inchangé.
 */
export type Lang = "fr" | "en";
export const LANG_KEY = "tbl-lang";

const norm = (s: string) => s.replace(/\s+/g, " ").replace(/’/g, "'").trim();

const PAIRS: [string, string][] = [
  // Navigation & général
  ["Accueil", "Home"], ["Événements", "Events"], ["Classement", "Ranking"], ["Joueurs", "Players"], ["Vidéos", "Videos"],
  ["Livestream", "Livestream"], ["Contact", "Contact"], ["Boutique", "Shop"], ["À propos", "About"], ["Réserver", "Book"],
  ["Réserver ma place", "Book my seat"], ["Aller au contenu", "Skip to content"], ["Ouvrir le menu", "Open menu"],
  ["Fermer le menu", "Close menu"], ["Menu", "Menu"], ["Navigation principale", "Main navigation"], ["Menu mobile", "Mobile menu"],
  ["Pied de page", "Footer"], ["TBL – Accueil", "TBL – Home"], ["Notre chaîne YouTube", "Our YouTube channel"],
  ["Voir les événements", "View events"], ["Mentions légales", "Legal notice"], ["Confidentialité", "Privacy"],
  ["Politique de confidentialité", "Privacy policy"], ["Instagram de TBL (nouvel onglet)", "TBL on Instagram (new tab)"],
  ["TikTok de TBL (nouvel onglet)", "TBL on TikTok (new tab)"], ["YouTube de TBL (nouvel onglet)", "TBL on YouTube (new tab)"],
  ["© 2026 The Ballin League — Organisation française de basketball 1v1", "© 2026 The Ballin League — French 1v1 basketball organization"],
  ["Conception et développement", "Design and development"],
  // Accueil
  ["La ligue 1v1 de référence en France", "France's leading 1v1 league"], ["More than", "More than"], ["a game.", "a game."], ["A movement.", "A movement."],
  ["TBL — The Ballin League, basketball 1v1", "TBL — The Ballin League, 1v1 basketball"],
  ["Matchs", "Matches"], ["Joueurs ", "Players"], ["Mouvement", "Movement"], ["Divisions", "Divisions"], ["8 matchs", "8 matches"], ["16 joueurs", "16 players"], ["3 divisions", "3 divisions"],
  ["Découvrir TBL 02", "Discover TBL 02"], ["Prochain événement", "Next event"], ["Middleweight title", "Middleweight title"],
  ["Voir tous les matchs", "See all matches"], ["Divisions officielles", "Official divisions"], ["La carte des 8 matchs", "The 8-match card"], ["Compte à rebours avant TBL 02", "Countdown to TBL 02"],
  ["Jours", "Days"], ["Heures", "Hours"], ["Min", "Min"], ["Sec", "Sec"], ["Découvrir la ligue", "Discover the league"],
  ["Une plateforme", "One platform"], ["pour le basketball 1vs1", "for 1vs1 basketball"], ["Matchs 1v1 structurés", "Structured 1v1 matches"],
  ["Classements par division", "Rankings by division"], ["Matchs & joueurs", "Matches & players"], ["Titres et championnats", "Titles and championships"],
  ["Regardez nos vidéos YouTube", "Watch our YouTube videos"], ["Dernière vidéo", "Latest video"], ["S'abonner", "Subscribe"],
  ["S'abonner à notre chaîne YouTube", "Subscribe to our YouTube channel"], ["Voir notre chaîne YouTube", "Visit our YouTube channel"],
  ["Retrouve les matchs, highlights et teasers de TBL directement ici, et abonne-toi pour ne rien rater.", "Find TBL's matches, highlights and teasers right here, and subscribe so you never miss a thing."],
  ["Les titres TBL", "The TBL titles"], ["Trois divisions, trois titres", "Three divisions, three titles"], ["Voir le classement", "View the ranking"],
  ["Titre officiel TBL", "Official TBL title"], ["Ceinture Lightweight", "Lightweight belt"], ["Ceinture Middleweight", "Middleweight belt"], ["Ceinture Heavyweight", "Heavyweight belt"],
  ["1,93 m et plus", "1.93 m and over"], ["Ils nous accompagnent", "Our partners"], ["Partenaires & sponsors", "Partners & sponsors"], ["Votre logo ici", "Your logo here"],
  ["Devenir partenaire", "Become a partner"], ["Rejoignez l'aventure TBL et associez votre marque à la première ligue française de basketball 1v1.", "Join the TBL adventure and associate your brand with France's first 1v1 basketball league."],
  ["Match précédent", "Previous match"], ["Matchs précédents", "Previous matches"], ["Matchs suivants", "Next matches"],
  // Événements
  ["TBL événements", "TBL events"], ["Filtrer les événements", "Filter events"], ["Tous", "All"], ["À venir", "Upcoming"], ["Passés", "Past"], ["Passé", "Past"],
  ["Tous les événements", "All events"], ["← Tous les événements", "← All events"], ["Voir les détails", "View details"], ["Voir l'édition", "View the edition"],
  ["TBL 02 est le prochain rendez-vous. Les autres événements seront annoncés ici.", "TBL 02 is the next date. Other events will be announced here."],
  ["TBL 02 gratuit sur réservation", "TBL 02 free with booking"], ["Accès gratuit, sur réservation en ligne uniquement", "Free entry, online booking only"],
  ["TBL 02 — The Throne · Orléans · accès gratuit", "TBL 02 — The Throne · Orléans · free entry"], ["— The Throne", "— The Throne"],
  ["Orléans · gymnase Victor Fouillade", "Orléans · Victor Fouillade gym"], ["Gymnase Victor Fouillade · Orléans", "Victor Fouillade Gym · Orléans"],
  ["Nom exact et adresse à confirmer", "Exact name and address to be confirmed"], ["Début à 18 h 00", "Start at 6:00 PM"],
  ["Ouverture des portes à 17 h 00", "Doors open at 5:00 PM"], ["Ouverture des portes à 17 h 00 · Début à 18 h 00", "Doors open at 5:00 PM · Start at 6:00 PM"],
  ["Samedi 19 décembre 2026", "Saturday, December 19, 2026"], ["19 décembre 2026", "December 19, 2026"], ["4 juillet 2026", "July 4, 2026"],
  ["Samedi 19 décembre · 18 h 00", "Saturday, December 19 · 6:00 PM"], ["Samedi 19 décembre · portes 17 h 00 · début 18 h 00", "Saturday, December 19 · doors 5:00 PM · start 6:00 PM"],
  ["Décembre 2026", "December 2026"], ["Calendrier", "Calendar"], ["Places", "Seats"], ["Ajouter une place", "Add a seat"], ["Retirer une place", "Remove a seat"],
  ["Complet", "Full"], ["Sold out", "Sold out"], ["Toutes les places pour TBL 02 — The Throne ont été réservées.", "All seats for TBL 02 — The Throne have been booked."],
  ["Accès événement", "Event access"], ["Sections de l'événement", "Event sections"], ["Présentation", "Overview"], ["Infos", "Info"], ["Résultats", "Results"], ["Galerie", "Gallery"],
  ["Lu", "Mo"], ["Ma", "Tu"], ["Me", "We"], ["Je", "Th"], ["Ve", "Fr"], ["Sa", "Sa"], ["Di", "Su"], ["Bientôt", "Soon"], ["Coming soon", "Coming soon"],
  ["Un billet réservé est nécessaire pour entrer. Aucun livestream n'est prévu pour TBL 02. La réservation en ligne sera ouverte prochainement.", "A booked ticket is required to enter. No livestream is planned for TBL 02. Online booking will open soon."],
  ["Le main event oppose Samuel et Keran pour le titre Middleweight. Deux matchs de qualification (tryouts) complètent la carte.", "The main event pits Samuel against Keran for the Middleweight title. Two qualifying matches (tryouts) complete the card."],
  ["TBL 02 — The Throne réunit huit confrontations 1v1 et seize joueurs répartis dans les trois divisions officielles de la ligue : Lightweight, Middleweight et Heavyweight.", "TBL 02 — The Throne brings together eight 1v1 matchups and sixteen players across the league's three official divisions: Lightweight, Middleweight and Heavyweight."],
  ["Carte sous réserve de validation finale des affiches et des participants.", "Card subject to final confirmation of posters and participants."],
  ["Première édition de The Ballin League — 4 juillet 2026.", "First edition of The Ballin League — July 4, 2026."],
  ["Lieu et résultats détaillés de TBL 01 à compléter après validation par TBL. Les photos ci-dessous sont issues des événements TBL précédents (attribution à confirmer).", "Venue and detailed results for TBL 01 to be completed once validated by TBL. The photos below come from previous TBL events (credit to be confirmed)."],
  ["Affiche TBL 02 — The Throne", "TBL 02 — The Throne poster"], ["Visuel TBL 01", "TBL 01 visual"], ["Visuel TBL 02", "TBL 02 visual"],
  ["Main event · Titre Middleweight", "Main event · Middleweight title"], ["Match de qualification (tryout).", "Qualifying match (tryout)."],
  ["Tryout Heavyweight", "Heavyweight tryout"], ["Tryout Lightweight", "Lightweight tryout"], ["Rivalité annoncée pour TBL 02.", "Rivalry announced for TBL 02."],
  ["Première participation à TBL annoncée.", "First TBL appearance announced."], ["Présent lors de TBL 01.", "Present at TBL 01."],
  ["Expérience du basketball professionnel en Pro B et Pro A. Premier match 1v1 annoncé.", "Professional basketball experience in Pro B and Pro A. First 1v1 match announced."],
  ["Bilan communiqué, invaincu. Remplace Prince au main event.", "Record provided, undefeated. Replaces Prince in the main event."],
  ["Bilan communiqué. Joueur confirmé de la scène 1v1.", "Record provided. Established player on the 1v1 scene."],
  ["Catégorie à confirmer", "Category to be confirmed"], ["À confirmer", "To be confirmed"], ["Game", "Game"],
  // Classement / joueurs
  ["TBL — Saison 2026", "TBL — 2026 Season"], ["Bilan TBL", "TBL record"], ["Bilan TBL :", "TBL record:"], ["Ratio", "Ratio"], ["Total", "Total"],
  ["Victoire", "Win"], ["Victoires", "Wins"], ["Défaite", "Loss"], ["Défaites", "Losses"], ["D (hors TBL)", "L (outside TBL)"],
  ["Historique des matchs", "Match history"], ["Adversaire à confirmer", "Opponent to be confirmed"], ["Voir les matchs (", "View matches ("],
  ["Rechercher un joueur", "Search for a player"], ["Filtrer par division", "Filter by division"], ["Toutes", "All"], ["← Tous les joueurs", "← All players"],
  ["Nos joueurs", "Our players"], ["Taille", "Height"], ["Catégorie", "Category"], ["Joueur", "Player"], ["— à venir", "— coming soon"],
  ["Photo, palmarès détaillé et statistiques seront ajoutés après validation par TBL.", "Photo, detailed record and statistics will be added once validated by TBL."],
  ["Les vidéos de ses performances seront ajoutées dès qu'elles seront disponibles.", "Videos of his performances will be added as soon as they are available."],
  ["Les anciens matchs seront ajoutés après validation par TBL.", "Previous matches will be added once validated by TBL."],
  ["Les 16 joueurs annoncés pour TBL 02. Les photos et statistiques complètes seront ajoutées après validation.", "The 16 players announced for TBL 02. Photos and full statistics will be added after validation."],
  ["Le classement cumule les victoires et défaites en ligues 1v1 officielles (TBL et Top Hoops) ; le détail par plateforme et par match est indiqué pour chaque joueur. Les adversaires non confirmés sont signalés comme tels.", "The ranking adds up wins and losses in official 1v1 leagues (TBL and Top Hoops); the breakdown by platform and by match is shown for each player. Unconfirmed opponents are flagged as such."],
  ["Règle provisoire, à valider avant publication : un joueur doit obtenir trois victoires TBL sans défaite pour prétendre au statut de champion. La formulation définitive du règlement sera communiquée par TBL.", "Provisional rule, to be validated before publication: a player must win three TBL matches without a loss to claim champion status. The final wording of the rules will be communicated by TBL."],
  ["Affiche du match", "Match poster"],
  // Vidéos / livestream / boutique
  ["Vidéos YouTube", "YouTube videos"], ["Catégories de vidéos", "Video categories"], ["Highlights", "Highlights"], ["Matchs complets", "Full matches"], ["Teasers", "Teasers"], ["Show", "Show"],
  ["Matchs complets, highlights et teasers : tout est sur la chaîne YouTube de TBL.", "Full matches, highlights and teasers: everything is on TBL's YouTube channel."],
  ["Les vidéos intégrées utilisent le mode de confidentialité renforcée de YouTube (youtube-nocookie.com) et ne se chargent qu'au clic sur le lecteur.", "Embedded videos use YouTube's enhanced privacy mode (youtube-nocookie.com) and only load when you click the player."],
  ["LIVE — PROCHAINEMENT", "LIVE — COMING SOON"], ["Le direct des événements TBL", "Live coverage of TBL events"], ["Live pour les événements futurs", "Live for future events"],
  ["Les événements TBL sont aussi diffusés en direct :", "TBL events are also broadcast live:"], ["voir la page Livestream", "see the Livestream page"],
  ["Suivez les événements TBL en direct sur YouTube.", "Follow TBL events live on YouTube."],
  ["Cet espace accueillera la diffusion en direct des prochains événements, avec lecteur vidéo et informations de l'événement. Aucun livestream n'est prévu pour TBL 02.", "This space will host the live broadcast of upcoming events, with a video player and event information. No livestream is planned for TBL 02."],
  ["Boutique officielle", "Official shop"], ["Les produits officiels TBL arrivent bientôt.", "Official TBL products are coming soon."],
  ["La boutique officielle TBL ouvrira lorsque les produits seront disponibles.", "The official TBL shop will open when products are available."],
  ["Maillots officiels", "Official jerseys"], ["T-shirts", "T-shirts"], ["Sweats", "Sweatshirts"], ["Accessoires", "Accessories"],
  ["Lire :", "Watch:"],
  // À propos
  ["À propos de TBL", "About TBL"], ["Vision et ambition", "Vision and ambition"], ["Fondateur et cofondateur", "Founder and co-founder"], ["Leur histoire.", "Their story."],
  ["Stéphane Manga — Fondateur.", "Stéphane Manga — Founder."], ["Olivier Abena — Cofondateur.", "Olivier Abena — Co-founder."],
  ["Officiel", "Official"], ["officiel", "official"],
  ["The Ballin League (TBL) est une organisation française de basketball dédiée aux confrontations en un contre un (1v1). Elle réunit des joueurs talentueux autour de rencontres compétitives, de rivalités sportives et d'événements conçus pour mettre en lumière la culture du basketball.", "The Ballin League (TBL) is a French basketball organization dedicated to one-on-one (1v1) matchups. It brings talented players together around competitive games, sporting rivalries and events designed to showcase basketball culture."],
  ["Développer une référence du basketball 1v1 en France, puis à l'international, en donnant de la visibilité aux joueurs et en proposant des événements structurés, des classements, des titres et des contenus de qualité.", "To build a reference in 1v1 basketball in France, then internationally, by giving players visibility and offering structured events, rankings, titles and quality content."],
  ["TBL organise des rencontres permettant de déterminer les meilleurs joueurs de chaque division. Les ceintures se défendent exclusivement lors des événements TBL.", "TBL organizes matches to determine the best players in each division. Belts are defended exclusively at TBL events."],
  ["Ancien joueur de NCAA Division 1 à Seton Hall University et ancien joueur professionnel, Stéphane Manga a fondé TBL pour mettre son expérience du haut niveau au service d'une nouvelle scène compétitive du basketball 1v1 en France.", "A former NCAA Division 1 player at Seton Hall University and former professional, Stéphane Manga founded TBL to put his high-level experience at the service of a new competitive 1v1 basketball scene in France."],
  ["Ancien joueur de Nationale 2 à Orléans, Olivier Abena connaît le basketball compétitif et l'univers semi-professionnel. Passionné depuis l'enfance, il a commencé le basket aux côtés de Stéphane Manga, son ami de longue date. En participant au développement de TBL, il souhaite donner une nouvelle dimension à leur passion commune et offrir davantage de visibilité aux joueurs.", "A former Nationale 2 player in Orléans, Olivier Abena knows competitive and semi-professional basketball. Passionate since childhood, he started playing alongside Stéphane Manga, his longtime friend. By helping develop TBL, he wants to give their shared passion a new dimension and offer players more visibility."],
  ["Une amitié forgée sur les terrains et une ambition partagée : construire une organisation qui valorise les talents et fait grandir le basketball 1v1.", "A friendship forged on the courts and a shared ambition: to build an organization that showcases talent and grows 1v1 basketball."],
  // Contact
  ["Contact médias et partenaires", "Media and partner contact"], ["Joueurs, partenaires, sponsors, médias ou demande générale : contactez l'organisation.", "Players, partners, sponsors, media or general inquiries: contact the organization."],
  ["Vous êtes", "You are"], ["Partenaire", "Partner"], ["Sponsor", "Sponsor"], ["Média", "Media"], ["Demande générale", "General inquiry"],
  ["Nom", "Name"], ["E-mail", "Email"], ["Message", "Message"], ["Envoyer le message", "Send message"],
  ["J'accepte que ces informations soient utilisées pour répondre à ma demande.", "I agree that this information may be used to answer my request."],
  // Légal
  ["Éditeur du site", "Site publisher"], ["Hébergement", "Hosting"], ["Propriété intellectuelle", "Intellectual property"], ["Liens externes", "External links"],
  ["Responsable de publication : [nom].", "Publication manager: [name]."], ["Contact : [adresse e-mail officielle].", "Contact: [official email address]."],
  ["The Ballin League (TBL) — [forme juridique, SIRET, adresse du siège].", "The Ballin League (TBL) — [legal form, company number, registered address]."],
  ["The Ballin League (TBL) — [coordonnées à fournir].", "The Ballin League (TBL) — [contact details to be provided]."],
  ["Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis — vercel.com.", "Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States — vercel.com."],
  ["Le nom, le logo, les visuels, les photographies et les vidéos de The Ballin League sont protégés. Toute reproduction sans autorisation écrite de TBL est interdite.", "The name, logo, visuals, photographs and videos of The Ballin League are protected. Any reproduction without TBL's written permission is prohibited."],
  ["Le site renvoie vers des services tiers (YouTube, Instagram, TikTok, plateforme de billetterie). TBL n'est pas responsable de leur contenu.", "The site links to third-party services (YouTube, Instagram, TikTok, ticketing platform). TBL is not responsible for their content."],
  ["Version de travail : les informations entre crochets sont à fournir par TBL avant la mise en ligne officielle.", "Working version: the information in square brackets is to be provided by TBL before the official launch."],
  ["Version de travail à faire valider par TBL (et si besoin par un juriste) avant la mise en ligne officielle, notamment une fois le formulaire de contact et la billetterie activés.", "Working version to be validated by TBL (and a lawyer if needed) before the official launch, especially once the contact form and ticketing are active."],
  ["Responsable du traitement", "Data controller"], ["Données collectées", "Data collected"], ["Finalités et durée", "Purposes and retention"], ["Vos droits", "Your rights"],
  ["Actuellement, le site ne collecte aucune donnée personnelle : le formulaire de contact et la réservation ne sont pas encore actifs. Lorsqu'ils le seront, seules les données nécessaires seront demandées (nom, adresse e-mail, message, informations de réservation).", "Currently, the site does not collect any personal data: the contact form and booking are not yet active. When they are, only the necessary data will be requested (name, email address, message, booking information)."],
  ["Répondre aux demandes (joueurs, partenaires, sponsors, médias) et gérer les réservations de billets. Les données sont conservées le temps nécessaire à ces finalités : [durée à définir].", "To answer requests (players, partners, sponsors, media) and manage ticket bookings. Data is kept for as long as needed for these purposes: [duration to be defined]."],
  ["Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, d'opposition et de portabilité. Pour l'exercer : [adresse e-mail de contact]. Vous pouvez aussi saisir la CNIL (cnil.fr).", "In accordance with the GDPR, you have the right of access, rectification, erasure, objection and portability. To exercise it: [contact email address]. You may also contact the CNIL (cnil.fr)."],
  // Messages dynamiques
  ["Message envoyé", "Message sent"], ["Merci, l'équipe TBL a bien reçu ta demande et te répondra par e-mail.", "Thanks, the TBL team has received your request and will reply by email."],
  ["L'envoi a échoué. Réessaie dans un instant.", "Sending failed. Please try again in a moment."],
  ["APERÇU DÉMO — NON VALIDE", "DEMO PREVIEW — NOT VALID"], ["Écran de confirmation", "Confirmation screen"],
  ["Ceci est un aperçu visuel du futur écran de confirmation. Aucune réservation n'a été effectuée ni enregistrée ; ce n'est pas un billet.", "This is a visual preview of the future confirmation screen. No booking has been made or recorded; this is not a ticket."],
  ["Retour à l'accueil", "Back to home"], ["Prototype visuel : aucune réservation n'est enregistrée pour le moment. Aucun paiement n'est demandé.", "Visual prototype: no booking is recorded at the moment. No payment is requested."],
  ["Gratuit · sur réservation", "Free · booking required"], ["Nombre de places maximum par réservation : à confirmer par TBL.", "Maximum number of seats per booking: to be confirmed by TBL."],
  ["Réservation bientôt disponible", "Booking coming soon"], ["Voir l'aperçu de l'écran de confirmation (démo)", "See the confirmation screen preview (demo)"],
  ["Aucun joueur ne correspond à cette recherche.", "No player matches this search."],
  ["Aucun événement dans cette catégorie pour le moment. Les prochains événements seront annoncés ici.", "No events in this category for now. Upcoming events will be announced here."],
  ["Les dernières vidéos s'afficheront ici. En attendant, retrouve-les sur notre chaîne YouTube.", "The latest videos will appear here. In the meantime, find them on our YouTube channel."],
  ["Aucune vidéo dans cette catégorie pour le moment.", "No videos in this category for now."],
  ["Compte à rebours", "Countdown"],
  ["V –", "W –"], ["D", "L"], ["V", "W"], ["Bilan TBL à confirmer", "TBL record to be confirmed"], ["(hors TBL)", "(outside TBL)"],
  // Mots isolés
  ["contre", "vs"],
];

const DICT = new Map<string, string>();
for (const [fr, en] of PAIRS) DICT.set(norm(fr), en);

// Motifs pour les textes dynamiques (noms, scores, dates)
const PATTERNS: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/^(\d),(\d{2}) m à (\d),(\d{2}) m$/, (m) => `${m[1]}.${m[2]} m to ${m[3]}.${m[4]} m`],
  [/^(\d),(\d{2}) m$/, (m) => `${m[1]}.${m[2]} m`],
  [/^(.+), rang (\d+) : voir le profil$/, (m) => `${m[1]}, rank ${m[2]}: view profile`],
  [/^Photo de (.+) à venir$/, (m) => `Photo of ${m[1]} coming soon`],
  [/^Photo de (.+)$/, (m) => `Photo of ${m[1]}`],
  [/^Affiche du match (.+) contre (.+)$/, (m) => `${m[1]} vs ${m[2]} match poster`],
  [/^Photo TBL (\d+)$/, (m) => `TBL photo ${m[1]}`],
  [/^Lire : (.+)$/, (m) => `Watch: ${m[1]}`],
  [/^(\d+) victoires?$/, (m) => `${m[1]} win${m[1] === "1" ? "" : "s"}`],
  [/^(\d+) défaites?$/, (m) => `${m[1]} loss${m[1] === "1" ? "" : "es"}`],
  [/^TBL (\d+)V\/(\d+)D$/, (m) => `TBL ${m[1]}W/${m[2]}L`],
  [/^Top Hoops (\d+)V\/(\d+)D$/, (m) => `Top Hoops ${m[1]}W/${m[2]}L`],
  [/^TBL (\d+)V\/(\d+)D · Top Hoops (\d+)V\/(\d+)D$/, (m) => `TBL ${m[1]}W/${m[2]}L · Top Hoops ${m[3]}W/${m[4]}L`],
  [/^TBL 2V\/0D · Top Hoops 1V\/1D$/, () => "TBL 2W/0L · Top Hoops 1W/1L"],
  [/^TBL 02 · 19 déc\. 2026 · Game (\d+)$/, (m) => `TBL 02 · Dec 19, 2026 · Game ${m[1]}`],
  [/^TBL 02 · 19 déc\. 2026 · Game$/, () => "TBL 02 · Dec 19, 2026 · Game"],
  [/^GAME (\d+) · (.+)$/, (m) => `GAME ${m[1]} · ${m[2].replace("MAIN EVENT", "MAIN EVENT").replace("TITRE", "TITLE")}`],
  [/^(\d+)\s*V\s*[\/-]\s*(\d+)\s*D$/, (m) => `${m[1]}W/${m[2]}L`],
  [/^([VD]) — ligue 1v1 officielle, bilan inscrit au palmarès\.$/, (m) => `${m[1] === "V" ? "W" : "L"} — official 1v1 league, record entered in the standings.`],
];

export function translateText(fr: string): string {
  const key = norm(fr);
  const hit = DICT.get(key);
  if (hit !== undefined) {
    const lead = fr.match(/^\s*/)?.[0] ?? "";
    const trail = fr.match(/\s*$/)?.[0] ?? "";
    return lead + hit + trail;
  }
  for (const [re, fn] of PATTERNS) {
    const m = key.match(re);
    if (m) {
      const lead = fr.match(/^\s*/)?.[0] ?? "";
      const trail = fr.match(/\s*$/)?.[0] ?? "";
      return lead + fn(m) + trail;
    }
  }
  return fr;
}

const ATTRS = ["aria-label", "alt", "placeholder", "title"] as const;
type Rec = { fr: string; en: string };
const textRec = new WeakMap<Node, Rec>();
const attrRec = new WeakMap<Element, Record<string, Rec>>();
let current: Lang = "fr";
let observer: MutationObserver | null = null;
let busy = false;

function doText(n: Node) {
  const pe = n.parentElement;
  if (!pe || pe.closest("script,style,noscript,[data-no-translate]")) return;
  const val = n.nodeValue ?? "";
  const rec = textRec.get(n);
  if (rec && val === rec.en) return; // déjà traduit par nous
  const forced = pe.closest("[data-en]")?.getAttribute("data-en");
  const en = forced && val.trim() ? val.replace(val.trim(), forced) : translateText(val);
  if (en !== val) { textRec.set(n, { fr: val, en }); n.nodeValue = en; }
  else if (rec) textRec.delete(n);
}
function doAttrs(el: Element) {
  if (el.closest("[data-no-translate]")) return;
  let rec = attrRec.get(el);
  for (const a of ATTRS) {
    const val = el.getAttribute(a);
    if (!val) continue;
    if (rec?.[a] && val === rec[a].en) continue;
    const en = translateText(val);
    if (en !== val) { rec = rec ?? {}; rec[a] = { fr: val, en }; attrRec.set(el, rec); el.setAttribute(a, en); }
  }
}
function walk(root: Node) {
  if (root.nodeType === 3) { doText(root); return; }
  if (root.nodeType !== 1) return;
  const el = root as Element;
  doAttrs(el);
  el.querySelectorAll("[aria-label],[alt],[placeholder],[title]").forEach(doAttrs);
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = w.nextNode())) doText(n);
}
function revert(root: Node) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = w.nextNode())) { const r = textRec.get(n); if (r && n.nodeValue === r.en) n.nodeValue = r.fr; textRec.delete(n); }
  (root as Element).querySelectorAll("[aria-label],[alt],[placeholder],[title]").forEach((el) => {
    const rec = attrRec.get(el); if (!rec) return;
    for (const a of Object.keys(rec)) if (el.getAttribute(a) === rec[a].en) el.setAttribute(a, rec[a].fr);
    attrRec.delete(el);
  });
}

export function getLang(): Lang { return current; }

export function applyLang(lang: Lang, persist = true) {
  if (typeof document === "undefined") return;
  current = lang;
  if (persist) { try { localStorage.setItem(LANG_KEY, lang); } catch { /* stockage indisponible */ } }
  document.documentElement.lang = lang;
  observer?.disconnect(); observer = null;
  busy = true;
  try {
    if (lang === "en") {
      walk(document.body);
      observer = new MutationObserver((muts) => {
        if (busy) return;
        busy = true;
        try {
          for (const m of muts) {
            if (m.type === "characterData") doText(m.target);
            else if (m.type === "attributes") doAttrs(m.target as Element);
            else m.addedNodes.forEach((nd) => walk(nd));
          }
        } finally { busy = false; }
      });
      observer.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [...ATTRS] });
    } else {
      revert(document.body);
    }
  } finally { busy = false; }
}

export function storedLang(): Lang {
  try { return localStorage.getItem(LANG_KEY) === "en" ? "en" : "fr"; } catch { return "fr"; }
}
