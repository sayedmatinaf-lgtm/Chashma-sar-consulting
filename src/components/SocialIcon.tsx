const paths = {
  LinkedIn: '/assets/social/linkedin.svg',
  Telegram: '/assets/social/telegram.svg',
  WhatsApp: '/assets/social/whatsapp.svg',
} as const;

export function SocialIcon({ platform, className }: { platform: string; className: string }) {
  if (!Object.hasOwn(paths, platform)) return null;
  const path = paths[platform as keyof typeof paths];

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className}`}
      style={{ mask: `url("${path}") center / contain no-repeat` }}
    />
  );
}
