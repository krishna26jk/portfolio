export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  category: 'ML' | 'Web' | 'Integrated' | 'Ongoing';
  metrics?: { label: string; value: string }[];
  image: string;
  imageClassName?: string;
  link?: string;
  github?: string;
}

export interface Skill {
  name: string;
  level: number;
  category: 'Machine Learning' | 'Web Development' | 'Programming' | 'Tools';
}

export interface Achievement {
  title: string;
  description: string;
  tech: string[];
  outcome: string;
  image?: string;
}
