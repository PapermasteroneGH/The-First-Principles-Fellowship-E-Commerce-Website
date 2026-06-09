/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CaseStudy {
  id: string;
  title: string;
  authors: string[];
  field: 'Sustainability' | 'Artificial Intelligence' | 'Engineering' | 'Economics' | 'Social Science' | 'Biotechnology';
  abstract: string;
  methodology: string;
  results: string;
  publishedDate: string;
  coverImage?: string;
  status: 'Published' | 'Under Review' | 'In Progress';
  tags: string[];
  awards?: string;
  url?: string;
}

export interface Competition {
  id: string;
  name: string;
  scope: string;
  eligibility: string;
  deadline: string;
  focus: string[];
  description: string;
  tips: string[];
  prize: string;
}

export interface Mentor {
  id: string;
  name: string;
  role: string;
  institution: string;
  expertise: string[];
  bio: string;
  imageUrl: string;
  availability: string;
  email: string;
}

export interface Workshop {
  id: string;
  title: string;
  instructor: string;
  date: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  spotsLeft: number;
  syllabus: string[];
  category: 'Writing' | 'Statistics' | 'Methodology' | 'Ideation';
  enrolled?: boolean;
}

export interface ProposalOutline {
  id: string;
  title: string;
  problem: string;
  assumptions: string[];
  firstPrinciplesTruths: string[];
  solutionReconstructed: string;
  researchQuestion: string;
  hypothesis: string;
  experimentalPlan: string;
  status: 'Draft' | 'Ready';
}
