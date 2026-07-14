export type Difficulty = 'Low' | 'Medium' | 'High' | 'Very High';

export interface MoneyRange {
  min: number | null;
  max: number | null;
  currency: string;
  dataStatus?: string;
}

export interface EligibilityInfo {
  education: string;
  workExperience: string;
  language: string;
  prerequisites: string;
  dataStatus?: string;
}

export interface ExamLevel {
  name: string;
  subjects: string[];
  format: string;
  passingRequirement: string;
}

export interface ExamStructure {
  levels: ExamLevel[];
  examWindows: string;
  dataStatus?: string;
}

export interface WhyChoose {
  overview: string;
  advantages: string[];
  bestFor: string[];
  avoidIf: string[];
}

export interface CareerProgressionStep {
  stage: string;
  description: string;
}

export interface CareerOpportunities {
  typicalEmployers: string[];
  industries: string[];
  progression: CareerProgressionStep[];
}

export interface CostsBreakdown {
  registration: MoneyRange;
  examFees: MoneyRange & { perLevel?: boolean };
  studyMaterial: MoneyRange;
  retakeFees: MoneyRange;
}

export interface ProsAndCons {
  pros: string[];
  cons: string[];
}

export interface Certification {
  slug: string;
  name: string;
  shortName: string;
  providerId: string;
  categorySlug: string;
  countryCodes: string[];
  summary: string;
  description: string;
  difficulty: Difficulty;
  careerLevel: string;
  examFormat: string;
  estimatedStudyHours: { min: number; max: number; perLevel?: boolean; dataStatus?: string };
  typicalCompletionYears: { min: number; max: number; dataStatus?: string };
  passRatePercent: Record<string, unknown>;
  renewalRequired: boolean;
  cpeHours: { annual: number | null; dataStatus?: string } | null;
  salaryImpactUSD: { entryLevel: number | null; midLevel: number | null; senior: number | null; dataStatus?: string };
  studyTimeline: { phase: string; weeks: number; description: string }[];
  recommendedOrder: string;
  eligibility: EligibilityInfo;
  examStructure: ExamStructure;
  whyChoose: WhyChoose;
  careerOpportunities: CareerOpportunities;
  costs: CostsBreakdown;
  prosAndCons: ProsAndCons;
  relatedFaqIds: string[];
  sources: { title: string; url: string; retrieved: string }[];
  lastUpdated: string;
  dataStatus?: string;
}

export interface Category {
  slug: string;
  name: string;
  shortDescription: string;
  certificationSlugs: string[];
}

export interface Country {
  code: string;
  name: string;
  region: string;
  currency: string;
  regulatorNotes: string;
  popularCertSlugs: string[];
  dataStatus?: string;
}

export interface AudienceRecommendation {
  audience: string;
  recommendation: string;
}

export interface DecisionMatrixRow {
  goal: string;
  recommendedCertSlug: string;
}

export interface Comparison {
  slug: string;
  title: string;
  certSlugs: [string, string];
  summary: string;
  recommendationNotes: string;
  audienceRecommendations: AudienceRecommendation[];
  difficultyComparisonNotes: string;
  studyCommitmentNotes: string;
  keyDifferences: string[];
  similarities: string[];
  decisionMatrix: DecisionMatrixRow[];
  relatedFaqIds: string[];
  lastUpdated: string;
  dataStatus?: string;
}

export interface Provider {
  id: string;
  name: string;
  website: string;
  headquarters: string;
  description: string;
  dataStatus?: string;
}

export interface Career {
  slug: string;
  title: string;
  relatedCertSlugs: string[];
  description: string;
  medianSalaryUSD: number | null;
  growthOutlook: string | null;
  dataStatus?: string;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  relatedCertSlugs: string[];
}

export interface Relationship {
  certSlug: string;
  relatedSlugs: string[];
}

export interface SearchDoc {
  type: 'certification' | 'category' | 'country' | 'comparison' | 'career';
  slug: string;
  title: string;
  description: string;
  url: string;
}
