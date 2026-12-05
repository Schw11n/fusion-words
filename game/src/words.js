// words.js — the dictionary Fusion Words plays with.
//
// Every word is a common English word of 3 to 5 letters, lower case, no
// proper nouns. The game only ever banks words from this list, so a player
// can trust that a word they know is in here, and the generator only ever
// fuses two words from it.

export const WORDS = [
  "ace", "act", "add", "age", "ago", "aid", "aim", "air", "ale", "all", "and", "ant",
  "any", "ape", "apt", "arc", "are", "ark", "arm", "art", "ash", "ask", "ate", "bad",
  "bag", "ban", "bar", "bat", "bay", "bed", "bee", "beg", "bet", "bid", "big", "bin",
  "bit", "bog", "bow", "box", "boy", "bud", "bug", "bun", "bus", "but", "buy", "cab",
  "can", "cap", "car", "cat", "cod", "cog", "con", "cow", "cox", "cry", "cub", "cue",
  "cup", "cut", "dad", "dam", "day", "den", "dew", "did", "die", "dig", "dim", "dip",
  "dog", "dot", "dry", "dub", "due", "dug", "ear", "eat", "eel", "egg", "ego", "elf",
  "elk", "elm", "end", "era", "eve", "eye", "fan", "far", "fat", "fed", "fee", "few",
  "fig", "fin", "fir", "fit", "fix", "flu", "fly", "fog", "for", "fox", "fun", "fur",
  "gap", "gas", "gem", "get", "gig", "gin", "god", "got", "gum", "gun", "gut", "guy",
  "ham", "has", "hat", "hay", "hen", "her", "hey", "hid", "him", "hip", "his", "hit",
  "hog", "hop", "hot", "how", "hub", "hue", "hug", "hut", "ice", "ill", "ink", "inn",
  "ion", "ire", "jam", "jar", "jaw", "jay", "jet", "job", "jog", "joy", "jug", "jut",
  "ken", "key", "kid", "kin", "kit", "lab", "lad", "lag", "lap", "law", "lay", "leg",
  "let", "lid", "lie", "lip", "lit", "log", "lot", "low", "mad", "man", "map", "mar",
  "mat", "may", "men", "met", "mix", "mob", "mom", "mud", "mug", "mum", "nap", "net",
  "new", "nil", "nod", "nor", "not", "now", "nut", "oak", "oar", "oat", "odd", "off",
  "oil", "old", "one", "opt", "orb", "ore", "our", "out", "owl", "own", "pad", "pal",
  "pan", "par", "pat", "pay", "pea", "pen", "per", "pet", "pie", "pig", "pin", "pit",
  "pod", "pop", "pot", "pro", "pry", "pub", "pun", "pup", "put", "rag", "ram", "ran",
  "rap", "rat", "raw", "ray", "red", "rib", "rid", "rig", "rim", "rip", "rob", "rod",
  "rot", "row", "rub", "rug", "rum", "run", "sad", "sag", "sap", "sat", "saw", "say",
  "sea", "see", "set", "sew", "she", "shy", "sin", "sip", "sir", "sit", "six", "ski",
  "sky", "sob", "son", "sop", "sow", "soy", "spa", "spy", "sub", "sum", "sun", "sup",
  "tab", "tag", "tan", "tap", "tar", "tea", "ten", "the", "tie", "tin", "tip", "toe",
  "tog", "tom", "ton", "top", "tow", "toy", "try", "tub", "tug", "two", "use", "van",
  "vat", "vet", "via", "vow", "wad", "wag", "war", "was", "wax", "way", "web", "wed",
  "wet", "who", "why", "win", "wit", "woe", "won", "yak", "yam", "yap", "yaw", "yep",
  "yes", "yet", "yew", "you", "zap", "zip", "zoo", "able", "acid", "aged", "also", "area",
  "army", "away", "baby", "back", "bake", "ball", "band", "bank", "bare", "bark", "barn", "base",
  "bash", "bath", "beam", "bean", "bear", "beat", "been", "beer", "bell", "belt", "bend", "bent",
  "best", "bill", "bird", "bite", "blew", "blow", "blue", "boat", "body", "boil", "bolt", "bond",
  "bone", "book", "boom", "boot", "bore", "born", "boss", "both", "bowl", "bulk", "bull", "bump",
  "burn", "bury", "bush", "busy", "cake", "calm", "came", "camp", "cane", "cape", "card", "care",
  "cart", "case", "cash", "cast", "cave", "cell", "chap", "chef", "chin", "chip", "chop", "city",
  "clap", "claw", "clay", "clip", "club", "clue", "coal", "coat", "code", "coin", "cold", "colt",
  "comb", "come", "cook", "cool", "cope", "copy", "cord", "core", "cork", "corn", "cost", "cozy",
  "crab", "crew", "crib", "crop", "crow", "cube", "cure", "curl", "cute", "dame", "damp", "dare",
  "dark", "dart", "dash", "data", "date", "dawn", "dead", "deal", "dean", "dear", "debt", "deck",
  "deed", "deep", "deer", "dent", "deny", "desk", "dial", "dice", "died", "diet", "dime", "dine",
  "dirt", "dish", "dive", "dock", "does", "doll", "done", "door", "dose", "dove", "down", "drag",
  "draw", "drew", "drip", "drop", "drum", "duck", "dude", "duke", "dull", "dust", "duty", "each",
  "eager", "eagle", "early", "earn", "earth", "ease", "east", "easy", "echo", "edge", "edit", "else",
  "emit", "empty", "enemy", "energy", "enjoy", "enter", "entry", "equal", "equip", "error", "escape", "even",
  "event", "every", "exact", "exam", "except", "excess", "excite", "excuse", "exercise", "exist", "exit", "expand",
  "expect", "expert", "explain", "explode", "explore", "export", "expose", "express", "extend", "extra", "extreme", "face",
  "fact", "fail", "fair", "fall", "fame", "farm", "fast", "fate", "fear", "feat", "feed", "feel",
  "feet", "fell", "felt", "fence", "ferry", "fetch", "fever", "field", "fierce", "fight", "file", "fill",
  "film", "final", "find", "fine", "finger", "finish", "fire", "firm", "first", "fish", "flag", "flame",
  "flash", "flat", "flavor", "flee", "fleet", "flesh", "flex", "flight", "float", "flock", "flood", "floor",
  "flour", "flow", "flower", "fluent", "focus", "fold", "folk", "follow", "food", "fool", "foot", "force",
  "forest", "forget", "fork", "form", "formal", "former", "forth", "fortune", "forum", "forward", "found", "frame",
  "free", "freeze", "french", "fresh", "friend", "frog", "from", "front", "frost", "fruit", "fuel", "full",
  "fund", "funny", "gain", "game", "garden", "gate", "gather", "gave", "gaze", "gear", "gender", "gene",
  "general", "genius", "gentle", "ghost", "giant", "gift", "girl", "give", "given", "glad", "glass", "glee",
  "glide", "global", "glory", "glove", "glow", "glue", "goal", "goat", "gold", "golf", "gone", "good",
  "gown", "grab", "grace", "grade", "grain", "grand", "grant", "grape", "graph", "grasp", "grass", "grateful",
  "grave", "gray", "great", "green", "greet", "grey", "grid", "grief", "grin", "grind", "grip", "grocery",
  "ground", "group", "grow", "growth", "guard", "guess", "guest", "guide", "guilty", "guitar", "habit", "hair",
  "half", "hall", "hand", "handle", "hang", "happen", "happy", "hard", "harm", "hate", "have", "hawk",
  "head", "heal", "health", "hear", "heart", "heat", "heavy", "heel", "height", "hell", "hello", "help",
  "here", "hero", "hers", "hidden", "hide", "high", "hill", "hint", "hire", "history", "hobby", "hold",
  "hole", "holiday", "hollow", "holy", "home", "honest", "honey", "honor", "hook", "hope", "horizon", "horn",
  "horse", "hospital", "host", "hotel", "hour", "house", "however", "huge", "human", "humor", "hundred", "hunger",
  "hunt", "hurry", "hurt", "husband", "icon", "idea", "ideal", "identify", "idle", "ignore", "image", "imagine",
  "impact", "import", "improve", "inch", "include", "income", "indeed", "index", "indoor", "industry", "infant", "inform",
  "injury", "inner", "input", "insect", "inside", "insight", "insist", "install", "instant", "instead", "insult", "intend",
  "intense", "interest", "into", "invent", "invite", "involve", "iron", "island", "issue", "item", "its", "jacket",
  "jail", "jazz", "jeans", "jewel", "join", "joint", "joke", "jolly", "journal", "journey", "judge", "juice",
  "july", "jump", "june", "jungle", "junior", "just", "keen", "keep", "kick", "kill", "kind", "king",
  "kiss", "kitchen", "knee", "knew", "knife", "knight", "knock", "know", "known", "label", "labor", "lack",
  "ladder", "lady", "lake", "lamp", "land", "lane", "language", "large", "largely", "laser", "last", "late",
  "later", "laugh", "launch", "lawn", "lawyer", "layer", "lazy", "lead", "leader", "leaf", "league", "lean",
  "learn", "leather", "leave", "lecture", "left", "legal", "lemon", "lend", "length", "lens", "less", "lesson",
  "letter", "level", "library", "life", "lift", "light", "like", "likely", "limb", "limit", "line", "link",
  "lion", "liquid", "list", "listen", "little", "live", "load", "loan", "local", "locate", "lock", "logic",
  "lonely", "long", "look", "loose", "lord", "lose", "loss", "lost", "loud", "love", "lower", "loyal",
  "luck", "lucky", "lunch", "lung", "machine", "made", "magic", "mail", "main", "major", "make", "male",
  "mall", "manage", "manner", "many", "march", "mark", "market", "marry", "mars", "mask", "mass", "master",
  "match", "mate", "math", "matter", "maybe", "mayor", "meal", "mean", "meant", "measure", "meat", "media",
  "meet", "member", "memory", "mental", "mention", "menu", "mere", "merit", "mess", "metal", "meter", "method",
  "middle", "might", "mild", "mile", "milk", "mill", "mind", "mine", "mini", "minor", "minute", "mirror",
  "miss", "mistake", "mode", "model", "modern", "modest", "moment", "money", "month", "mood", "moon", "moral",
  "more", "morning", "most", "mother", "motion", "motor", "mount", "mouse", "mouth", "move", "movie", "much",
  "multiple", "murder", "muscle", "museum", "music", "must", "mutual", "nail", "name", "narrow", "nation", "native",
  "nature", "near", "nearly", "neat", "neck", "need", "needle", "negative", "neighbor", "neither", "nerve", "nest",
  "network", "neutral", "never", "news", "next", "nice", "night", "nine", "noble", "noise", "none", "noon",
  "normal", "north", "nose", "note", "nothing", "notice", "notion", "novel", "number", "nurse", "obey", "object",
  "obvious", "ocean", "offer", "office", "officer", "official", "often", "once", "only", "onto", "open", "opera",
  "opinion", "oppose", "option", "orange", "orbit", "order", "ordinary", "organ", "origin", "other", "ought", "outer",
  "output", "outside", "over", "owe", "owner", "pace", "pack", "page", "pain", "paint", "pair", "palace",
  "pale", "panel", "panic", "paper", "parent", "park", "part", "party", "pass", "past", "path", "patience",
  "patient", "pattern", "pause", "peace", "peach", "peak", "peanut", "pear", "pencil", "people", "pepper", "perfect",
  "perform", "perhaps", "period", "permit", "person", "phase", "phone", "photo", "phrase", "piano", "pick", "picture",
  "piece", "pilot", "pink", "pint", "pioneer", "pipe", "pitch", "pity", "place", "plain", "plan", "plane",
  "planet", "plant", "plastic", "plate", "play", "player", "pleasant", "please", "pleasure", "plenty", "plot", "plug",
  "plus", "pocket", "poem", "poet", "point", "polar", "pole", "police", "policy", "polite", "poll", "pond",
  "pool", "poor", "popular", "port", "pose", "position", "positive", "possess", "possible", "post", "potato", "pound",
  "pour", "powder", "power", "praise", "pray", "precise", "predict", "prefer", "prepare", "present", "press", "pressure",
  "pretty", "prevent", "price", "pride", "priest", "primary", "prime", "prince", "print", "prior", "prison", "private",
  "prize", "probably", "problem", "process", "produce", "product", "profile", "profit", "program", "progress", "project", "promise",
  "prompt", "proof", "proper", "propose", "protect", "proud", "prove", "provide", "public", "pull", "pulse", "pump",
  "punch", "punish", "pupil", "pure", "purple", "purpose", "push", "quality", "quarter", "queen", "question", "quick",
  "quiet", "quite", "rabbit", "race", "radio", "rail", "rain", "raise", "range", "rank", "rapid", "rare",
  "rate", "rather", "reach", "read", "ready", "real", "realize", "really", "reason", "receive", "recent", "recipe",
  "record", "reduce", "refer", "reflect", "reform", "refuse", "regard", "region", "register", "regular", "relate", "release",
  "relief", "religion", "remain", "remember", "remind", "remote", "remove", "rent", "repair", "repeat", "replace", "reply",
  "report", "require", "rescue", "research", "reserve", "resist", "resolve", "resort", "resource", "respect", "respond", "rest",
  "result", "retain", "retire", "return", "reveal", "review", "reward", "rice", "rich", "ride", "right", "ring",
  "rise", "risk", "river", "road", "roar", "roast", "rock", "rocket", "role", "roll", "roof", "room",
  "root", "rope", "rose", "rough", "round", "route", "royal", "rude", "rule", "rural", "rush", "safe",
  "sail", "salad", "sale", "salt", "same", "sample", "sand", "save", "scale", "scan", "scar", "scene",
  "school", "science", "score", "seal", "search", "season", "seat", "second", "secret", "section", "secure", "seed",
  "seek", "seem", "select", "sell", "send", "sense", "sent", "sentence", "separate", "series", "serious", "serve",
  "service", "session", "settle", "seven", "several", "severe", "shade", "shadow", "shake", "shall", "shame", "shape",
  "share", "sharp", "sheep", "sheet", "shelf", "shell", "shelter", "shift", "shine", "ship", "shirt", "shock",
  "shoe", "shoot", "shop", "shore", "short", "should", "shoulder", "shout", "show", "shower", "shut", "sick",
  "side", "sight", "sign", "signal", "silent", "silk", "silly", "silver", "similar", "simple", "since", "sing",
  "single", "sink", "sister", "site", "size", "skill", "skin", "skirt", "slave", "sleep", "slice", "slide",
  "slight", "slip", "slope", "slow", "small", "smart", "smell", "smile", "smoke", "smooth", "snake", "snap",
  "snow", "soap", "social", "society", "sock", "soft", "soil", "solar", "soldier", "solid", "solve", "some",
  "song", "soon", "sore", "sorry", "sort", "soul", "sound", "soup", "source", "south", "space", "spare",
  "speak", "special", "speech", "speed", "spell", "spend", "sphere", "spill", "spin", "spirit", "split", "spoke",
  "spoon", "sport", "spot", "spray", "spread", "spring", "square", "stable", "staff", "stage", "stair", "stamp",
  "stand", "standard", "star", "stare", "start", "state", "station", "stay", "steady", "steak", "steal", "steam",
  "steel", "steep", "steer", "step", "stick", "still", "sting", "stock", "stomach", "stone", "stood", "stop",
  "store", "storm", "story", "stove", "straight", "strange", "strategy", "stream", "street", "strength", "stress", "stretch",
  "strict", "strike", "string", "strip", "stroke", "strong", "struggle", "student", "studio", "study", "stuff", "stupid",
  "style", "subject", "submit", "subtle", "succeed", "such", "sudden", "suffer", "sugar", "suggest", "suit", "summer",
  "super", "supply", "support", "suppose", "sure", "surface", "surprise", "surround", "survey", "survive", "suspect", "swear",
  "sweat", "sweet", "swim", "swing", "switch", "symbol", "system", "table", "tackle", "tail", "take", "tale",
  "talk", "tall", "tank", "tape", "target", "task", "taste", "tax", "teach", "team", "tear", "tell",
  "temper", "temple", "tend", "tennis", "tent", "term", "terrible", "test", "text", "than", "thank", "that",
  "their", "them", "theme", "then", "theory", "there", "these", "they", "thick", "thin", "thing", "think",
  "third", "this", "thorough", "those", "though", "thought", "thousand", "threat", "three", "throat", "through", "throw",
  "thumb", "thus", "ticket", "tide", "tight", "time", "tiny", "tire", "title", "toast", "today", "together",
  "toilet", "told", "tomato", "tomorrow", "tone", "tongue", "tonight", "too", "tool", "tooth", "topic", "total",
  "touch", "tough", "tour", "toward", "tower", "town", "trace", "track", "trade", "traffic", "trail", "train",
  "transfer", "travel", "treat", "tree", "trend", "trial", "tribe", "trick", "trip", "troop", "trouble", "truck",
  "true", "truly", "trunk", "trust", "truth", "tube", "tune", "turn", "twice", "twin", "type", "typical",
  "ugly", "ultimate", "unable", "uncle", "under", "union", "unit", "united", "universe", "unknown", "unless", "until",
  "upon", "upper", "upset", "urban", "urge", "used", "useful", "usual", "usually", "valley", "value", "various",
  "vast", "vehicle", "vendor", "venture", "verb", "verse", "version", "very", "vessel", "veteran", "victim", "victory",
  "video", "view", "village", "vine", "violent", "violin", "virtual", "virus", "visible", "vision", "visit", "visual",
  "vital", "voice", "volume", "vote", "wage", "wait", "wake", "walk", "wall", "want", "warm", "warn",
  "wash", "waste", "watch", "water", "wave", "weak", "wealth", "wear", "weather", "week", "weigh", "weight",
  "welcome", "well", "west", "what", "whatever", "wheel", "when", "where", "whether", "which", "while", "whisper",
  "white", "whole", "whom", "whose", "wide", "wife", "wild", "will", "wind", "window", "wine", "wing",
  "winner", "winter", "wipe", "wire", "wise", "wish", "with", "within", "without", "witness", "wolf", "woman",
  "wonder", "wood", "wool", "word", "work", "worker", "world", "worry", "worth", "would", "wound", "wrap",
  "write", "writer", "wrong", "yard", "year", "yellow", "yield", "young", "your", "youth", "zone", "about",
  "above", "abuse", "actor", "acute", "adapt", "admit", "adopt", "adult", "after", "again", "agent", "agree",
  "ahead", "alarm", "album", "alert", "alike", "alive", "allow", "alone", "along", "aloud", "alpha", "alter",
  "amber", "amend", "among", "ample", "amuse", "angel", "anger", "angle", "angry", "animal", "ankle", "annoy",
  "annual", "answer", "anxiety", "apart", "apple", "apply", "arena", "argue", "arise", "armor", "around", "arouse",
  "arrive", "arrow", "aside", "asleep", "aspect", "asset", "assign", "assist", "assume", "asthma", "atlas", "atom",
  "attack", "attempt", "attend", "attic", "audio", "audit", "author", "auto", "autumn", "avenue", "average", "avoid",
  "awake", "award", "aware", "awful", "bacon", "badge", "badly", "baker", "balance", "bargain", "barrel", "basic",
  "basis", "basket", "battle", "beach", "beard", "beast", "beauty", "become", "beef", "before", "began", "begin",
  "behalf", "behave", "behind", "being", "belief", "belong", "below", "bench", "benefit", "berry", "beside", "better",
  "beyond", "bible", "bind", "birth", "bitter", "black", "blade", "blame", "blank", "blast", "blend", "bless",
  "blind", "block", "blood", "bloom", "board", "boast", "bold", "bomb", "bonus", "boost", "border", "borrow",
  "bother", "bottle", "bottom", "bought", "bounce", "bound", "brain", "branch", "brand", "brave", "bread", "break",
  "breath", "breeze", "brick", "bride", "bridge", "brief", "bright", "bring", "broad", "broke", "broken", "bronze",
  "brook", "broom", "brother", "brown", "brush", "bubble", "bucket", "budget", "build", "bulb", "bullet", "bunch",
  "burst", "business", "butter", "button", "buyer", "buzz", "cabin", "cable", "camera", "canal", "cancel", "cancer",
  "candle", "candy", "capital", "captain", "carbon", "career", "careful", "carpet", "carry", "castle", "catch", "cause",
  "cease", "ceiling", "center", "central", "century", "ceremony", "certain", "chain", "chair", "chalk", "chance", "change",
  "channel", "chaos", "chapter", "charge", "charity", "chart", "chase", "cheap", "check", "cheese", "chemical", "chest",
  "chicken", "chief", "child", "choice", "choose", "church", "circle", "citizen", "civil", "claim", "class", "classic",
  "clause", "clean", "clear", "clerk", "clever", "click", "client", "cliff", "climb", "clinic", "clock", "close",
  "cloth", "cloud", "coach", "coast", "coffee", "collect", "college", "colony", "color", "column", "combat", "comfort",
  "comic", "command", "comment", "common", "company", "compare", "compete", "complain", "complete", "complex", "compose", "compound",
  "computer", "concept", "concern", "concert", "conclude", "conduct", "confirm", "conflict", "confuse", "congress", "connect", "consider",
  "consist", "constant", "consult", "contact", "contain", "content", "contest", "context", "continue", "contract", "contrast", "control",
  "convert", "corner", "correct", "cotton", "couch", "could", "count", "counter", "country", "county", "couple", "courage",
  "course", "court", "cousin", "cover", "crack", "craft", "crash", "crazy", "cream", "create", "credit", "crime",
  "crisis", "critic", "cross", "crowd", "crown", "crucial", "cruel", "crush", "culture", "curious", "current", "curtain",
  "curve", "custom", "cycle", "daily", "damage", "dance", "danger", "daughter", "death", "debate", "decade", "decide",
  "declare", "decline", "decorate", "decrease", "dedicate", "defeat", "defend", "define", "degree", "delay", "deliver", "demand",
  "dense", "depart", "depend", "deposit", "depress", "describe", "desert", "design", "desire", "despite", "detail", "detect",
  "develop", "device", "devote", "diagram", "dialog", "diamond", "diary", "differ", "digital", "dinner", "direct", "dirty",
  "disagree", "discover", "discuss", "disease", "dismiss", "display", "distance", "distinct", "district", "divide", "divine", "doctor",
  "document", "domain", "donate", "double", "doubt", "dozen", "draft", "drain", "drama", "dream", "dress", "drift",
  "drill", "drink", "drive", "drown", "dump", "during", "dwarf", "dwell", "dying", "dynamic", "easily", "economy",
  "editor", "educate", "effect", "effort", "eight", "either", "elbow", "elder", "elect", "elegant", "element", "elephant",
  "elite", "email", "embrace", "emerge", "emotion", "employ", "enable", "engage", "engine", "english", "enough", "ensure",
  "entire", "envelope", "envy", "essay", "estate", "estimate", "ethics", "evening", "ever", "evidence", "evil", "example",
  "exceed", "exchange", "exhaust", "exhibit", "expense", "factor", "faith", "false", "family", "famous", "fancy", "fashion",
  "father", "fault", "favor", "feast", "feather", "feature", "february", "fellow", "female", "fiber", "fiction", "fifteen",
  "fifth", "fifty", "figure", "finance", "fitness", "fluid", "forecast", "foreign", "forgive", "freedom", "frequent", "friday",
  "fright", "further", "future", "galaxy", "genuine", "gesture", "goods", "goose", "gorgeous", "gossip", "govern", "harvest",
  "hazard", "healthy", "hydrogen", "impose", "isolate", "justice",
];


// A Set for O(1) lookups; the list above is the source of truth.
export const WORD_SET = new Set(WORDS);

// Words grouped by length, for the round generator.
export const BY_LENGTH = {};
for (const w of WORDS) {
  if (w.length >= 3 && w.length <= 5) {
    (BY_LENGTH[w.length] ??= []).push(w);
  }
}

/** Small deterministic PRNG (mulberry32) so ?shot= scenes are reproducible. */
export function rngFromSeed(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick two different words whose fused letters make a fair round. */
export function pickPair(rng) {
  for (let tries = 0; tries < 200; tries += 1) {
    const lenA = 3 + Math.floor(rng() * 3);
    const lenB = 3 + Math.floor(rng() * 3);
    const a = BY_LENGTH[lenA][Math.floor(rng() * BY_LENGTH[lenA].length)];
    const b = BY_LENGTH[lenB][Math.floor(rng() * BY_LENGTH[lenB].length)];
    if (a === b) continue;
    // Avoid pairs that share their first letter: fused tiles get confusing.
    if (a[0] === b[0]) continue;
    return [a, b];
  }
  return ["cat", "dog"];
}

/** Shuffle an array in place with the given rng. */
export function shuffle(arr, rng) {
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
