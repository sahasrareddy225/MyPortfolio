import { Code2, Github, Linkedin, Terminal, Trophy } from 'lucide-react';

const ICON_MAP = {
  linkedin: Linkedin,
  github: Github,
  leetcode: Code2,
  codechef: Trophy,
  codeforces: Terminal,
};

export function SocialIcon({ id, className = 'h-4 w-4' }) {
  const Icon = ICON_MAP[id] || Code2;
  return <Icon className={className} aria-hidden="true" />;
}

export function HeroSocialLinks({ profiles }) {
  const activeProfiles = profiles.filter((profile) => profile.showInHero && profile.url);

  return (
    <div className="flex flex-wrap items-center gap-2" aria-label="Social profiles">
      {activeProfiles.map((profile) => (
        <a
          key={profile.id}
          href={profile.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${profile.label} profile`}
          title={profile.label}
          className="group inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-white px-3 py-1.5 text-xs font-semibold text-[#102D59] shadow-[0_2px_6px_rgba(16,45,89,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
        >
          <SocialIcon
            id={profile.id}
            className="h-3.5 w-3.5 text-[#4776E6] transition-colors group-hover:text-[#2563EB]"
          />
          <span>{profile.label}</span>
        </a>
      ))}
    </div>
  );
}
