import type { FaqEntry, FaqGroupItem, TranslatorFn } from '@/types/pages';

const FAQ_GROUP_DEFS = [
  {
    id: 'ordering',
    titleKey: 'groups.ordering.title',
    descKey: 'groups.ordering.desc',
    keys: ['o1', 'o2', 'o3', 'o4'],
    linkLabelKey: 'groups.ordering.link',
    linkHref: '/restaurants'
  },
  {
    id: 'menus',
    titleKey: 'groups.menus.title',
    descKey: 'groups.menus.desc',
    keys: ['m1', 'm2', 'm3']
  },
  {
    id: 'owners',
    titleKey: 'groups.owners.title',
    descKey: 'groups.owners.desc',
    keys: ['r1', 'r2', 'r3'],
    linkLabelKey: 'groups.owners.link',
    linkHref: '/partner'
  },
  {
    id: 'safety',
    titleKey: 'groups.safety.title',
    descKey: 'groups.safety.desc',
    keys: ['s1', 's2', 's3'],
    linkLabelKey: 'groups.safety.link',
    linkHref: '/contact'
  }
] as const;

export function buildFaqGroups(t: TranslatorFn): FaqGroupItem[] {
  return FAQ_GROUP_DEFS.map((group) => ({
    id: group.id,
    title: t(group.titleKey),
    description: t(group.descKey),
    items: group.keys.map((key) => ({
      id: key,
      question: t(`items.${key}.q`),
      answer: t(`items.${key}.a`)
    })),
    ...('linkLabelKey' in group && group.linkLabelKey
      ? { linkLabel: t(group.linkLabelKey), linkHref: group.linkHref }
      : {})
  }));
}

export function flattenFaqEntries(groups: FaqGroupItem[]): FaqEntry[] {
  return groups.flatMap((group) =>
    group.items.map((item) => ({ question: item.question, answer: item.answer }))
  );
}
