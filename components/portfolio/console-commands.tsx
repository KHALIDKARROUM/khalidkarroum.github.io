import { createContext, Fragment, useContext, type ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { education } from '@/data/education';
import { experience } from '@/data/experience';
import { languages, profile } from '@/data/profile';
import { projects } from '@/data/projects';
import { skillEvidence, skillGroups } from '@/data/skills';
import { changeTheme, isDarkMode } from '@/lib/theme';
import type { Project } from '@/types/portfolio';
import { availabilityRows } from './AvailabilityDetails';

/* ── Types ───────────────────────────────────────────────── */

type ConsoleEffect =
  | { type: 'navigate'; href: string }
  | { type: 'new-tab'; href: string }
  | { type: 'clear' }
  | { type: 'close' };

export type CommandResult = { output?: ReactNode; effect?: ConsoleEffect };

type Command = {
  name: string;
  argument?: string;
  summary: string;
  aliases: string[];
  run: (argument: string) => CommandResult;
};

/* ── Building blocks for the output ──────────────────────── */

export const ConsoleContext = createContext({
  run: (_command: string) => {},
  close: () => {},
});

/** A command the visitor can click instead of typing it. */
function Run({ children }: { children: string }) {
  const { run } = useContext(ConsoleContext);
  return (
    <button type="button" className="console-run" onClick={() => run(children)}>
      {children}
    </button>
  );
}

/** A link to a page of this site. Following it closes the console. */
function PageLink({ href, children }: { href: string; children: ReactNode }) {
  const { close } = useContext(ConsoleContext);
  return (
    <Link href={href} onClick={close}>
      {children}
    </Link>
  );
}

function OutsideLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={12} aria-hidden="true" />
    </a>
  );
}

