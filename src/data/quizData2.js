// Dedicated dataset and helpers for timed (chronométré) quizzes
// You can replace QUIZ2 with harder questions without affecting single-question/preview mode.

import { QUIZ, normalize as baseNormalize } from './quizData.js'

// Initial dataset: fallback to existing QUIZ structure.
// Replace these arrays with your harder questions as needed.
export const QUIZ2 = {
  // Timed quiz dataset for CP1 (provided MCQs)
  cp1: [
    {
      q: "Quel composant matériel exécute les instructions et contrôle les périphériques d’un ordinateur ?",
      options: ["GPU", "RAM", "CPU", "Carte mère"],
      a: "CPU",
      m: "Le processeur (CPU) lit, interprète et exécute les instructions du programme."
    },
    {
      q: "Quelle mémoire temporaire permet de stocker les données pendant l’exécution d’un programme ?",
      options: ["ROM", "SSD", "RAM", "Cache"],
      a: "RAM",
      m: "La mémoire vive (RAM) garde les données tant que l’ordinateur est allumé."
    },
    {
      q: "Comment appelle-t-on une variable dont la valeur ne peut jamais être modifiée ?",
      options: ["Constante", "Variable", "Attribut", "Pointeur"],
      a: "Constante",
      m: "Une constante garde toujours la même valeur, contrairement à une variable."
    },
    {
      q: "Quelle structure de données permet d’associer des clés à des valeurs pour un accès rapide ?",
      options: ["Liste", "Dictionnaire", "Tableau", "Pile"],
      a: "Dictionnaire",
      m: "Un dictionnaire stocke les données sous forme clé-valeur, utile pour retrouver un élément efficacement."
    },
    {
      q: "Quelle boucle permet d’exécuter un bloc d’instructions au moins une fois avant de vérifier la condition ?",
      options: ["for", "while", "foreach", "do-while"],
      a: "do-while",
      m: "Dans une boucle do-while, la condition est testée à la fin de chaque itération."
    },
    {
      q: "Quelle structure de données suit le principe 'dernier entré, premier sorti' ?",
      options: ["File", "Pile", "Liste", "Arbre"],
      a: "Pile",
      m: "Une pile (stack) fonctionne en LIFO : Last In, First Out."
    },
    {
      q: "Comment appelle-t-on la mesure du temps ou de la mémoire utilisée par un algorithme ?",
      options: ["Complexité", "Performance", "Mémoire", "Vitesse"],
      a: "Complexité",
      m: "La complexité évalue les performances d’un algorithme selon la taille des données."
    },
    {
      q: "Comment nomme-t-on une fonction qui s’appelle elle-même dans son propre code ?",
      options: ["Récursive", "Imbriquée", "Lambda", "Anonyme"],
      a: "Récursive",
      m: "Une fonction récursive se répète jusqu’à atteindre une condition d’arrêt (cas de base)."
    },
    {
      q: "Quel langage simplifié est utilisé pour décrire un algorithme sans syntaxe stricte ?",
      options: ["Langage machine", "Pseudocode", "Assembleur", "Langage C"],
      a: "Pseudocode",
      m: "Le pseudocode sert à exprimer la logique d’un programme avant son implémentation."
    },
    {
      q: "Quelle boucle exécute un bloc d’instructions tant qu’une condition donnée est vraie ?",
      options: ["for", "while", "switch", "do-while"],
      a: "while",
      m: "La boucle while teste la condition avant chaque itération."
    }
  ],
  cp2: [
    {
      q: "Quelle structure permet de stocker plusieurs valeurs du même type dans une seule variable ?",
      options: ["Structure", "Tableau", "Dictionnaire", "Fichier"],
      a: "Tableau",
      m: "Un tableau regroupe des éléments accessibles via leur index."
    },
    {
      q: "Comment appelle-t-on une variable déclarée à l’intérieur d’une fonction, accessible uniquement dans celle-ci ?",
      options: ["Variable globale", "Constante", "Variable locale", "Pointeur"],
      a: "Variable locale",
      m: "Une variable locale existe seulement dans la portée de la fonction où elle est définie."
    },
    {
      q: "Comment s’appelle une boucle placée à l’intérieur d’une autre boucle ?",
      options: ["Boucle interne", "Boucle récursive", "Boucle imbriquée", "Boucle double"],
      a: "Boucle imbriquée",
      m: "Les boucles imbriquées servent à parcourir des structures multidimensionnelles comme les matrices."
    },
    {
      q: "Quel type de variable contient l’adresse mémoire d’une autre variable ?",
      options: ["Référence", "Pointeur", "Constante", "Adresse"],
      a: "Pointeur",
      m: "Un pointeur permet de manipuler directement l’adresse d’une variable en mémoire."
    },
    {
      q: "Quel opérateur est utilisé en langage C pour obtenir l’adresse d’une variable ?",
      options: ["*", "&", "#", "%"],
      a: "&",
      m: "L’opérateur & retourne l’adresse mémoire d’une variable."
    },
    {
      q: "Quelle fonction du langage C permet d’allouer dynamiquement de la mémoire pendant l’exécution ?",
      options: ["malloc", "alloc", "reserve", "create"],
      a: "malloc",
      m: "malloc() réserve un espace mémoire dont la taille peut varier selon les besoins du programme."
    },
    {
      q: "Quelle est la différence entre le passage par valeur et le passage par référence ?",
      options: [
        "Valeur copie la donnée, Référence modifie l’originale",
        "Les deux modifient l’originale",
        "Référence copie la donnée",
        "Valeur et Référence sont identiques"
      ],
      a: "Valeur copie la donnée, Référence modifie l’originale",
      m: "Le passage par valeur copie la donnée, tandis que la référence agit sur la donnée originale."
    },
    {
      q: "Quel algorithme de tri choisit un pivot pour diviser et trier les sous-listes ?",
      options: ["QuickSort", "BubbleSort", "InsertionSort", "SelectionSort"],
      a: "QuickSort",
      m: "QuickSort divise la liste selon un pivot et trie récursivement les sous-parties."
    },
    {
      q: "Quelle structure gère les appels de fonctions et les variables locales pendant l’exécution ?",
      options: ["File", "Pile", "Table", "Mémoire cache"],
      a: "Pile",
      m: "La pile d’exécution garde les appels de fonctions dans l’ordre LIFO."
    },
    {
      q: "Quel langage est principalement utilisé pour la programmation système et embarquée ?",
      options: ["C", "Python", "JavaScript", "PHP"],
      a: "C",
      m: "Le langage C est performant et bas-niveau, idéal pour la programmation système."
    }
  ],
  "ci1-info": [
  {
    q: "Comment appelle-t-on un système qui permet de stocker, organiser et manipuler les informations ?",
    options: ["Base de données", "Système d’exploitation", "Programme", "Serveur"],
    a: "Base de données",
    m: "Une base de données stocke les informations de manière structurée pour des recherches rapides."
  },
  {
    q: "Quelle clé dans une base SQL établit une relation entre deux tables ?",
    options: ["Clé primaire", "Clé étrangère", "Index", "Attribut unique"],
    a: "Clé étrangère",
    m: "La clé étrangère relie une table à une autre via la clé primaire correspondante."
  },
  {
    q: "Quelle méthode HTTP est utilisée pour envoyer des données au serveur ?",
    options: ["GET", "POST", "PUT", "DELETE"],
    a: "POST",
    m: "POST envoie des données (formulaires, JSON, etc.), contrairement à GET qui récupère."
  },
  {
    q: "Comment s’appelle une interface qui permet à deux systèmes différents de communiquer ?",
    options: ["API", "Socket", "Port", "Classe"],
    a: "API",
    m: "Une API (Application Programming Interface) permet l’échange de données entre applications."
  },
  {
    q: "Quelle méthode transforme chaque élément d’un tableau pour produire un nouveau tableau ?",
    options: ["map", "filter", "reduce", "foreach"],
    a: "map",
    m: "map() applique une fonction à chaque élément et retourne un tableau transformé."
  },
  {
    q: "Que signifie le modèle d’architecture MVC ?",
    options: [
      "Modèle-Vue-Contrôleur",
      "Mémoire-Vitesse-Code",
      "Module-Version-Classe",
      "Main-Variable-Constante"
    ],
    a: "Modèle-Vue-Contrôleur",
    m: "MVC sépare la logique métier, la présentation et la gestion des interactions."
  },
  {
    q: "Quel type d’API permet de demander exactement les champs nécessaires ?",
    options: ["REST", "GraphQL", "SOAP", "RPC"],
    a: "GraphQL",
    m: "GraphQL regroupe les données nécessaires en une seule requête flexible."
  },
  {
    q: "Comment appelle-t-on l’opération qui combine plusieurs tables selon une condition ?",
    options: ["Jointure", "Fusion", "Concaténation", "Agrégation"],
    a: "Jointure",
    m: "Une jointure SQL assemble les données liées via des clés communes."
  },
  {
    q: "Comment nomme-t-on une clé formée de plusieurs attributs dans une table SQL ?",
    options: ["Clé composite", "Clé multiple", "Index", "Attribut combiné"],
    a: "Clé composite",
    m: "Une clé composite combine plusieurs colonnes pour garantir l’unicité d’un enregistrement."
  },
  {
    q: "Quel protocole est utilisé pour sécuriser la communication entre un client et un serveur web ?",
    options: ["HTTP", "HTTPS", "FTP", "SSH"],
    a: "HTTPS",
    m: "HTTPS chiffre les échanges à l’aide du protocole SSL/TLS."
  }
],
  "ci1-autre": [
  {
    q: "Comment appelle-t-on un ensemble d’ordinateurs interconnectés pour échanger des données ?",
    options: ["Serveur", "Réseau", "Cloud", "Routeur"],
    a: "Réseau",
    m: "Un réseau permet le partage de ressources et de communication entre ordinateurs."
  },
  {
    q: "Comment s’appelle la technologie qui permet de stocker des fichiers et services sur Internet ?",
    options: ["Cloud", "Serveur", "Proxy", "Cache"],
    a: "Cloud",
    m: "Le cloud computing permet un accès distant aux données et applications."
  },
  {
    q: "Quelle est la différence entre Internet et le Web ?",
    options: [
      "Internet est matériel, le Web est un service",
      "Aucune différence",
      "Web = réseau, Internet = pages",
      "Internet est plus lent"
    ],
    a: "Internet est matériel, le Web est un service",
    m: "Internet est l’infrastructure mondiale, le Web est un service fonctionnant dessus."
  },
  {
    q: "Quel dispositif filtre les données échangées entre un ordinateur et un réseau ?",
    options: ["Pare-feu", "Routeur", "Serveur DNS", "Proxy"],
    a: "Pare-feu",
    m: "Un pare-feu protège le système contre les accès non autorisés."
  },
  {
    q: "Comment appelle-t-on un réseau local couvrant une petite zone (bâtiment, école) ?",
    options: ["WAN", "LAN", "MAN", "PAN"],
    a: "LAN",
    m: "Local Area Network : relie les ordinateurs sur un même site."
  },
  {
    q: "Quel est le nom d’un réseau qui relie plusieurs réseaux locaux sur de longues distances ?",
    options: ["WAN", "LAN", "MAN", "VPN"],
    a: "WAN",
    m: "Wide Area Network relie des LAN à grande échelle."
  },
  {
    q: "Quelle technologie permet de créer plusieurs systèmes indépendants sur une seule machine ?",
    options: ["Virtualisation", "Cloud", "Multi-threading", "Containerisation"],
    a: "Virtualisation",
    m: "Chaque machine virtuelle dispose de son propre système d’exploitation."
  },
  {
    q: "Comment appelle-t-on un réseau privé sécurisé accessible via Internet ?",
    options: ["VPN", "Proxy", "DNS", "Firewall"],
    a: "VPN",
    m: "Un VPN chiffre les données et masque l’adresse IP."
  },
  {
    q: "Quel appareil relie différents réseaux et oriente les paquets vers leur destination ?",
    options: ["Routeur", "Switch", "Modem", "Serveur"],
    a: "Routeur",
    m: "Le routeur choisit la meilleure route pour les paquets de données."
  },
  {
    q: "Quel protocole traduit les noms de domaine en adresses IP ?",
    options: ["DNS", "HTTP", "FTP", "SMTP"],
    a: "DNS",
    m: "Le DNS convertit les noms de domaine en adresses IP."
  }
],
ci2: [
  {
    q: "Quelle opération permet de réorganiser des données selon un ordre précis ?",
    options: ["Tri", "Filtrage", "Fusion", "Agrégation"],
    a: "Tri",
    m: "Le tri classe les éléments par ordre croissant, décroissant ou alphabétique."
  },
  {
    q: "Quel protocole assure une transmission fiable et ordonnée des données ?",
    options: ["TCP", "UDP", "HTTP", "IP"],
    a: "TCP",
    m: "TCP garantit que chaque paquet arrive dans le bon ordre et sans perte."
  },
  {
    q: "Comment appelle-t-on un ordinateur qui héberge et fournit des pages web aux clients ?",
    options: ["Serveur web", "Client", "Proxy", "DNS"],
    a: "Serveur web",
    m: "Un serveur web envoie le contenu des sites Internet aux navigateurs."
  },
  {
    q: "Quelle est la complexité typique d’un algorithme de tri rapide ?",
    options: ["O(n²)", "O(n log n)", "O(n)", "O(log n)"],
    a: "O(n log n)",
    m: "QuickSort et MergeSort ont une complexité moyenne O(n log n)."
  },
  {
    q: "Comment sécuriser une API contre les accès non autorisés ?",
    options: ["Authentification", "Compression", "Cache", "Clé publique uniquement"],
    a: "Authentification",
    m: "On utilise des tokens, clés API ou OAuth avec HTTPS."
  },
  {
    q: "Quelle est la différence entre une pile et une file ?",
    options: ["LIFO/FIFO", "FIFO/LIFO", "Les deux sont identiques", "Aucune"],
    a: "LIFO/FIFO",
    m: "Pile : dernier entré, premier sorti (LIFO). File : premier entré, premier sorti (FIFO)."
  },
  {
    q: "Quel mécanisme de base de données permet d’accélérer la recherche des données ?",
    options: ["Index", "Vue", "Clé primaire", "Trigger"],
    a: "Index",
    m: "Un index optimise les requêtes de lecture en créant des accès rapides."
  },
  {
    q: "Comment appelle-t-on le processus qui convertit des données en valeur unique et fixe ?",
    options: ["Hachage", "Compression", "Encodage", "Chiffrement"],
    a: "Hachage",
    m: "Le hachage crée une empreinte unique pour vérifier ou stocker des données."
  },
  {
    q: "Quel algorithme est utilisé pour trouver le plus court chemin dans un graphe pondéré ?",
    options: ["Dijkstra", "Prim", "Kruskal", "Bellman-Ford"],
    a: "Dijkstra",
    m: "L’algorithme de Dijkstra calcule les distances minimales depuis un nœud source."
  },
  {
    q: "Quel protocole chiffre les échanges entre client et serveur sur Internet ?",
    options: ["SSL/TLS", "HTTP", "SSH", "DNS"],
    a: "SSL/TLS",
    m: "SSL/TLS protège la communication contre les interceptions (utilisé par HTTPS)."
  }
],

}

