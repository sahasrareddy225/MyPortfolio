import { Reveal } from './Reveal';

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  variant = 'light',
}) {
  const isCenter = align === 'center';
  const isDark = variant === 'dark';

  return (
    <Reveal className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold ${
          isDark
            ? 'border-[#93C5FD]/30 bg-white/10 text-[#DBEAFE] backdrop-blur-sm'
            : 'border-[#BFDBFE] bg-[#EFF6FF] text-[#2563EB]'
        } ${isCenter ? 'justify-center' : ''}`}
      >
        {index && (
          <span
            className={`font-mono text-[11px] font-semibold ${
              isDark ? 'text-[#93C5FD]' : 'text-[#102D59]'
            }`}
          >
            {index}
          </span>
        )}
        {index && (
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              isDark ? 'bg-[#93C5FD]' : 'bg-[#2563EB]'
            }`}
            aria-hidden="true"
          />
        )}
        <span className="uppercase tracking-[0.14em]">{eyebrow}</span>
      </div>

      <h2
        className={`font-display text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[42px] lg:leading-[1.12] ${
          isDark ? 'text-white' : 'text-[#102D59]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-3.5 text-base leading-relaxed sm:text-[17px] ${
            isDark ? 'text-[#DBEAFE]/85' : 'text-[#64748B]'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
