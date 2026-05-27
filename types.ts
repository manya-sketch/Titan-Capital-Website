/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ProofPoint {
  id: string;
  number: string;
  title: string;
  description: string;
}

export interface WhySeedBenefit {
  id: string;
  number: string;
  title: string;
  description: string;
  iconId: 'access' | 'intros' | 'founders' | 'followon';
}

export interface Criterion {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface PortfolioItem {
  name: string;
  sector: string;
  stage: string;
  year: string;
  logo: string;
}
