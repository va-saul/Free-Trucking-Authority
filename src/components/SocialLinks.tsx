import { Instagram, Youtube } from "lucide-react";

const SOCIAL_LINKS = [
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@truckingauthorityuni",
    icon: <TikTokIcon />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/truckingauthorityuni/",
    icon: <Instagram />,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@TruckingAuthorityUniversity",
    icon: <Youtube />,
  },
];

function TikTokIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.49c-1.39.17-2.73-.11-4.03-.61-1.61-.61-2.89-1.57-4.06-2.65-.01 3.81.01 7.62-.01 11.43-.14 2.75-1.58 5.38-3.61 7.02-2.14 1.65-4.9 2.38-7.55 1.72C3.79 26.85 1.8 24.99.81 22.7c-1-2.3-.92-5.03.06-7.3 1-2.3 2.97-4.12 5.3-5.06 2.45-.96 5.18-.85 7.58.03v4.69c-.68-.35-1.4-.61-2.15-.79-1.47-.35-3.1-.25-4.45.5-1.35.75-2.35 2.02-2.75 3.49-.5 1.76-.15 3.7.87 5.16.97 1.39 2.55 2.26 4.24 2.5 1.85.28 3.81-.23 5.22-1.43 1.44-1.19 2.26-2.98 2.29-4.85.02-4.97.01-9.94.01-14.91C13.01 5.37 12.52.02 12.525.02Z" />
    </svg>
  );
}

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3" role="group" aria-label="Social media">
      {SOCIAL_LINKS.map(({ name, href, icon }) => (
        <a
          key={name}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Follow Trucking Authority University on ${name}`}
          title={name}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-gray-300 transition-colors hover:border-amber hover:bg-amber hover:text-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-navy [&>svg]:h-5 [&>svg]:w-5"
        >
          {icon}
        </a>
      ))}
    </div>
  );
}
