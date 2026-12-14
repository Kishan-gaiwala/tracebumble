export type WorksheetMode = "name" | "emergency" | "sightwords" | "alphabet";

export type LearningStyle = "progressive" | "dotted" | "bubble";

export type AgeGroup = "preschool" | "kindergarten";

export type GuideStyle = "us-color" | "us-gray" | "baseline";

export type MascotId = "bee" | "dino" | "rocket" | "unicorn" | "truck" | "none";

export interface WorksheetConfig {
  mode: WorksheetMode;
  nameText: string;
  emergencyPhone: string;
  emergencyAddress: string;
  sightWords: string[];
  alphabetSelection: string;
  learningStyle: LearningStyle;
  ageGroup: AgeGroup;
  guideStyle: GuideStyle;
  mascot: MascotId;
  batchMode: boolean;
  batchNames: string[];
}
