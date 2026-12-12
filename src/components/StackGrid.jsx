import {
  SiReact,
  SiNextdotjs,
  SiAngular,
  SiVite,
  SiTailwindcss,
  SiJavascript,
  SiFlutter,
  SiDart,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiPython,
  SiPostgresql,
  SiGoogleplay,
  SiVercel,
  SiNetlify,
  SiGit,
} from 'react-icons/si'
import {
  FaMobileAlt,
  FaExchangeAlt,
  FaDatabase,
  FaShieldAlt,
  FaRobot,
  FaCogs,
  FaBolt,
  FaTools,
  FaLayerGroup,
  FaPlug,
  FaCode,
} from 'react-icons/fa'

const stackIcons = {
  React: { Icon: SiReact, color: '#61DAFB' },
  'Next.js': { Icon: SiNextdotjs, color: '#FFFFFF' },
  Angular: { Icon: SiAngular, color: '#E23237' },
  Vite: { Icon: SiVite, color: '#818CF8' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#38BDF8' },
  JavaScript: { Icon: SiJavascript, color: '#F7DF1E' },
  'Responsive UI': { Icon: FaMobileAlt, color: '#60A5FA' },
  Flutter: { Icon: SiFlutter, color: '#54C5F8' },
  Dart: { Icon: SiDart, color: '#29B6F6' },
  HTML: { Icon: SiHtml5, color: '#E34F26' },
  CSS: { Icon: SiCss, color: '#38BDF8' },
  'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
  Python: { Icon: SiPython, color: '#4B8BBE' },
  'REST APIs': { Icon: FaExchangeAlt, color: '#60A5FA' },
  'Database architecture': { Icon: FaDatabase, color: '#38BDF8' },
  PostgreSQL: { Icon: SiPostgresql, color: '#60A5FA' },
  'Auth flows': { Icon: FaShieldAlt, color: '#34D399' },
  'AI API integration': { Icon: FaRobot, color: '#A78BFA' },
  'Workflow automation': { Icon: FaCogs, color: '#60A5FA' },
  'Rapid prototyping': { Icon: FaBolt, color: '#FBBF24' },
  'Developer productivity tooling': { Icon: FaTools, color: '#38BDF8' },
  'Product architecture': { Icon: FaLayerGroup, color: '#60A5FA' },
  'Play Store deployment': { Icon: SiGoogleplay, color: '#34D399' },
  'Vercel / Netlify': {
    Icon: SiVercel,
    color: '#FFFFFF',
    SecondaryIcon: SiNetlify,
    secondaryColor: '#00C7B7',
  },
  'Git & collaboration': { Icon: SiGit, color: '#F05032' },
  'Mobile UI': { Icon: FaMobileAlt, color: '#60A5FA' },
  'API integration': { Icon: FaPlug, color: '#34D399' },
}

export default function StackGrid({ items = [], columns = 'auto', className = '' }) {
  const gridClass =
    columns === 'row'
      ? 'grid grid-cols-2 gap-3 sm:grid-cols-4 max-w-2xl'
      : items.length <= 4
        ? 'grid grid-cols-2 gap-2.5'
        : 'grid grid-cols-2 gap-2.5 sm:grid-cols-3'

  return (
    <ul className={`${gridClass} ${className}`.trim()}>
      {items.map((item) => {
        const meta = stackIcons[item] || { Icon: FaCode, color: '#60A5FA' }
        const { Icon, color, SecondaryIcon, secondaryColor } = meta

        return (
          <li
            key={item}
            className="group/tile flex flex-col items-center justify-center gap-2 rounded-xl border border-line/80 bg-navy/70 px-2.5 py-3 text-center transition duration-200 hover:-translate-y-0.5 hover:border-accent/50 hover:bg-panel-2"
          >
            <span className="flex h-10 w-10 items-center justify-center gap-1 rounded-lg bg-white/[0.04] transition duration-200 group-hover/tile:scale-105">
              <Icon
                className={SecondaryIcon ? 'h-4 w-4' : 'h-5 w-5'}
                style={{ color }}
                aria-hidden="true"
              />
              {SecondaryIcon ? (
                <SecondaryIcon
                  className="h-4 w-4"
                  style={{ color: secondaryColor }}
                  aria-hidden="true"
                />
              ) : null}
            </span>
            <span className="text-[11px] leading-tight font-medium text-slate transition-colors group-hover/tile:text-ink">
              {item}
            </span>
          </li>
        )
      })}
    </ul>
  )
}
