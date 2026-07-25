import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & {
  size?: number;
};

function BaseIcon({ size = 20, children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function GitHubIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </BaseIcon>
  );
}

export function XIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.727-8.835L1.254 2.25H8.08l4.259 5.688L18.244 2.25Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </BaseIcon>
  );
}

export function FarcasterIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M18.24 17.24V6.76h-2.22v7.84c0 .72-.3 1.05-.92 1.05H13.8v2.19h1.97c1.8 0 2.47-.96 2.47-2.6Zm-7.96-5.97c0-1.7-1.02-2.66-2.72-2.66H4.76v10.63h2.22v-3.6h1.12c1.7 0 2.18.52 2.18 2.07v1.53h2.22v-1.8c0-1.52-.58-2.34-1.84-2.64 1.1-.35 1.62-1.22 1.62-2.53Zm-2.22.24c.72 0 1.05.3 1.05.9s-.33.9-1.05.9H6.98v-1.8h1.08Zm7.08-8.52A9.75 9.75 0 1 0 21.75 12 9.76 9.76 0 0 0 15.14 2.99Z" opacity="0" />
      <path d="M4.75 4.5h2.4l3.35 8.55h.1L14 4.5h2.35l-4.55 11.2h-2.5L4.75 4.5Zm9.55 14.25c2.7-1.15 4.45-3.85 4.45-6.75 0-4.15-3.35-7.5-7.5-7.5S3.75 7.85 3.75 12c0 2.9 1.75 5.6 4.45 6.75L12 21l2.3-2.25Z" opacity="0" />
      <path d="M7.2 4.75h9.6v2.05h-3.55v8.85c0 .84.34 1.22 1.08 1.22h1.52v2.55h-2.3c-2.1 0-3.28-1.12-3.28-3.13V6.8H7.2V4.75Z" />
    </BaseIcon>
  );
}

export function TalentIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 2.4 3.9 6.7v10.6L12 21.6l8.1-4.3V6.7L12 2.4Zm0 2.15 5.7 3v1.8L12 12.4 6.3 9.35v-1.8L12 4.55Zm-5.7 6.35 5 2.7v5.3l-5-2.65v-5.35Zm12.4 0v5.35l-5 2.65v-5.3l5-2.7Z" />
    </BaseIcon>
  );
}

export function TelegramIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M21.54 4.34 2.96 11.4c-1.27.5-1.26 1.2-.23 1.52l4.78 1.49 11.04-6.96c.52-.32 1-.15.61.2L9.9 15.3l-.4 4.28c.58 0 .84-.27 1.16-.58l2.78-2.7 5.78 4.27c1.06.58 1.82.28 2.09-.99L22.7 5.74c.32-1.28-.46-1.86-1.16-1.4Z" />
    </BaseIcon>
  );
}

export function DiscordIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M19.27 5.33A16.6 16.6 0 0 0 15.2 4.2l-.2.36a15.4 15.4 0 0 1 3.66 1.4 14.4 14.4 0 0 0-12.32 0 15 15 0 0 1 3.55-1.35l-.18-.3A16.5 16.5 0 0 0 5.7 5.34C2.7 9.77 1.95 14.08 2.32 18.33a16.8 16.8 0 0 0 5.07 2.56l.65-.99a11 11 0 0 1-1.63-.78l.4-.3c3.2 1.48 6.67 1.48 9.83 0l.4.3c-.52.31-1.07.57-1.64.78l.65.99a16.7 16.7 0 0 0 5.08-2.56c.45-4.92-.77-9.2-3.56-13Zm-10.4 9.3c-.99 0-1.8-.9-1.8-2s.79-2 1.8-2 1.82.9 1.8 2-.8 2-1.8 2Zm6.26 0c-.99 0-1.8-.9-1.8-2s.79-2 1.8-2 1.81.9 1.8 2-.8 2-1.8 2Z" />
    </BaseIcon>
  );
}

export function ZoraIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 2.25A9.75 9.75 0 1 0 21.75 12 9.76 9.76 0 0 0 12 2.25Zm0 1.8A7.95 7.95 0 1 1 4.05 12 7.96 7.96 0 0 1 12 4.05Zm-3.55 4.05h7.1v1.85h-4.2l4.35 6.25H8.45v-1.85h4.05L8.45 9.9V8.1Z" />
    </BaseIcon>
  );
}

export const brandIcons = {
  github: GitHubIcon,
  x: XIcon,
  farcaster: FarcasterIcon,
  talent: TalentIcon,
  telegram: TelegramIcon,
  discord: DiscordIcon,
  zora: ZoraIcon,
} as const;

export type BrandIconId = keyof typeof brandIcons;