export function normalize2(s) {
  return baseNormalize(s)
}

function asArrayLevel(level) {
  return Array.isArray(level)
    ? level
    : [
      ...(level?.facile || []),
      ...(level?.moyenne || []),
      ...(level?.difficile || []),
    ]
}

export function getPool2(levelKey) {
  const source = (key) => {
    if (key === 'all') {
      const fromQ2 = Object.values(QUIZ2).length
        ? Object.values(QUIZ2).flatMap(asArrayLevel)
        : []
      const fromQ = Object.values(QUIZ).flatMap(asArrayLevel)
      // prefer QUIZ2 if provided, else fallback to QUIZ
      return (fromQ2.length ? fromQ2 : fromQ)
    }
    // single level
    const lvl2 = QUIZ2[levelKey]
    if (lvl2 && asArrayLevel(lvl2).length) return asArrayLevel(lvl2)
    const lvl = QUIZ[levelKey]
    return lvl ? asArrayLevel(lvl) : []
  }
  return source(levelKey)
}

export function shuffle2(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pickMany2(levelKey, count) {
  const pool = getPool2(levelKey)
  if (!pool.length) return []
  return shuffle2(pool).slice(0, Math.min(count, pool.length))
}

// Similarity scoring to produce close, confusing distractors
function similarityScore2(a, b) {
  const an = baseNormalize(a)
  const bn = baseNormalize(b)
  if (!an || !bn) return 0
  let score = 0
  score += Math.max(0, 3 - Math.abs(an.length - bn.length))
  if (an[0] === bn[0]) score += 2
  const at = new Set(an.split(/\s+|[-_:]/).filter(Boolean))
  const bt = new Set(bn.split(/\s+|[-_:]/).filter(Boolean))
  let overlap = 0
  at.forEach(t => { if (bt.has(t)) overlap++ })
  score += overlap
  const acrA = an.replace(/[^a-z]/g, '').slice(0, 3)
  const acrB = bn.replace(/[^a-z]/g, '').slice(0, 3)
  if (acrA && acrA === acrB) score += 1
  return score
}

const CONFUSION_MAP2 = {
  cpu: ['gpu', 'apu', 'uc', 'processeur'],
  ram: ['rom', 'cache', 'memoire vive', 'memoire tampon'],
  rom: ['ram', 'eprom', 'flash'],
  pile: ['file', 'stack', "pile d'appels"],
  file: ['pile', 'queue', 'fifo'],
  tcp: ['udp', 'http', 'tcp/ip'],
  udp: ['tcp', 'quic'],
  lan: ['wan', 'man', 'wlan'],
  wan: ['lan', 'vpn'],
  api: ['sdk', 'cli', 'rest', 'graphql'],
  https: ['http', 'ssl', 'tls'],
  'ssl/tls': ['tls', 'ssl', 'https'],
}

function simpleMutations2(ans) {
  const out = new Set()
  const base = ans.toString()
  const low = base.toLowerCase()
  const cap = base.charAt(0).toUpperCase() + base.slice(1)
  const noSpace = base.replace(/\s+/g, '')
  const withSpace = base.replace(/([A-Z])/g, ' $1').trim()
  const plural = /s$/.test(low) ? low.replace(/s$/, '') : low + 's'
  const accentless = base.normalize('NFD').replace(/\p{Diacritic}/gu, '')
    ;[low, cap, noSpace, withSpace, plural, accentless].forEach(v => out.add(v))
  return Array.from(out)
}

function makeConfusingVariants2(correct, poolCandidates) {
  const res = []
  const n = baseNormalize(correct)
  if (CONFUSION_MAP2[n]) res.push(...CONFUSION_MAP2[n])
  res.push(...simpleMutations2(correct))
  const near = poolCandidates
    .map(w => ({ w, s: similarityScore2(correct, w) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, 6)
    .map(x => x.w)
  res.push(...near)
  const seen = new Set()
  const uniq = []
  for (const x of res) {
    const k = baseNormalize(x)
    if (k && !seen.has(k)) { seen.add(k); uniq.push(x) }
  }
  return uniq
}

export function buildOptions2(pool, correctAnswer, k = 4) {
  const correct = correctAnswer
  const seen = new Set([baseNormalize(correct)])
  const candidates = []
  for (const item of pool) {
    const ans = item?.a
    if (!ans) continue
    const key = baseNormalize(ans)
    if (seen.has(key)) continue
    candidates.push(ans)
  }
  const ranked = candidates
    .map(w => ({ w, s: similarityScore2(correct, w) }))
    .sort((a, b) => b.s - a.s)
    .map(x => x.w)
  let wrongs = ranked.slice(0, Math.max(0, k - 1))
  if (wrongs.length < k - 1) {
    const needed = (k - 1) - wrongs.length
    const synthetics = makeConfusingVariants2(correct, candidates)
      .filter(x => !seen.has(baseNormalize(x)))
    wrongs = wrongs.concat(synthetics.slice(0, needed))
  }
  return shuffle2([correct, ...wrongs.slice(0, Math.max(0, k - 1))])
}
