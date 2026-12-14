import type { ReactNode } from 'react';

export interface LocalePageParams {
  locale: string;
}

export interface LocalePageProps {
  params: Promise<LocalePageParams>;
}

export interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<LocalePageParams>;
}

export interface HomePageSearchParams {
  q?: string;
  category?: string;
  inStock?: string;
}

export interface HomePageProps {
  params: Promise<LocalePageParams>;
  searchParams?: Promise<HomePageSearchParams>;
}

export interface RestaurantPageParams {
  locale: string;
  slug: string;
}

export interface RestaurantPageProps {
  params: Promise<RestaurantPageParams>;
}

export type TranslatorFn = (key: string) => string;

export interface SupportChannel {
  phone: string;
  display: string;
  whatsappUrl: string;
  telUrl: string;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export type JsonLdObject = Record<string, unknown>;

export interface JsonLdProps {
  id: string;
  data: JsonLdObject;
}

export interface BuildMetadataInput {
  locale: string;
  title: string;
  description: string;
  path: string;
}

export interface PageHeroBannerProps {
  breadcrumbs: BreadcrumbItem[];
  badge: string;
  badgeIcon: ReactNode;
  title: string;
  subtitle: string;
  metaText?: string;
  metaDateTime?: string;
  children?: ReactNode;
}

export interface FaqEntry {
  id?: string;
  question: string;
  answer: string;
}

export interface FaqAccordionProps {
  items: FaqEntry[];
}

export interface FaqGroupItem {
  id: string;
  title: string;
  description: string;
  items: FaqEntry[];
  linkLabel?: string;
  linkHref?: string;
}

export interface FaqPageViewProps {
  locale: string;
  breadcrumbs: BreadcrumbItem[];
}

export interface FaqDirectoryFilterProps {
  groups: FaqGroupItem[];
}

export interface LegalSectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface LegalCrossLink {
  label: string;
  href: string;
}

export interface LegalPageViewProps {
  breadcrumbs: BreadcrumbItem[];
  eyebrow: string;
  title: string;
  effectiveDateLabel: string;
  effectiveDateValue: string;
  tocLabel: string;
  intro: string;
  sections: LegalSectionItem[];
  highlights: string[];
  note: string;
  crossLinks: LegalCrossLink[];
}

export interface AboutStatTile {
  label: string;
  value: string;
}

export interface AboutStepperItem {
  id: string;
  title: string;
  description: string;
}

export interface AboutHowItWorksStepperProps {
  buyersLabel: string;
  ownersLabel: string;
  buyerSteps: AboutStepperItem[];
  ownerSteps: AboutStepperItem[];
}

export interface AboutDistrictChip {
  id: string;
  name: string;
}

export interface AboutPageStats {
  restaurantsCount: number | null;
  citiesCount: number | null;
}

export interface AboutPageData {
  stats: AboutPageStats;
  cities: AboutDistrictChip[];
}

export interface AboutContentProps {
  locale: string;
  stats: AboutPageStats;
  cities: AboutDistrictChip[];
}

export type ContactTopicCode =
  | 'orderHelp'
  | 'deliveryArea'
  | 'listRestaurant'
  | 'wrongMenu'
  | 'noReply'
  | 'partnership'
  | 'other';

export type ContactTopicIconKey =
  | 'search'
  | 'mapPin'
  | 'store'
  | 'warning'
  | 'whatsapp'
  | 'info';

export interface ContactTopicTileItem {
  id: string;
  topic: ContactTopicCode;
  title: string;
  description: string;
  icon: ContactTopicIconKey;
}

export interface ContactTopicHubProps {
  tiles: ContactTopicTileItem[];
}

export interface ContactFormErrors {
  name?: string;
  phone?: string;
  city?: string;
  topic?: string;
  message?: string;
}

export interface ContactSelectTopicDetail {
  topic: string;
}

export interface ContactFormProps {
  cities: string[];
}

export interface ContactContentProps {
  locale: string;
  cities: string[];
}

export interface PartnerPageViewProps {
  locale: string;
  breadcrumbs: BreadcrumbItem[];
}

export interface FooterLinkItem {
  id: string;
  href: string;
  label: string;
  external?: boolean;
  nofollow?: boolean;
}

export interface FooterLinkViewProps {
  item: FooterLinkItem;
  className: string;
}

export interface FooterGroupItem {
  id: string;
  title: string;
  items: FooterLinkItem[];
}

export interface FooterMobileAccordionsProps {
  groups: FooterGroupItem[];
}

export interface LegalPageSkeletonProps {
  sectionsCount?: number;
}

export interface SearchableSelectOptionItem {
  value: string;
  label: string;
  sublabel?: string;
}

export interface RemoteSelectFetchParams {
  page: number;
  limit: number;
  q: string;
}

export interface RemoteSelectPageResult {
  options: SearchableSelectOptionItem[];
  total: number;
  hasMore: boolean;
}

export interface UseRemoteSelectConfig {
  fetchPage: (params: RemoteSelectFetchParams) => Promise<RemoteSelectPageResult>;
  fallbackOptions?: SearchableSelectOptionItem[];
  pageSize?: number;
  enabled?: boolean;
  resetKey?: string;
}

export interface UseRemoteSelectResult {
  options: SearchableSelectOptionItem[];
  total: number;
  hasMore: boolean;
  isLoading: boolean;
  search: string;
  setSearch: (q: string) => void;
  loadMore: () => void;
  reset: () => void;
}

export interface SearchablePaginatedSelectProps {
  id: string;
  value: string;
  displayValue?: string;
  placeholder: string;
  searchPlaceholder: string;
  emptyText: string;
  loadMoreLabel: string;
  loadingLabel: string;
  showingOfText?: string;
  allLoadedLabel?: string;
  options: SearchableSelectOptionItem[];
  allOption?: SearchableSelectOptionItem;
  mode?: 'popover' | 'inline';
  leadingIcon?: ReactNode;
  error?: string;
  disabled?: boolean;
  allowClear?: boolean;
  clearLabel?: string;
  pageSize?: number;
  search?: string;
  onSearchChange?: (q: string) => void;
  onLoadMore?: () => void;
  hasMoreRemote?: boolean;
  isLoading?: boolean;
  totalRemote?: number;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  onSelect: (optionValue: string, option?: SearchableSelectOptionItem) => void;
}
