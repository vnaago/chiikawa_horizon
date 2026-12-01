export type Profile = {
  parent: string;
  email: string;
  child: string;
  age: string;
  preference: string;
};

export type Session = {
  date: string;
  topic: string;
  mode: string;
  points: number;
  mood: string;
};

export type Preferences = {
  sound: boolean;
  large: boolean;
  lexend: boolean;
  reduced: boolean;
  calm: boolean;
};

export type Page =
  | "home"
  | "learn"
  | "progress"
  | "parents"
  | "faq"
  | "contact"
  | "profile";
