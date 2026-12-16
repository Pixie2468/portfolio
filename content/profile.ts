import profileData from "../data/profile.json";

export interface ExploringItem {
  period: string;
  topic: string;
  area: string;
  note: string;
}

export interface ProfileContent {
  intro: string[];
  focusNote: string;
  approach: Array<{
    index: string;
    title: string;
    detail: string;
  }>;
  interests: Array<{
    label: string;
    detail: string;
  }>;
  currentlyExploring: ExploringItem[];
}

export const profileContent: ProfileContent = profileData as ProfileContent;
