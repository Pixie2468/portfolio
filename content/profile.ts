import profileData from "../data/profile.json";

export interface ExploringItem {
  period: string;
  topic: string;
  area: string;
  note: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  url?: string | null;
  period: string;
  detail: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface EducationInfo {
  degree: string;
  institution: string;
  period: string;
  previous: string;
  recognitions: string[];
}

export interface ProfileContent {
  intro: string[];
  focusNote: string;
  experience: ExperienceItem[];
  skills: SkillGroup[];
  education: EducationInfo;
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
