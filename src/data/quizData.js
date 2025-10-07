// Quiz data: 30 questions per level: 10 facile, 10 moyenne, 10 difficile
// For now, full dataset provided for CP1 as requested; others can be filled later.

export const QUIZ = {
  cp1: [
    { q: "Quel composant matériel exécute les instructions et contrôle les périphériques d’un ordinateur ?", a: "CPU", m: "Le processeur (CPU) lit, interprète et exécute les instructions du programme." },
    { q: "Quelle mémoire temporaire permet de stocker les données pendant l’exécution d’un programme ?", a: "RAM", m: "La mémoire vive (RAM) garde les données tant que l’ordinateur est allumé." },
    { q: "Comment appelle-t-on une variable dont la valeur ne peut jamais être modifiée ?", a: "Constante", m: "Une constante garde toujours la même valeur, contrairement à une variable." },
    { q: "Quelle structure de données permet d’associer des clés à des valeurs pour un accès rapide ?", a: "Dictionnaire", m: "Un dictionnaire stocke les données sous forme clé-valeur, utile pour retrouver un élément efficacement." },
    { q: "Quelle boucle permet d’exécuter un bloc d’instructions au moins une fois avant de vérifier la condition ?", a: "Do-while", m: "Dans une boucle do-while, la condition est testée à la fin de chaque itération." },
    { q: "Quelle structure de données suit le principe 'dernier entré, premier sorti' ?", a: "Pile", m: "Une pile (stack) fonctionne en LIFO : Last In, First Out. Utilisée notamment pour la récursion ou les opérations d’annulation." },
    { q: "Comment appelle-t-on la mesure du temps ou de la mémoire utilisée par un algorithme ?", a: "Complexité", m: "La complexité évalue les performances d’un algorithme selon la taille des données." },
    { q: "Comment nomme-t-on une fonction qui s’appelle elle-même dans son propre code ?", a: "Récursive", m: "Une fonction récursive se répète jusqu’à atteindre une condition d’arrêt (cas de base)." },
    { q: "Quel langage simplifié est utilisé pour décrire un algorithme sans respecter une syntaxe particulière ?", a: "Pseudocode", m: "Le pseudocode sert à exprimer la logique d’un programme avant son implémentation." },
    { q: "Quelle boucle exécute un bloc d’instructions tant qu’une condition donnée est vraie ?", a: "While", m: "La boucle while teste la condition avant chaque itération." },
  ],

  cp2: [
    { q: "Quelle structure permet de stocker plusieurs valeurs du même type dans une seule variable ?", a: "Tableau", m: "Un tableau regroupe des éléments accessibles via leur index." },
    { q: "Comment appelle-t-on une variable déclarée à l’intérieur d’une fonction, accessible uniquement dans celle-ci ?", a: "Variable locale", m: "Une variable locale existe seulement dans la portée de la fonction où elle est définie." },
    { q: "Comment s’appelle une boucle placée à l’intérieur d’une autre boucle ?", a: "Boucle imbriquée", m: "Les boucles imbriquées servent à parcourir des structures multidimensionnelles comme les matrices." },
    { q: "Quel type de variable contient l’adresse mémoire d’une autre variable ?", a: "Pointeur", m: "Un pointeur permet de manipuler directement l’adresse d’une variable en mémoire." },
    { q: "Quel opérateur est utilisé en langage C pour obtenir l’adresse d’une variable ?", a: "&", m: "L’opérateur & retourne l’adresse mémoire d’une variable." },
    { q: "Quelle fonction du langage C permet d’allouer dynamiquement de la mémoire pendant l’exécution ?", a: "malloc", m: "malloc() réserve un espace mémoire dont la taille peut varier selon les besoins du programme." },
    { q: "Quelle est la différence entre le passage par valeur et le passage par référence d’un paramètre ?", a: "Valeur/Ref", m: "Le passage par valeur copie la donnée, tandis que le passage par référence modifie la donnée originale." },
    { q: "Quel algorithme de tri choisit un pivot pour diviser et trier les sous-listes ?", a: "QuickSort", m: "QuickSort divise la liste selon un pivot et trie récursivement les sous-parties." },
    { q: "Quelle structure gère les appels de fonctions et les variables locales pendant l’exécution ?", a: "Pile", m: "La pile d’exécution garde les appels de fonctions dans l’ordre LIFO." },
  ],

  'ci1-info': [
    { q: "Comment appelle-t-on un système qui permet de stocker, organiser et manipuler les informations ?", a: "Base de données", m: "Une base de données stocke les informations de manière structurée pour des recherches rapides." },
    { q: "Quelle clé dans une base SQL établit une relation entre deux tables ?", a: "Clé étrangère", m: "La clé étrangère relie une table à une autre via la clé primaire correspondante." },
    { q: "Quelle méthode HTTP est utilisée pour envoyer des données au serveur ?", a: "POST", m: "POST envoie des données (formulaires, JSON, etc.), contrairement à GET qui récupère." },
    { q: "Comment s’appelle une interface qui permet à deux systèmes différents de communiquer ?", a: "API", m: "Une API (Application Programming Interface) permet l’échange de données entre applications." },
    { q: "Quelle méthode transforme chaque élément d’un tableau pour produire un nouveau tableau ?", a: "map", m: "map() applique une fonction à chaque élément et retourne un tableau transformé." },
    { q: "Que signifie le modèle d’architecture MVC ?", a: "Modèle-Vue-Contrôleur", m: "Sépare la gestion des données (Modèle), l’affichage (Vue) et la logique (Contrôleur)." },
    { q: "Quel type d’API permet de demander exactement les champs nécessaires, évitant les requêtes multiples ?", a: "GraphQL", m: "GraphQL regroupe les données nécessaires en une seule requête flexible." },
    { q: "Comment appelle-t-on l’opération qui combine plusieurs tables selon une condition ?", a: "Jointure", m: "Une jointure SQL assemble les données liées via des clés communes." },
    { q: "Comment nomme-t-on une clé formée de plusieurs attributs dans une table SQL ?", a: "Clé composite", m: "Une clé composite combine plusieurs colonnes pour garantir l’unicité d’un enregistrement." },
  ],

  'ci1-autre': [
    { q: "Comment appelle-t-on un ensemble d’ordinateurs interconnectés pour échanger des données ?", a: "Réseau", m: "Un réseau permet le partage de ressources et de communication entre ordinateurs." },
    { q: "Comment s’appelle la technologie qui permet de stocker des fichiers et services sur Internet ?", a: "Cloud", m: "Le cloud computing permet un accès distant aux données et applications." },
    { q: "Quelle est la différence entre Internet et le Web ?", a: "Internet/Web", m: "Internet est l’infrastructure mondiale, tandis que le Web est un service fonctionnant dessus." },
    { q: "Quel type de base de données stocke les informations sous forme de tables reliées ?", a: "Base relationnelle", m: "Chaque table contient des relations logiques avec d’autres tables." },
    { q: "Quel dispositif filtre les données échangées entre un ordinateur et un réseau ?", a: "Pare-feu", m: "Un pare-feu protège le système contre les accès non autorisés." },
    { q: "Comment appelle-t-on un réseau local couvrant une petite zone (bâtiment, école) ?", a: "LAN", m: "Local Area Network : relie les ordinateurs sur un même site." },
    { q: "Quel est le nom d’un réseau qui relie plusieurs réseaux locaux sur de longues distances ?", a: "WAN", m: "Wide Area Network : relie des LAN à l’échelle d’un pays ou du monde." },
    { q: "Quelle technologie permet de créer plusieurs systèmes indépendants sur une seule machine ?", a: "Virtualisation", m: "Chaque machine virtuelle dispose de son propre système d’exploitation." },
    { q: "Comment appelle-t-on un réseau privé sécurisé accessible via Internet ?", a: "VPN", m: "Un Virtual Private Network chiffre les données et masque l’adresse IP." },
  ],

  ci2: [
    { q: "Quelle opération permet de réorganiser des données selon un ordre précis ?", a: "Tri", m: "Le tri classe les éléments par ordre croissant, décroissant ou alphabétique." },
    { q: "Quel protocole de communication assure une transmission fiable et ordonnée des données ?", a: "TCP", m: "TCP garantit que chaque paquet arrive dans le bon ordre et sans perte." },
    { q: "Comment appelle-t-on un ordinateur qui héberge et fournit des pages web aux clients ?", a: "Serveur web", m: "Un serveur web envoie le contenu des sites Internet aux navigateurs." },
    { q: "Comment nomme-t-on un point d’accès standardisé pour interagir avec une application ?", a: "API", m: "L’API sert d’intermédiaire entre différents logiciels ou services." },
    { q: "Quelle est la complexité typique d’un algorithme de tri rapide ou de fusion ?", a: "O(n log n)", m: "C’est la complexité moyenne des tris efficaces comme MergeSort ou QuickSort." },
    { q: "Comment sécuriser une API contre les accès non autorisés ?", a: "Authentification", m: "On utilise des tokens, clés API ou OAuth avec HTTPS." },
    { q: "Quelle est la différence entre une pile et une file ?", a: "LIFO/FIFO", m: "Pile : dernier entré, premier sorti (LIFO). File : premier entré, premier sorti (FIFO)." },
    { q: "Quel mécanisme de base de données permet d’accélérer la recherche des données ?", a: "Index", m: "Un index optimise les requêtes de lecture en créant des accès rapides." },
    { q: "Comment appelle-t-on le processus qui convertit des données en valeur unique et fixe ?", a: "Hachage", m: "Le hachage crée une empreinte unique pour stocker ou vérifier les données." },
    { q: "Quel algorithme est utilisé pour trouver le plus court chemin dans un graphe pondéré ?", a: "Dijkstra", m: "L’algorithme de Dijkstra calcule les distances minimales depuis un nœud source." },
    { q: "Quel protocole chiffre les échanges entre client et serveur sur Internet ?", a: "SSL/TLS", m: "Il protège la communication contre les interceptions (HTTPS l’utilise)." },
    { q: "Quelle est la différence entre un processus et un thread ?", a: "Exécution", m: "Un processus est un programme en cours, un thread est une tâche dans ce processus." }
  ]
}
export function pickOne(levelKey) {
  const pool = getPool(levelKey)
  if (!pool.length) return null
  return pool[Math.floor(Math.random() * pool.length)]
}

