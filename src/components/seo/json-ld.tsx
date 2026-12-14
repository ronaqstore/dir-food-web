import type { JsonLdProps } from '@/types/pages';

export function JsonLd({ id, data }: JsonLdProps) {
  if (!data || typeof data !== 'object') return null;

  return (
    <script
      id={id}
      type='application/ld+json'
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, '\\u003c')
      }}
    />
  );
}
