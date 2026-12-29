import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from 'react';
import {
  ArrowDownWideNarrow,
  Award,
  BadgeCheck,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Eye,
  Filter,
  Grid2X2,
  ImagePlus,
  MapPin,
  MoreHorizontal,
  Pencil,
  Plus,
  Search,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import {
  Badge,
  Link,
  PageShell,
  buttonVariants,
  useNavigate,
} from '@adorzia/ui';
import { DesignCreditsPage } from '../features/design-credits/DesignCreditsPage';

type Project = {
  id: string;
  title: string;
  category: string;
  description: string;
  role: string;
  image: string;
  year: string;
  status: 'Published' | 'Draft';
  visibility: 'Public' | 'Private';
  featured: boolean;
  tools: string[];
  collaborators: string[];
};

const initialProjects: Project[] = [
  {
    id: 'atelier-noir',
    title: 'Atelier Noir · After Hours',
    category: 'Eveningwear',
    description:
      'A study in sculptural tailoring and liquid satin, made for the hours after dark.',
    role: 'Creative direction · Garment design',
    image:
      'https://images.unsplash.com/photo-1539109534531-0d2c7b8c20d8?auto=format&fit=crop&w=1200&q=85',
    year: '2025',
    status: 'Published',
    visibility: 'Public',
    featured: true,
    tools: ['CLO 3D', 'Procreate', 'Adobe Illustrator'],
    collaborators: ['Mina Rahman'],
  },
  {
    id: 'soft-structure',
    title: 'Soft Structure',
    category: 'Ready-to-wear',
    description:
      'Exploring quiet volume, considered layering and the poetry of everyday uniforms.',
    role: 'Fashion designer',
    image:
      'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85',
    year: '2025',
    status: 'Published',
    visibility: 'Public',
    featured: true,
    tools: ['Procreate', 'Adobe Illustrator'],
    collaborators: ['Ari Khan', 'Mina Rahman'],
  },
  {
    id: 'earth-study',
    title: 'Earth Study No. 04',
    category: 'Textile design',
    description:
      'Hand-developed botanical prints and naturally dyed cottons inspired by the Indus delta.',
    role: 'Print and textile design',
    image:
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=85',
    year: '2024',
    status: 'Published',
    visibility: 'Public',
    featured: false,
    tools: ['Natural dyes', 'Screen print'],
    collaborators: [],
  },
  {
    id: 'form-study',
    title: 'Form Study: Draped Volume',
    category: 'Concept',
    description:
      'A fitting-room exploration of drape, movement and architectural proportion.',
    role: 'Research and design',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85',
    year: '2024',
    status: 'Draft',
    visibility: 'Private',
    featured: false,
    tools: ['Muslin', 'CLO 3D'],
    collaborators: [],
  },
];

const credits = [
  {
    id: 'dp-2025-0184',
    collection: 'The New Heirloom · Spring 2025',
    brand: 'Atelier Serein',
    role: 'Assistant Designer',
    detail:
      'Developed 8 womenswear looks, authored technical flats and supported final fitting.',
    people: ['Mina Rahman', 'Omar Siddiqui'],
    date: 'Mar 18, 2025',
  },
  {
    id: 'dp-2024-0902',
    collection: 'Quiet Forms · Resort 2024',
    brand: 'N° 19 Studio',
    role: 'Print & Textile Designer',
    detail:
      'Created the hand-drawn botanical print story used across 3 capsule styles.',
    people: ['Elena Costa'],
    date: 'Nov 02, 2024',
  },
  {
    id: 'dp-2024-0411',
    collection: 'Future Folk · AW 2024',
    brand: 'House of Aab',
    role: 'Design Researcher',
    detail:
      'Contributed silhouette research and material direction for the studio concept line.',
    people: ['Zara Malik', 'Hana Lee'],
    date: 'Aug 11, 2024',
  },
];

const achievements = [
  {
    icon: 'SB',
    title: 'StyleBox Curator',
    detail: 'Published 10 thoughtful style stories',
    date: 'May 2025',
    color: 'bg-amber-100 text-amber-800',
  },
  {
    icon: '◈',
    title: 'Styleathon · Finalist',
    detail: 'Future Heritage challenge · Top 12',
    date: 'Apr 2025',
    color: 'bg-violet-100 text-violet-800',
  },
  {
    icon: 'SP',
    title: 'Studio Spotlight',
    detail: 'Featured emerging designer',
    date: 'Feb 2025',
    color: 'bg-rose-100 text-rose-800',
  },
  {
    icon: '✓',
    title: 'Verified Professional',
    detail: 'Identity and career record reviewed',
    date: 'Jan 2025',
    color: 'bg-emerald-100 text-emerald-800',
  },
  {
    icon: '⌁',
    title: 'CLO 3D Certified',
    detail: 'CLO Virtual Fashion · Level 1',
    date: 'Oct 2024',
    color: 'bg-sky-100 text-sky-800',
  },
  {
    icon: 'DC',
    title: 'First Design Credit',
    detail: 'Verified contribution recorded',
    date: 'Aug 2024',
    color: 'bg-orange-100 text-orange-800',
  },
];

const tabs = [
  ['Overview', '/me'],
  ['Profile', '/me/profile'],
  ['Portfolio', '/me/portfolio'],
  ['Design Credits', '/me/design-credits'],
  ['Achievements', '/me/achievements'],
] as const;

function cx(...values: Array<string | false | undefined>) {
  return values.filter(Boolean).join(' ');
}
function Panel({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cx(
        'rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6',
        className,
      )}
    >
      {children}
    </section>
  );
}
function SectionHeading({
  title,
  hint,
  href,
}: {
  title: string;
  hint?: string;
  href?: string;
}) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold tracking-tight">{title}</h2>
        {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
      </div>
      {href && (
        <Link
          to={href}
          className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
        >
          See all
        </Link>
      )}
    </div>
  );
}
function Avatar({ small = false }: { small?: boolean }) {
  return (
    <img
      alt="Amara Rahman"
      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&h=240&q=85"
      className={cx(
        'shrink-0 rounded-full object-cover ring-4 ring-card',
        small ? 'size-9' : 'size-24 sm:size-28',
      )}
    />
  );
}
function ProjectCard({
  project,
  onOpen,
  onToggleFeatured,
}: {
  project: Project;
  onOpen: () => void;
  onToggleFeatured: () => void;
}) {
  return (
    <article className="group overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-0.5 hover:shadow-md">
      <button
        onClick={onOpen}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-muted text-left"
        aria-label={`View ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-[10px] font-semibold">
          {project.category}
        </span>
        {project.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-background/90 p-1.5 text-amber-600">
            <Star className="size-3.5 fill-current" />
          </span>
        )}
        {project.status === 'Draft' && (
          <span className="absolute bottom-3 left-3 rounded-full bg-foreground/80 px-2.5 py-1 text-[10px] font-semibold text-background">
            Draft
          </span>
        )}
      </button>
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <button onClick={onOpen} className="text-left">
            <h3 className="text-sm font-semibold hover:text-accent">
              {project.title}
            </h3>
            <p className="mt-1 text-xs text-muted-foreground">
              {project.role} · {project.year}
            </p>
          </button>
          <button
            type="button"
            onClick={onToggleFeatured}
            aria-label={
              project.featured ? 'Remove featured' : 'Feature project'
            }
            className={cx(
              'rounded-md p-1.5 hover:bg-muted',
              project.featured ? 'text-amber-600' : 'text-muted-foreground',
            )}
          >
            <Star
              className={cx('size-4', project.featured && 'fill-current')}
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export function MePage({ path }: { path: string }) {
  const navigate = useNavigate();
  const [projects, setProjects] = useState(initialProjects);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All categories');
  const [sort, setSort] = useState('Newest first');
  const [listView, setListView] = useState(false);
  const [modal, setModal] = useState<'edit' | 'project' | 'preview' | null>(
    null,
  );
  const [editing, setEditing] = useState<Project | null>(null);
  const [toast, setToast] = useState('');
  const [name, setName] = useState('Amara Rahman');
  const [designation, setDesignation] = useState('Fashion & Textile Designer');
  const [bio, setBio] = useState(
    'I build thoughtful wardrobes through material-led research, expressive silhouettes and a deep respect for the people who make our clothes.',
  );
  const [available, setAvailable] = useState(true);
  const activeTab =
    path === '/me'
      ? '/me'
      : (tabs.find(([, href]) => path === href)?.[1] ??
        (path.includes('design-credits')
          ? '/me/design-credits'
          : path.includes('achievements')
            ? '/me/achievements'
            : path.includes('portfolio')
              ? '/me/portfolio'
              : '/me/profile'));
  const isPortfolioRoute = path.includes('/portfolio');
  const projectId = path.split('/')[3];
  const selectedProject =
    projectId && projectId !== 'create'
      ? projects.find((project) => project.id === projectId)
      : undefined;
  useEffect(() => {
    if (path === '/me/profile/edit') setModal('edit');
    else if (path === '/me/portfolio/create') openProjectForm();
    else if (path.endsWith('/edit') && path.startsWith('/me/portfolio/'))
      openProjectForm(selectedProject);
    else setModal(null);
    // The route is the source of truth when opening a create or edit screen.
  }, [path]);
  const categories = [
    'All categories',
    ...new Set(projects.map((project) => project.category)),
  ];
  const filteredProjects = useMemo(() => {
    const result = projects.filter(
      (project) =>
        `${project.title} ${project.category} ${project.role}`
          .toLowerCase()
          .includes(query.toLowerCase()) &&
        (category === 'All categories' || project.category === category),
    );
    return sort === 'Oldest first' ? [...result].reverse() : result;
  }, [projects, query, category, sort]);
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  };

  function saveProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get('title') ?? '').trim();
    if (title.length < 3) return;
    const next: Project = {
      id: editing?.id ?? `project-${Date.now()}`,
      title,
      category: String(data.get('category')),
      description: String(data.get('description')),
      role: String(data.get('role')),
      image:
        editing?.image ??
        'https://images.unsplash.com/photo-1539109534531-0d2c7b8c20d8?auto=format&fit=crop&w=1200&q=85',
      year: '2025',
      status: data.get('status') === 'Draft' ? 'Draft' : 'Published',
      visibility: data.get('visibility') === 'Private' ? 'Private' : 'Public',
      featured: editing?.featured ?? false,
      tools: ['Adobe Illustrator'],
      collaborators: [],
    };
    setProjects((current) =>
      editing
        ? current.map((item) => (item.id === editing.id ? next : item))
        : [next, ...current],
    );
    setModal(null);
    setEditing(null);
    notify(editing ? 'Project updated' : 'Project created');
    navigate('/me/portfolio');
  }
  function openProjectForm(project?: Project) {
    setEditing(project ?? null);
    setModal('project');
  }

  const profileHeader = (
    <div className="relative isolate overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
      <div className="relative z-0 h-32 overflow-hidden bg-[#b9a99a] sm:h-44">
        <img
          className="size-full object-cover"
          src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
          alt="Editorial fashion cover"
        />
        <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-r from-black/45 via-black/10 to-transparent" />
        <div className="absolute bottom-3 right-3 z-10 flex gap-2">
          <button
            onClick={() => setModal('preview')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-background/90 px-3 py-2 text-xs font-semibold"
          >
            <Eye className="size-3.5" /> Preview
          </button>
          <button
            onClick={() => navigate('/me/profile/edit')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-background/90 px-3 py-2 text-xs font-semibold"
          >
            <Pencil className="size-3.5" /> Edit profile
          </button>
        </div>
      </div>
      <div className="relative z-10 bg-card px-4 pb-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 pt-4 sm:pt-5">
          <div className="flex min-w-0 items-end gap-3 sm:gap-4">
            <Avatar />
            <div className="min-w-0 pb-1">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                  {name}
                </h1>
                <BadgeCheck
                  className="size-5 text-sky-600"
                  aria-label="Verified designer"
                />
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {designation}
              </p>
              <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                <MapPin className="size-3.5" /> Lahore, Pakistan
              </p>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-2 pb-1">
            <Badge variant="muted">Atelier rank · 04</Badge>
            <Badge variant="success">
              <ShieldCheck className="mr-1 size-3" /> Verified
            </Badge>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-4">
          {[
            [
              'Portfolio',
              `${projects.filter((p) => p.status === 'Published').length}`,
            ],
            ['Design credits', '6'],
            ['Achievements', '08'],
            ['Followers', '2.4k'],
          ].map(([label, value]) => (
            <div key={label} className="text-xs">
              <span className="font-semibold text-foreground">{value}</span>
              <span className="ml-1.5 text-muted-foreground">{label}</span>
            </div>
          ))}
          <span className="ml-auto inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
            <span className="size-1.5 rounded-full bg-emerald-500" /> Open to
            opportunities
          </span>
        </div>
      </div>
      <nav
        className="flex overflow-x-auto border-t border-border px-3 sm:px-5"
        aria-label="Me sections"
      >
        {tabs.map(([label, href]) => (
          <Link
            key={href}
            to={href}
            className={cx(
              'relative whitespace-nowrap px-3 py-3 text-xs font-semibold transition sm:px-4',
              activeTab === href
                ? 'text-foreground after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:rounded-full after:bg-accent sm:after:inset-x-4'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {label}
          </Link>
        ))}
      </nav>
    </div>
  );

  const projectGrid = (items: Project[]) =>
    items.length ? (
      <div
        className={
          listView ? 'space-y-2' : 'grid gap-3 sm:grid-cols-2 xl:grid-cols-3'
        }
      >
        {items.map((project) =>
          listView ? (
            <div
              key={project.id}
              className="flex items-center gap-3 rounded-xl border border-border p-2.5"
            >
              <img
                src={project.image}
                alt=""
                className="size-16 rounded-lg object-cover"
              />
              <button
                onClick={() => navigate(`/me/portfolio/${project.id}`)}
                className="min-w-0 flex-1 text-left"
              >
                <span className="block truncate text-sm font-semibold">
                  {project.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {project.category} · {project.role}
                </span>
              </button>
              <Badge variant="muted">{project.status}</Badge>
              <button
                onClick={() => openProjectForm(project)}
                className="rounded-lg p-2 hover:bg-muted"
                aria-label={`Edit ${project.title}`}
              >
                <Pencil className="size-4" />
              </button>
              <button
                onClick={() => {
                  setProjects((list) =>
                    list.filter((item) => item.id !== project.id),
                  );
                  notify('Project deleted');
                }}
                className="rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-destructive"
                aria-label={`Delete ${project.title}`}
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ) : (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={() => navigate(`/me/portfolio/${project.id}`)}
              onToggleFeatured={() =>
                setProjects((list) =>
                  list.map((item) =>
                    item.id === project.id
                      ? { ...item, featured: !item.featured }
                      : item,
                  ),
                )
              }
            />
          ),
        )}
      </div>
    ) : (
      <div className="rounded-xl border border-dashed border-border py-12 text-center">
        <ImagePlus className="mx-auto size-7 text-muted-foreground" />
        <p className="mt-2 text-sm font-semibold">
          No projects match this view
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Try another search or create a new project.
        </p>
        <button
          onClick={() => openProjectForm()}
          className="mt-4 rounded-lg bg-foreground px-3 py-2 text-xs font-semibold text-background"
        >
          Create project
        </button>
      </div>
    );

  const aboutPanel = (
    <Panel>
      <SectionHeading title="About me" href="/me/profile" />
      <p className="text-sm leading-6 text-muted-foreground">{bio}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {[
          'Material-led design',
          'Womenswear',
          'Textile innovation',
          'Circular fashion',
        ].map((skill) => (
          <Badge variant="muted" key={skill}>
            {skill}
          </Badge>
        ))}
      </div>
      <div className="mt-5 grid gap-3 border-t border-border pt-4 sm:grid-cols-2">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Specialization
          </p>
          <p className="mt-1 text-xs font-medium">
            Ready-to-wear · Textiles · Concept
          </p>
        </div>
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Availability
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs font-medium">
            <span className="size-1.5 rounded-full bg-emerald-500" /> Open to
            select projects
          </p>
        </div>
      </div>
    </Panel>
  );
  const creditsPanel = (
    <Panel>
      <SectionHeading
        title="Recent design credits"
        hint="Verified contributions to published collections"
        href="/me/design-credits"
      />
      <div className="space-y-3">
        {credits.slice(0, 2).map((credit) => (
          <button
            key={credit.id}
            onClick={() => navigate(`/me/design-credits/${credit.id}`)}
            className="flex w-full items-start gap-3 rounded-xl p-2 text-left transition hover:bg-muted/60"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
              <BriefcaseBusiness className="size-4 text-muted-foreground" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                {credit.collection}
                <BadgeCheck className="size-3.5 text-sky-600" />
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">
                {credit.brand} · {credit.role}
              </span>
            </span>
          </button>
        ))}
      </div>
    </Panel>
  );
  const achievementPanel = (
    <Panel>
      <SectionHeading title="Featured achievements" href="/me/achievements" />
      <div className="grid grid-cols-2 gap-2">
        {achievements.slice(0, 4).map((item) => (
          <div key={item.title} className="rounded-xl border border-border p-3">
            <span
              className={cx(
                'flex size-8 items-center justify-center rounded-lg text-base font-bold',
                item.color,
              )}
            >
              {item.icon}
            </span>
            <h3 className="mt-2 text-xs font-semibold">{item.title}</h3>
            <p className="mt-1 text-[10px] leading-4 text-muted-foreground">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
    </Panel>
  );
  const completenessPanel = (
    <Panel>
      <SectionHeading
        title="Profile strength"
        hint="A complete profile helps your work get discovered."
      />
      <div className="flex items-center gap-4">
        <div className="relative flex size-16 items-center justify-center rounded-full border-[5px] border-emerald-500 text-sm font-bold">
          86%
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold">Looking great, Amara</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Add a work experience entry and one more portfolio story to reach
            100%.
          </p>
        </div>
      </div>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
        <div className="h-full w-[86%] rounded-full bg-emerald-500" />
      </div>
      <button
        onClick={() => navigate('/me/profile/edit')}
        className="mt-3 text-xs font-semibold text-accent hover:underline"
      >
        Complete your profile
      </button>
    </Panel>
  );

  function renderOverview() {
    return (
      <div className="space-y-5">
        <div className="grid gap-4 lg:grid-cols-[1.45fr_0.85fr]">
          {aboutPanel}
          <Panel>
            <SectionHeading title="Professional focus" />
            <div className="space-y-3">
              {[
                [
                  'Availability',
                  available
                    ? 'Open to select projects'
                    : 'Not currently available',
                ],
                ['Based in', 'Lahore, Pakistan'],
                ['Experience', '5 years'],
                ['Languages', 'English · Urdu'],
              ].map(([key, value]) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-2 border-b border-border/70 pb-2 last:border-0 last:pb-0"
                >
                  <span className="text-xs text-muted-foreground">{key}</span>
                  <span className="text-xs font-medium">{value}</span>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <a
                href="https://instagram.com"
                className="rounded-lg border border-border px-3 py-2 text-xs font-medium hover:bg-muted"
              >
                Instagram
              </a>
              <a
                href="https://behance.net"
                className="rounded-lg border border-border px-3 py-2 text-xs font-medium hover:bg-muted"
              >
                Behance
              </a>
            </div>
          </Panel>
        </div>
        <Panel>
          <SectionHeading
            title="Featured portfolio"
            hint="A selection of recent work"
            href="/me/portfolio"
          />
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {projects
              .filter((project) => project.featured)
              .map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={() => navigate(`/me/portfolio/${project.id}`)}
                  onToggleFeatured={() =>
                    setProjects((list) =>
                      list.map((item) =>
                        item.id === project.id
                          ? { ...item, featured: !item.featured }
                          : item,
                      ),
                    )
                  }
                />
              ))}
          </div>
        </Panel>
        <div className="grid gap-4 lg:grid-cols-2">
          {creditsPanel}
          {achievementPanel}
        </div>
        {completenessPanel}
      </div>
    );
  }

  function renderCredits() {
    const detail = path.split('/')[3];
    const credit = credits.find((item) => item.id === detail);
    if (detail && credit)
      return (
        <div className="mx-auto max-w-3xl">
          <button
            onClick={() => navigate('/me/design-credits')}
            className="mb-4 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            All design credits
          </button>
          <Panel>
            <div className="flex items-start justify-between gap-4">
              <div>
                <Badge variant="success">
                  <BadgeCheck className="mr-1 size-3" /> Verified contribution
                </Badge>
                <h2 className="mt-3 text-xl font-semibold">
                  {credit.collection}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {credit.brand}
                </p>
              </div>
              <span className="rounded-xl bg-muted p-3">
                <ShieldCheck className="size-5 text-sky-600" />
              </span>
            </div>
            <div className="mt-6 grid gap-4 border-y border-border py-5 sm:grid-cols-2">
              {[
                ['Creative role', credit.role],
                ['Publication date', credit.date],
                ['Digital Design Passport', credit.id],
                ['Verification', 'Brand confirmed'],
              ].map(([key, value]) => (
                <div key={key}>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {key}
                  </p>
                  <p className="mt-1 text-sm font-medium">{value}</p>
                </div>
              ))}
            </div>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Contribution details
            </h3>
            <p className="mt-2 text-sm leading-6">{credit.detail}</p>
            <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Collaborating designers
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {credit.people.map((person) => (
                <Badge key={person} variant="muted">
                  {person}
                </Badge>
              ))}
            </div>
            <p className="mt-6 rounded-lg bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">
              This career record was verified by the associated brand. Verified
              design credits are read-only and cannot be edited by designers.
            </p>
          </Panel>
        </div>
      );
    return (
      <Panel>
        <SectionHeading
          title="Verified design credits"
          hint="A trusted record of your creative contributions, confirmed by associated brands."
        />
        <div className="space-y-3">
          {credits.map((credit) => (
            <button
              key={credit.id}
              onClick={() => navigate(`/me/design-credits/${credit.id}`)}
              className="grid w-full gap-3 rounded-xl border border-border p-4 text-left transition hover:border-accent/40 hover:bg-muted/30 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <div className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted">
                  <BriefcaseBusiness className="size-4" />
                </span>
                <span>
                  <span className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                    {credit.collection}
                    <BadgeCheck className="size-4 text-sky-600" />
                  </span>
                  <span className="mt-1 block text-xs text-muted-foreground">
                    {credit.brand} · {credit.role}
                  </span>
                  <span className="mt-2 block text-xs leading-5 text-muted-foreground">
                    {credit.detail}
                  </span>
                </span>
              </div>
              <span className="flex items-center justify-between gap-3 sm:justify-end">
                <Badge variant="success">Verified</Badge>
                <span className="text-xs text-muted-foreground">
                  {credit.date}
                </span>
              </span>
            </button>
          ))}
        </div>
      </Panel>
    );
  }

  function renderPortfolio() {
    if (path.endsWith('/create') || path.endsWith('/edit')) return null;
    if (selectedProject)
      return (
        <div className="mx-auto max-w-5xl">
          <button
            onClick={() => navigate('/me/portfolio')}
            className="mb-4 inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground hover:text-foreground"
          >
            Portfolio
          </button>
          <Panel>
            <div className="grid gap-6 md:grid-cols-[1.15fr_0.85fr]">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="aspect-[4/3] w-full rounded-xl object-cover"
              />
              <div>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="muted">{selectedProject.category}</Badge>
                  <Badge
                    variant={
                      selectedProject.status === 'Published'
                        ? 'success'
                        : 'muted'
                    }
                  >
                    {selectedProject.status}
                  </Badge>
                  <Badge variant="muted">{selectedProject.visibility}</Badge>
                </div>
                <h2 className="mt-4 text-2xl font-semibold">
                  {selectedProject.title}
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  {selectedProject.role} · {selectedProject.year}
                </p>
                <p className="mt-5 text-sm leading-6 text-muted-foreground">
                  {selectedProject.description}
                </p>
                <div className="mt-5">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Tools & materials
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selectedProject.tools.map((tool) => (
                      <Badge key={tool} variant="muted">
                        {tool}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex gap-2">
                  <button
                    onClick={() => openProjectForm(selectedProject)}
                    className={buttonVariants({
                      variant: 'primary',
                      size: 'sm',
                    })}
                  >
                    <Pencil className="mr-1.5 size-3.5" /> Edit project
                  </button>
                  <button
                    onClick={() => {
                      setProjects((list) =>
                        list.filter((item) => item.id !== selectedProject.id),
                      );
                      navigate('/me/portfolio');
                      notify('Project deleted');
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted"
                  >
                    <Trash2 className="size-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-6 grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
              {[
                ['Creative process', 'Research · Sketch · Fitting'],
                [
                  'Collaborators',
                  selectedProject.collaborators.join(', ') ||
                    'Independent project',
                ],
                ['Media', 'Images · Process notes'],
              ].map(([key, value]) => (
                <div key={key}>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {key}
                  </p>
                  <p className="mt-1 text-xs font-medium">{value}</p>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      );
    return (
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-semibold">Portfolio projects</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              Manage the work that tells your creative story.
            </p>
          </div>
          <button
            onClick={() => navigate('/me/portfolio/create')}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <Plus className="mr-1.5 size-4" /> Add project
          </button>
        </div>
        <Panel className="!p-3 sm:!p-4">
          <div className="flex flex-wrap items-center gap-2">
            <label className="relative min-w-[180px] flex-1">
              <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects"
                className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-xs outline-none focus:border-accent"
              />
            </label>
            <label className="relative">
              <Filter className="pointer-events-none absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
              <select
                aria-label="Filter by category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-9 appearance-none rounded-lg border border-border bg-background pl-8 pr-7 text-xs"
              >
                {categories.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-3 size-3 text-muted-foreground" />
            </label>
            <label className="relative">
              <ArrowDownWideNarrow className="pointer-events-none absolute left-2.5 top-2.5 size-3.5 text-muted-foreground" />
              <select
                aria-label="Sort projects"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-9 appearance-none rounded-lg border border-border bg-background pl-8 pr-7 text-xs"
              >
                <option>Newest first</option>
                <option>Oldest first</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2 top-3 size-3 text-muted-foreground" />
            </label>
            <div className="ml-auto flex rounded-lg border border-border p-0.5">
              <button
                aria-label="Grid view"
                onClick={() => setListView(false)}
                className={cx('rounded-md p-1.5', !listView && 'bg-muted')}
              >
                <Grid2X2 className="size-4" />
              </button>
              <button
                aria-label="List view"
                onClick={() => setListView(true)}
                className={cx('rounded-md p-1.5', listView && 'bg-muted')}
              >
                <MoreHorizontal className="size-4" />
              </button>
            </div>
          </div>
        </Panel>
        {projectGrid(filteredProjects)}
      </div>
    );
  }

  const renderProfile = () => (
    <div className="grid gap-4 lg:grid-cols-[1fr_0.78fr]">
      <div className="space-y-4">
        <Panel>
          <SectionHeading title="Personal information" />
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ['Full name', name],
              ['Professional designation', designation],
              ['Location', 'Lahore, Pakistan'],
              ['Pronouns', 'She / her'],
            ].map(([label, value]) => (
              <label key={label} className="text-xs font-medium">
                {label}
                <input
                  readOnly
                  value={value}
                  className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                />
              </label>
            ))}
          </div>
          <button
            onClick={() => setModal('edit')}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted"
          >
            <Pencil className="size-3.5" /> Edit personal information
          </button>
        </Panel>
        <Panel>
          <SectionHeading title="Professional biography" />
          <p className="text-sm leading-6 text-muted-foreground">{bio}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {[
              'Material-led design',
              'Womenswear',
              'Textile innovation',
              'Circular fashion',
            ].map((skill) => (
              <Badge key={skill} variant="muted">
                {skill}
              </Badge>
            ))}
          </div>
          <button
            onClick={() => setModal('edit')}
            className="mt-4 text-xs font-semibold text-accent"
          >
            Edit biography
          </button>
        </Panel>
        <Panel>
          <SectionHeading title="Education & experience" />
          <div className="space-y-4">
            <div className="flex gap-3">
              <span className="mt-0.5 flex size-8 items-center justify-center rounded-lg bg-muted">
                <Award className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">B.Des. Fashion Design</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Pakistan Institute of Fashion & Design · 2016–2020
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <span className="mt-0.5 flex size-8 items-center justify-center rounded-lg bg-muted">
                <BriefcaseBusiness className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">
                  Designer · Atelier Serein
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Lahore · 2022–Present
                </p>
              </div>
            </div>
          </div>
        </Panel>
      </div>
      <div className="space-y-4">
        <Panel>
          <SectionHeading title="Skills & specializations" />
          <div className="space-y-3">
            {[
              ['Fashion design', 'Advanced'],
              ['Textile development', 'Advanced'],
              ['CLO 3D', 'Intermediate'],
              ['Technical drawing', 'Advanced'],
            ].map(([key, level]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-xs font-medium">{key}</span>
                <Badge variant="muted">{level}</Badge>
              </div>
            ))}
          </div>
          <button
            onClick={() => setModal('edit')}
            className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent"
          >
            <Plus className="size-3" /> Add skills
          </button>
        </Panel>
        <Panel>
          <SectionHeading title="Availability" />
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium">Open to opportunities</p>
              <p className="mt-1 text-xs text-muted-foreground">
                Let brands know when you’re available.
              </p>
            </div>
            <button
              role="switch"
              aria-checked={available}
              onClick={() => setAvailable(!available)}
              className={cx(
                'relative h-6 w-11 rounded-full transition',
                available ? 'bg-emerald-600' : 'bg-muted',
              )}
            >
              <span
                className={cx(
                  'absolute top-1 size-4 rounded-full bg-white transition',
                  available ? 'left-6' : 'left-1',
                )}
              />
            </button>
          </div>
        </Panel>
        <Panel>
          <SectionHeading title="Social links" />
          <div className="space-y-2">
            {[
              ['Instagram', '@amara.rahman'],
              ['Behance', 'behance.net/amararahman'],
              ['LinkedIn', 'linkedin.com/in/amara-rahman'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex justify-between rounded-lg bg-muted/50 px-3 py-2"
              >
                <span className="text-xs text-muted-foreground">{label}</span>
                <span className="text-xs font-medium">{value}</span>
              </div>
            ))}
          </div>
        </Panel>
        <Panel>
          <SectionHeading title="Profile visibility" />
          <div className="flex items-start gap-3">
            <Eye className="mt-0.5 size-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">Public designer profile</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Your profile and published portfolio are discoverable by brands.
              </p>
            </div>
          </div>
          <button
            onClick={() => notify('Visibility settings saved')}
            className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent"
          >
            Manage visibility
          </button>
        </Panel>
      </div>
    </div>
  );

  const renderAchievements = () => (
    <div className="space-y-4">
      <Panel>
        <SectionHeading
          title="Achievements & recognition"
          hint="Milestones that mark your growth and contribution to the fashion community."
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {achievements.map((item) => (
            <article
              key={item.title}
              className="rounded-xl border border-border p-4"
            >
              <div className="flex items-start justify-between">
                <span
                  className={cx(
                    'flex size-11 items-center justify-center rounded-xl text-lg font-bold',
                    item.color,
                  )}
                >
                  {item.icon}
                </span>
                <Badge variant="muted">{item.date}</Badge>
              </div>
              <h3 className="mt-3 text-sm font-semibold">{item.title}</h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {item.detail}
              </p>
            </article>
          ))}
        </div>
      </Panel>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          ['StyleBoxes', '10 stories published', 'SB'],
          ['Styleathon', '1 finalist recognition', '◈'],
          ['Spotlight', 'Featured in February', 'SP'],
        ].map(([title, detail, icon]) => (
          <Panel key={title}>
            <span className="text-xl text-accent">{icon}</span>
            <h3 className="mt-3 text-sm font-semibold">{title}</h3>
            <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
          </Panel>
        ))}
      </div>
    </div>
  );

  const title =
    activeTab === '/me'
      ? 'Your creative identity'
      : (tabs.find(([, href]) => href === activeTab)?.[0] ?? 'Me');
  let content: ReactNode;
  if (isPortfolioRoute) content = renderPortfolio();
  else if (activeTab === '/me/design-credits') content = renderCredits();
  else if (activeTab === '/me/achievements') content = renderAchievements();
  else if (activeTab === '/me/profile') content = renderProfile();
  else content = renderOverview();
  if (path.startsWith('/me/design-credits')) {
    return (
      <div className="space-y-5">
        {profileHeader}
        <DesignCreditsPage path={path} />
      </div>
    );
  }
  return (
    <PageShell
      title={activeTab === '/me' ? title : undefined}
      description={
        activeTab === '/me'
          ? 'A living record of your point of view, your work, and the impact you’ve made.'
          : undefined
      }
      layout="wide"
      actions={
        activeTab === '/me' ? (
          <button
            onClick={() => navigate('/me/profile/edit')}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <Pencil className="mr-1.5 size-3.5" /> Edit profile
          </button>
        ) : undefined
      }
    >
      <div className="space-y-5">
        {profileHeader}
        {content}
      </div>
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl bg-foreground px-4 py-3 text-sm font-medium text-background shadow-lg"
        >
          <Check className="size-4 text-emerald-400" />
          {toast}
        </div>
      )}
      {modal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/45 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setModal(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-2xl sm:p-6"
          >
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  {modal === 'project'
                    ? editing
                      ? 'Edit project'
                      : 'Create portfolio project'
                    : modal === 'preview'
                      ? 'Public profile preview'
                      : 'Edit profile'}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {modal === 'project'
                    ? 'Tell the story behind your work.'
                    : 'Keep your professional identity up to date.'}
                </p>
              </div>
              <button
                onClick={() => setModal(null)}
                className="rounded-lg p-2 hover:bg-muted"
                aria-label="Close dialog"
              >
                <X className="size-4" />
              </button>
            </div>
            {modal === 'project' ? (
              <form onSubmit={saveProject} className="space-y-3">
                <label className="block text-xs font-medium">
                  Project title
                  <input
                    name="title"
                    required
                    minLength={3}
                    defaultValue={editing?.title ?? ''}
                    placeholder="e.g. A study in form"
                    className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  />
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-medium">
                    Category
                    <select
                      name="category"
                      defaultValue={editing?.category ?? 'Ready-to-wear'}
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    >
                      <option>Ready-to-wear</option>
                      <option>Eveningwear</option>
                      <option>Textile design</option>
                      <option>Concept</option>
                      <option>Accessories</option>
                    </select>
                  </label>
                  <label className="block text-xs font-medium">
                    Creative role
                    <input
                      name="role"
                      required
                      defaultValue={editing?.role ?? 'Fashion designer'}
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                </div>
                <label className="block text-xs font-medium">
                  Description
                  <textarea
                    name="description"
                    rows={3}
                    defaultValue={editing?.description ?? ''}
                    placeholder="What inspired this work?"
                    className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm"
                  />
                </label>
                <div className="rounded-xl border border-dashed border-border p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <ImagePlus className="size-4" /> Project media
                  </div>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Images, sketches, moodboards, video and PDF attachments
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      notify('Media picker is ready for uploaded assets')
                    }
                    className="mt-3 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted"
                  >
                    <Plus className="mr-1 inline size-3" /> Add media
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block text-xs font-medium">
                    Status
                    <select
                      name="status"
                      defaultValue={editing?.status ?? 'Published'}
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    >
                      <option>Published</option>
                      <option>Draft</option>
                    </select>
                  </label>
                  <label className="block text-xs font-medium">
                    Visibility
                    <select
                      name="visibility"
                      defaultValue={editing?.visibility ?? 'Public'}
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    >
                      <option>Public</option>
                      <option>Private</option>
                    </select>
                  </label>
                </div>
                <div className="flex justify-end gap-2 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    className="rounded-lg border border-border px-3 py-2 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    className={buttonVariants({
                      variant: 'primary',
                      size: 'sm',
                    })}
                  >
                    {editing ? 'Save changes' : 'Create project'}
                  </button>
                </div>
              </form>
            ) : modal === 'preview' ? (
              <div>
                <div className="mb-4 h-28 overflow-hidden rounded-xl">
                  <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=85"
                    alt=""
                    className="size-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Avatar small />
                  <div>
                    <h3 className="text-sm font-semibold">
                      {name}{' '}
                      <BadgeCheck className="inline size-4 text-sky-600" />
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {designation} · Lahore, Pakistan
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">
                  {bio}
                </p>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {projects
                    .filter(
                      (p) =>
                        p.status === 'Published' && p.visibility === 'Public',
                    )
                    .slice(0, 3)
                    .map((p) => (
                      <img
                        key={p.id}
                        src={p.image}
                        alt={p.title}
                        className="aspect-square rounded-lg object-cover"
                      />
                    ))}
                </div>
              </div>
            ) : (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setModal(null);
                  notify('Profile details saved');
                }}
                className="space-y-3"
              >
                <label className="block text-xs font-medium">
                  Full name
                  <input
                    required
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Professional designation
                  <input
                    required
                    value={designation}
                    onChange={(event) => setDesignation(event.target.value)}
                    className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Professional biography
                  <textarea
                    required
                    minLength={30}
                    rows={4}
                    value={bio}
                    onChange={(event) => setBio(event.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm"
                  />
                  <span className="mt-1 block text-right text-[10px] text-muted-foreground">
                    {bio.length} characters
                  </span>
                </label>
                <div className="flex justify-end gap-2 border-t border-border pt-4">
                  <button
                    type="button"
                    onClick={() => setModal(null)}
                    className="rounded-lg border border-border px-3 py-2 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    className={buttonVariants({
                      variant: 'primary',
                      size: 'sm',
                    })}
                  >
                    Save profile
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </PageShell>
  );
}