export function normalize(s) {
  return (s || '')
    .toString()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
}

// Helpers for multi-question MCQ quizzes
export function getPool(levelKey) {
  if (levelKey === 'all') {
    // flatten all levels into a single array
    return Object.values(QUIZ).flatMap(v => Array.isArray(v)
      ? v
      : [
          ...(v?.facile || []),
          ...(v?.moyenne || []),
          ...(v?.difficile || []),
        ])
  }
  const level = QUIZ[levelKey]
  if (!level) return []
  return Array.isArray(level)
    ? level
    : [
        ...(level.facile || []),
        ...(level.moyenne || []),
        ...(level.difficile || []),
      ]
}

export function shuffle(arr) {
  const a = arr.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function pickMany(levelKey, count) {
  const pool = getPool(levelKey)
  if (!pool.length) return []
  return shuffle(pool).slice(0, Math.min(count, pool.length))
}

// Prefer "close" distractors for more challenging MCQs
function similarityScore(a, b) {
  const an = normalize(a)
  const bn = normalize(b)
  if (!an || !bn) return 0
  let score = 0
  // length closeness
  score += Math.max(0, 3 - Math.abs(an.length - bn.length))
  // same first char
  if (an[0] === bn[0]) score += 2
  // token overlap
  const at = new Set(an.split(/\s+|[-_:]/).filter(Boolean))
  const bt = new Set(bn.split(/\s+|[-_:]/).filter(Boolean))
  let overlap = 0
  at.forEach(t => { if (bt.has(t)) overlap++ })
  score += overlap
  // common acronyms (very rough)
  const acrA = an.replace(/[^a-z]/g, '').slice(0,3)
  const acrB = bn.replace(/[^a-z]/g, '').slice(0,3)
  if (acrA && acrA === acrB) score += 1
  return score
}

export function buildOptions(pool, correctAnswer, k = 4) {
  const correct = correctAnswer
  const seen = new Set([normalize(correct)])
  const candidates = []
  for (const item of pool) {
    const ans = item?.a
    if (!ans) continue
    const key = normalize(ans)
    if (seen.has(key)) continue
    candidates.push(ans)
  }
  // rank by similarity to the correct answer
  const ranked = candidates
    .map(w => ({ w, s: similarityScore(correct, w) }))
    .sort((a,b) => b.s - a.s)
    .map(x => x.w)
  let wrongs = ranked.slice(0, Math.max(0, k - 1))

  // If not enough close options in pool, synthesize confusing variants
  if (wrongs.length < k - 1) {
    const needed = (k - 1) - wrongs.length
    const synthetics = makeConfusingVariants(correct, candidates)
      .filter(x => !seen.has(normalize(x)))
    wrongs = wrongs.concat(synthetics.slice(0, needed))
  }
  return shuffle([correct, ...wrongs.slice(0, Math.max(0, k - 1))])
}

// Synthetic confusing options when pool is insufficient
const CONFUSION_MAP = {
  'cpu': ['gpu', 'apu', 'uc', 'processeur'],
  'ram': ['rom', 'cache', 'memoire vive', 'memoire tampon'],
  'rom': ['ram', 'eprom', 'flash'],
  'pile': ['file', 'stack', 'pile d’appels'],
  'file': ['pile', 'queue', 'fifo'],
  'tcp': ['udp', 'http', 'tcp/ip'],
  'udp': ['tcp', 'quic'],
  'lan': ['wan', 'man', 'wlan'],
  'wan': ['lan', 'vpn'],
  'api': ['sdk', 'cli', 'rest', 'graphql'],
  'https': ['http', 'ssl', 'tls'],
  'ssl/tls': ['tls', 'ssl', 'https'],
  'json': ['xml', 'csv', 'yaml'],
  'quicksort': ['mergesort', 'heapsort', 'insertionsort'],
  'mergesort': ['quicksort', 'bubblesort', 'heapsort'],
  'while': ['do-while', 'for'],
  'do-while': ['while', 'for'],
}

function stripAccentsLower(s) {
  return (s || '').toString().normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

function simpleMutations(ans) {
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

function makeConfusingVariants(correct, poolCandidates) {
  const res = []
  const n = stripAccentsLower(correct)
  // from map
  if (CONFUSION_MAP[n]) res.push(...CONFUSION_MAP[n])
  // small mutations
  res.push(...simpleMutations(correct))
  // near pool candidates (first few by similarity)
  const near = poolCandidates
    .map(w => ({ w, s: similarityScore(correct, w) }))
    .sort((a,b) => b.s - a.s)
    .slice(0, 6)
    .map(x => x.w)
  res.push(...near)
  // unique
  const seen = new Set()
  const uniq = []
  for (const x of res) {
    const k = normalize(x)
    if (k && !seen.has(k)) { seen.add(k); uniq.push(x) }
  }
  return uniq
}
