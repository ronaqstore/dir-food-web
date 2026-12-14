import type { LegalSectionItem, TranslatorFn } from '@/types/pages';

export function buildPrivacySections(t: TranslatorFn): LegalSectionItem[] {
  return [
    { id: 'who-we-are', heading: t('sections.who.h'), paragraphs: [t('sections.who.p1')] },
    {
      id: 'what-we-collect',
      heading: t('sections.collect.h'),
      paragraphs: [t('sections.collect.p1')],
      bullets: [
        t('sections.collect.b1'),
        t('sections.collect.b2'),
        t('sections.collect.b3'),
        t('sections.collect.b4')
      ]
    },
    { id: 'how-we-use', heading: t('sections.use.h'), paragraphs: [t('sections.use.p1')] },
    { id: 'sharing', heading: t('sections.sharing.h'), paragraphs: [t('sections.sharing.p1')] },
    { id: 'storage', heading: t('sections.storage.h'), paragraphs: [t('sections.storage.p1')] },
    { id: 'retention', heading: t('sections.retention.h'), paragraphs: [t('sections.retention.p1')] },
    { id: 'choices', heading: t('sections.choices.h'), paragraphs: [t('sections.choices.p1')] },
    { id: 'changes', heading: t('sections.changes.h'), paragraphs: [t('sections.changes.p1')] }
  ];
}

export function buildTermsSections(t: TranslatorFn): LegalSectionItem[] {
  return [
    { id: 'what-it-is', heading: t('sections.what.h'), paragraphs: [t('sections.what.p1')] },
    { id: 'ordering', heading: t('sections.ordering.h'), paragraphs: [t('sections.ordering.p1')] },
    { id: 'menus-fees', heading: t('sections.menus.h'), paragraphs: [t('sections.menus.p1')] },
    { id: 'restaurants', heading: t('sections.restaurants.h'), paragraphs: [t('sections.restaurants.p1')] },
    { id: 'acceptable-use', heading: t('sections.use.h'), paragraphs: [t('sections.use.p1')] },
    { id: 'content', heading: t('sections.content.h'), paragraphs: [t('sections.content.p1')] },
    { id: 'liability', heading: t('sections.liability.h'), paragraphs: [t('sections.liability.p1')] },
    { id: 'changes', heading: t('sections.changes.h'), paragraphs: [t('sections.changes.p1')] }
  ];
}