function Rows({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="console-rows">
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProjectList({ items }: { items: Project[] }) {
  return (
    <ol className="console-projects">
      {items.map((project) => (
        <li key={project.slug}>
          <span>{projectNumber(project)}</span>
          <div>
            <PageLink href={`/projects/${project.slug}`}>
              {project.title}
            </PageLink>
            <p>{project.oneLine}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function SkillList({ items }: { items: string[] }) {
  return items.map((item, index) => {
    const evidence = skillEvidence[item];
    return (
      <Fragment key={item}>
        {index > 0 && ', '}
        {evidence ? (
          <PageLink
            href={`/projects/${evidence.project}${evidence.section ? `#${evidence.section}` : ''}`}
          >
            {item}
          </PageLink>
        ) : (
          item
        )}
      </Fragment>
    );
  });
}

/* ── Lookups ─────────────────────────────────────────────── */

function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[\s_-]+/g, ' ')
    .trim();
}

function projectNumber(project: Project) {
  return String(projects.indexOf(project) + 1).padStart(2, '0');
}

function findProject(query: string) {
  if (/^\d+$/.test(query)) return projects[Number(query) - 1];
  const wanted = normalize(query);
  if (!wanted) return undefined;
  const names = (project: Project) => [
    normalize(project.slug),
    normalize(project.title),
  ];
  return (
    projects.find((project) => names(project).includes(wanted)) ??
    projects.find((project) =>
      names(project).some((name) => name.startsWith(wanted)),
    )
  );
}

// One- and two-letter searches such as “R” only match whole words.
function mentions(text: string, wanted: string) {
  const normalized = normalize(text);
  return wanted.length > 2
    ? normalized.includes(wanted)
    : normalized.split(/[^a-z0-9]+/).includes(wanted);
}

function search(query: string): CommandResult | undefined {
  const wanted = normalize(query);
  if (!wanted) return undefined;

  const skills = skillGroups
    .flatMap((group) => group.items)
    .filter((item) => mentions(item, wanted));
  const linked = new Set(skills.map((item) => skillEvidence[item]?.project));
  const matches = projects.filter(
    (project) =>
      linked.has(project.slug) ||
      [
        project.title,
        project.eyebrow,
        project.oneLine,
        ...project.tags,
        ...project.tech,
      ].some((text) => mentions(text, wanted)),
  );
  if (!skills.length && !matches.length) return undefined;

  return {
    output: (
      <>
        {skills.length > 0 && (
          <p>
            In my toolkit: <SkillList items={skills} />.
          </p>
        )}
        {matches.length > 0 ? (
          <ProjectList items={matches} />
        ) : (
          <p className="console-note">
            It isn’t part of a documented project yet.
          </p>
        )}
      </>
    ),
  };
}

function noProject(query: string): CommandResult {
  return {
    output: (
      <p>
        No project called “{query}”. Run <Run>projects</Run> to see all{' '}
        {projects.length}.
      </p>
    ),
  };
}

/* ── Commands ────────────────────────────────────────────── */

const pages: Record<string, { title: string; href: string }> = {
  home: { title: 'the front page', href: '/' },
  about: { title: 'About', href: '/about' },
  work: { title: 'Work', href: '/projects' },
  projects: { title: 'Work', href: '/projects' },
  toolkit: { title: 'Toolkit', href: '/skills' },
  skills: { title: 'Toolkit', href: '/skills' },
  contact: { title: 'Contact', href: '/contact' },
};

export const commands: Command[] = [
  {
    name: 'help',
    summary: 'list the commands',
    aliases: ['?', 'man', 'aide'],
    run: () => ({
      output: (
        <>
          <dl className="console-rows console-help">
            {commands.map((command) => (
              <div key={command.name}>
                <dt>
                  {command.argument?.startsWith('<') ? (
                    command.name
                  ) : (
                    <Run>{command.name}</Run>
                  )}{' '}
                  {command.argument}
                </dt>
                <dd>{command.summary}</dd>
              </div>
            ))}
          </dl>
          <p className="console-note">
            Any other word searches my work: try <Run>python</Run> or{' '}
            <Run>finance</Run>. Tab completes, ↑ and ↓ bring back earlier
            commands.
          </p>
        </>
      ),
    }),
  },
  {
    name: 'whoami',
    summary: 'who I am',
    aliases: ['about', 'who', 'me', 'khalid', 'bio'],
    run: () => ({
      output: (
        <>
          <p className="console-title">{profile.name}</p>
          <p>
            {profile.role}, based in {profile.location}. {profile.positioning}
          </p>
          <p>
            <PageLink href="/about">More about me</PageLink>
          </p>
        </>
      ),
    }),
  },
  {
    name: 'projects',
    summary: 'list my projects',
    aliases: ['ls', 'work', 'project', 'projets', 'projet'],
    run: () => ({
      output: (
        <>
          <ProjectList items={projects} />
          <p className="console-note">
            <Run>show 1</Run> prints a summary here, <Run>open 1</Run> goes to
            the full case study.
          </p>
        </>
      ),
    }),
  },
  {
    name: 'show',
    argument: '<n>',
    summary: 'summarize project n here',
    aliases: ['cat', 'info'],
    run: (argument) => {
      if (!argument) {
        return {
          output: (
            <p>
              Which project? Add its number or name, like <Run>show 1</Run> or{' '}
              <Run>{`show ${projects[1].slug}`}</Run>.
            </p>
          ),
        };
      }
      const project = findProject(argument);
      if (!project) {
        return findCommand(argument)?.run('') ?? noProject(argument);
      }
      return {
        output: (
          <>
            <p className="console-title">{project.title}</p>
            <p>{project.summary}</p>
            <Rows
              rows={[
                { label: 'Stack', value: project.tech.join(', ') },
                { label: 'Result', value: project.outcome },
              ]}
            />
            <p className="console-links">
              <PageLink href={`/projects/${project.slug}`}>
                Full case study
              </PageLink>
              <OutsideLink href={project.repository}>Source</OutsideLink>
              {project.demo && (
                <OutsideLink href={project.demo}>
                  {project.demoLabel ?? 'Live dashboard'}
                </OutsideLink>
              )}
            </p>
          </>
        ),
      };
    },
  },
  {
    name: 'open',
    argument: '<n>',
    summary: 'go to case study n, or to a page such as “about”',
    aliases: ['cd', 'goto', 'ouvrir'],
    run: (argument) => {
      if (!argument) {
        return {
          output: (
            <p>
              Open what? Add a project number or a page, like <Run>open 1</Run>{' '}
              or <Run>open contact</Run>.
            </p>
          ),
        };
      }
      const project = findProject(argument);
      const key = normalize(argument);
      const page = project
        ? { title: project.title, href: `/projects/${project.slug}` }
        : Object.hasOwn(pages, key)
          ? pages[key]
          : undefined;
      if (!page) return findCommand(argument)?.run('') ?? noProject(argument);
      return {
        output: <p>Opening {page.title}.</p>,
        effect: { type: 'navigate', href: page.href },
      };
    },
  },
  {
    name: 'skills',
    summary: 'my toolkit, by area',
    aliases: ['stack', 'toolkit', 'skill', 'tools', 'competences'],
    run: () => ({
      output: (
        <>
          <Rows
            rows={skillGroups.map((group) => ({
              label: group.title,
              value: <SkillList items={group.items} />,
            }))}
          />
          <p className="console-note">
            Underlined items link to the project where I used them.
          </p>
        </>
      ),
    }),
  },
  {
    name: 'experience',
    summary: 'my internship',
    aliases: ['internship', 'experiences', 'stage'],
    run: () => ({
      output: experience.map((item) => (
        <Fragment key={item.id}>
          <p className="console-title">{item.role}</p>
          <p>
            {item.type}. {item.summary}
          </p>
          <p>
            <PageLink href={`/projects/${item.projectSlug}`}>
              {item.project} case study
            </PageLink>
          </p>
        </Fragment>
      )),
    }),
  },
  {
    name: 'education',
    summary: 'my studies',
    aliases: ['studies', 'school', 'formation', 'etudes'],
    run: () => ({
      output: (
        <Rows
          rows={education.map((item) => ({
            label: item.startYear ? `${item.startYear}–${item.endYear}` : '—',
            value: (
              <>
                {item.degree}, {item.field}
                {item.expected && ' (in progress)'}
                {item.institution && (
                  <span>
                    {item.institution}, {item.location}
                  </span>
                )}
              </>
            ),
          }))}
        />
      ),
    }),
  },
  {
    name: 'languages',
    summary: 'the languages I speak',
    aliases: ['language', 'langues'],
    run: () => ({
      output: (
        <Rows
          rows={languages.map((language) => ({
            label: language.name,
            value:
              language.level === 'Native'
                ? language.description
                : `${language.level}, ${language.description.toLowerCase()}`,
          }))}
        />
      ),
    }),
  },
  {
    name: 'availability',
    summary: 'when I can start, and for what',
    aliases: ['available', 'dispo', 'disponibilite', 'pfe', 'hire'],
    run: () => ({ output: <Rows rows={availabilityRows} /> }),
  },
  {
    name: 'cv',
    summary: 'open my CV in a new tab',
    aliases: ['resume'],
    run: () =>
      profile.resume.available
        ? {
            output: (
              <p>
                Opening my CV in a new tab. If nothing opened, use this link:{' '}
                <OutsideLink href={profile.resume.path}>CV (PDF)</OutsideLink>
              </p>
            ),
            effect: { type: 'new-tab', href: profile.resume.path },
          }
        : {
            output: (
              <p>
                My CV isn’t online right now. Run <Run>contact</Run> to ask me
                for it.
              </p>
            ),
          },
  },
  {
    name: 'contact',
    summary: 'how to reach me',
    aliases: ['email', 'mail', 'phone', 'linkedin', 'github', 'social'],
    run: () => ({
      output: (
        <Rows
          rows={[
            {
              label: 'Email',
              value: <a href={`mailto:${profile.email}`}>{profile.email}</a>,
            },
            {
              label: 'Phone',
              value: (
                <a href={`tel:${profile.phone.number}`}>
                  {profile.phone.display}
                </a>
              ),
            },
            {
              label: 'LinkedIn',
              value: (
                <OutsideLink href={profile.linkedIn}>
                  khalid-karroum
                </OutsideLink>
              ),
            },
            {
              label: 'GitHub',
              value: (
                <OutsideLink href={profile.github}>KHALIDKARROUM</OutsideLink>
              ),
            },
          ]}
        />
      ),
    }),
  },
  {
    name: 'theme',
    argument: '[light|dark]',
    summary: 'switch between paper and ink',
    aliases: ['mode'],
    run: (argument) => {
      const wanted = normalize(argument);
      if (wanted && wanted !== 'light' && wanted !== 'dark') {
        return {
          output: (
            <p>
              There are two themes: <Run>theme light</Run> and{' '}
              <Run>theme dark</Run>.
            </p>
          ),
        };
      }
      const dark = wanted ? wanted === 'dark' : !isDarkMode();
      changeTheme(dark);
      return { output: <p>Theme set to {dark ? 'dark' : 'light'}.</p> };
    },
  },
  {
    name: 'clear',
    summary: 'empty the console',
    aliases: ['cls', 'reset'],
    run: () => ({ effect: { type: 'clear' } }),
  },
  {
    name: 'exit',
    summary: 'close the console',
    aliases: ['quit', 'close', 'q', 'fermer', 'quitter'],
    run: () => ({ effect: { type: 'close' } }),
  },
];

function findCommand(name: string) {
  const wanted = normalize(name);
  return commands.find(
    (command) => command.name === wanted || command.aliases.includes(wanted),
  );
}

// Number of single-letter edits between two words.
function distance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, index) => index);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return row[b.length];
}

/** Runs one line of input. Commands come first, then a search, then a hint. */
export function runCommand(input: string): CommandResult {
  const [word, ...rest] = input.trim().split(/\s+/);
  const command = findCommand(word);
  if (command) return command.run(rest.join(' '));

  const found = search(input);
  if (found) return found;

  const typed = normalize(word);
  const close = commands.find(
    ({ name }) => typed.length > 2 && distance(typed, name) <= 2,
  );
  return {
    output: (
      <p>
        Nothing here for “{input}”.{' '}
        {close ? (
          <>
            Did you mean <Run>{close.name}</Run>?
          </>
        ) : (
          <>
            Run <Run>help</Run> to see what works.
          </>
        )}
      </p>
    ),
  };
}

/** Completes a command, or the project name after “show” and “open”. */
export function complete(input: string) {
  const typed = input.trimStart().toLowerCase();
  if (!typed) return undefined;
  const candidates = [
    ...commands.map((command) => command.name),
    ...projects.flatMap(({ slug }) => [`show ${slug}`, `open ${slug}`]),
  ];
  return candidates.find(
    (candidate) => candidate.startsWith(typed) && candidate !== typed,
  );
}
