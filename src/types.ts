/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type LanguageCode = 'en' | 'es' | 'fr' | 'hi';

export interface TranslationStrings {
  title: string;
  subtitle: string;
  searchPlaceholder: string;
  categoriesTitle: string;
  chatAssistantTitle: string;
  chatPlaceholder: string;
  services: {
    [key: string]: {
      title: string;
      description: string;
    }
  };
  common: {
    back: string;
    next: string;
    submit: string;
    continue: string;
    cancel: string;
    officialPortal: string;
  };
  slogans: string[];
  vault: {
    title: string;
    description: string;
    empty: string;
  };
  accessibility: {
    title: string;
    textSize: string;
    contrast: string;
    keyboardNav: string;
    screenReader: string;
  };
  emergency: {
    title: string;
    praise: string;
    call: string;
  };
}

export interface ServiceCategory {
  id: string;
  icon: any;
  colorClass: string;
  externalUrl?: string;
  category: 'personal' | 'mobility' | 'infrastructure' | 'civic';
}

export interface PublicService {
  id: string;
  categoryId: string;
  titleKey: string;
  steps: ServiceStep[];
}

export interface ServiceStep {
  id: string;
  titleKey: string;
  descriptionKey: string;
  fields: FormField[];
}

export interface FormField {
  id: string;
  labelKey: string;
  type: 'text' | 'email' | 'select' | 'textarea' | 'date';
  options?: { value: string; labelKey: string }[];
  placeholderKey?: string;
  required?: boolean;
}
