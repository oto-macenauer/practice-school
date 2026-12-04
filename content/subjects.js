// Subject definitions. Order = display order.
School.SUBJECTS = [
  {
    "id": "cestina",
    "name": "Čeština",
    "icon": "📝",
    "color": "#e17055",
    "speechLang": "cs-CZ"
  },
  {
    "id": "anglictina",
    "name": "Angličtina",
    "icon": "🔤",
    "color": "#0984e3",
    "speechLang": "en-GB"
  },
  {
    "id": "matematika",
    "name": "Matematika",
    "icon": "🔢",
    "color": "#6c5ce7",
    "speechLang": "cs-CZ"
  },
  {
    "id": "vlastiveda",
    "name": "Vlastivěda",
    "icon": "🏰",
    "color": "#d4a017",
    "speechLang": "cs-CZ"
  },
  {
    "id": "prirodoveda",
    "name": "Přírodověda",
    "icon": "🌿",
    "color": "#00b894",
    "speechLang": "cs-CZ"
  },
  {
    "id": "hudebni",
    "name": "Hudební výchova",
    "icon": "🎵",
    "color": "#0abde3",
    "speechLang": "cs-CZ"
  },
  {
    "id": "logika",
    "name": "Logika",
    "icon": "🧩",
    "color": "#e84393",
    "speechLang": "cs-CZ"
  }
];

// Tags group items inside a subject; the subject page can filter by them.
// A catalog entry lists its tags as `tags: ["pet"]`.
School.TAGS = {
  "pet": { "name": "PET", "icon": "🎯", "description": "příprava na zkoušku Cambridge B1 Preliminary" }
};
