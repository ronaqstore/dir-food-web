import { IconExternalLink } from '@/components/icons';
import { Link } from '@/i18n/navigation';
import type { FooterLinkViewProps } from '@/types/pages';

export function FooterLinkView({ item, className }: FooterLinkViewProps) {
  if (item.external) {
    if (item.nofollow) {
      return (
        <a
          href={item.href}
          target='_blank'
          rel='noopener noreferrer nofollow'
          className={className}
        >
          <span>{item.label}</span>
          <IconExternalLink className='h-3.5 w-3.5 shrink-0 opacity-60' />
        </a>
      );
    }

    return (
      <a href={item.href} target='_blank' rel='noopener noreferrer' className={className}>
        <span>{item.label}</span>
        <IconExternalLink className='h-3.5 w-3.5 shrink-0 opacity-60' />
      </a>
    );
  }

  return (
    <Link href={item.href} className={className}>
      <span>{item.label}</span>
    </Link>
  );
}
