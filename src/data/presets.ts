export const SAMPLE_NAME_CHIPS = [
  "Emma",
  "Liam",
  "Sophia",
  "Noah",
  "Olivia",
];

export const SIGHT_WORD_PRESETS: {
  id: string;
  label: string;
  words: string[];
}[] = [
  {
    id: "prek-dolch",
    label: "Pre-K Dolch",
    words: ["the", "and", "see", "can", "big", "red"],
  },
  {
    id: "kinder-sight",
    label: "Kindergarten",
    words: ["like", "play", "said", "you", "come", "with"],
  },
  {
    id: "days",
    label: "Days of Week",
    words: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
  },
  {
    id: "colors",
    label: "Color Words",
    words: ["red", "blue", "yellow", "green", "orange", "purple"],
  },
];

export const ALPHABET_PRESETS: {
  id: string;
  label: string;
  value: string;
}[] = [
  { id: "Aa", label: "Aa", value: "Aa" },
  { id: "Bb", label: "Bb", value: "Bb" },
  { id: "Cc", label: "Cc", value: "Cc" },
  { id: "Dd", label: "Dd", value: "Dd" },
  { id: "Ee", label: "Ee", value: "Ee" },
  { id: "1-10", label: "1–10", value: "1-10" },
  { id: "11-20", label: "11–20", value: "11-20" },
  { id: "A-Z", label: "A–Z", value: "A-Z" },
];

export const MASCOT_OPTIONS: {
  id: "bee" | "dino" | "rocket" | "unicorn" | "truck" | "none";
  label: string;
}[] = [
  { id: "bee", label: "Bumblebee" },
  { id: "dino", label: "T-Rex Dino" },
  { id: "rocket", label: "Rocket" },
  { id: "unicorn", label: "Unicorn" },
  { id: "truck", label: "Dump Truck" },
  { id: "none", label: "No Mascot" },
];
