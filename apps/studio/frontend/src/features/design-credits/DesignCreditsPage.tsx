import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react';
import {
  BadgeCheck,
  BookOpen,
  Check,
  ChevronRight,
  CircleAlert,
  Download,
  FileText,
  Filter,
  Grid2X2,
  List,
  MoreHorizontal,
  Plus,
  Search,
  Share2,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  Badge,
  Link,
  PageShell,
  buttonVariants,
  useNavigate,
} from '@adorzia/ui';
import { getBrandImagery } from '../../data/studioImagery';
import {
  createCredit,
  disputeCredit,
  submitCredit,
  withdrawCredit,
} from '../../services/live/studioApi';
import { creditDtoToDesignCredit } from '../../services/live/studioMappers';
import { hasLiveSession } from '../../services/live/session';
import { useLiveCreditsRepository } from '../../services/repositories/creditsRepository';
import {
  CREATIVE_ROLES,
  INITIAL_CREDITS,
  type DesignCredit,
} from './data/mockCredits';

type RequestStatus =
  | 'Draft'
  | 'Submitted'
  | 'Awaiting Brand Confirmation'
  | 'Under Review'
  | 'Additional Information Required'
  | 'Approved'
  | 'Rejected'
  | 'Withdrawn';
interface CreditRequest {
  id: string;
  /** Server UUID assigned after a live credit request is created. */
  serverId?: string;
  title: string;
  brand: string;
  status: RequestStatus;
  role: string[];
  category: string;
  season: string;
  year: string;
  releaseDate: string;
  description: string;
  responsibilities: string;
  start: string;
  end: string;
  url: string;
  passport: string;
  collaborators: string;
  evidence: string[];
  updatedAt: string;
}
const initialRequests: CreditRequest[] = [
  {
    id: 'REQ-2025-0271',
    title: 'The Modern Muse',
    brand: 'Atelier Noor',
    status: 'Awaiting Brand Confirmation',
    role: ['Contributing Designer'],
    category: 'Ready-to-wear',
    season: 'Autumn/Winter',
    year: '2025',
    releaseDate: '2025-08-14',
    description:
      'Developed three layered looks and supported the design team with fabric pairings and styling iterations for campaign samples.',
    responsibilities:
      'Look development; fabric pairing; campaign sample review',
    start: '2025-04-01',
    end: '2025-06-15',
    url: 'https://ateliernoor.example/modern-muse',
    passport: 'DDP-AN-25-0271',
    collaborators: 'Hana Lee, Zara Malik',
    evidence: ['Modern Muse design notes.pdf', 'Look development.jpg'],
    updatedAt: '2025-07-08',
  },
];
const statusTone: Record<string, string> = {
  Verified: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700',
  Approved: 'border-emerald-500/20 bg-emerald-500/10 text-emerald-700',
  'Awaiting Brand Confirmation':
    'border-amber-500/20 bg-amber-500/10 text-amber-800',
  Submitted: 'border-sky-500/20 bg-sky-500/10 text-sky-700',
  'Under Review': 'border-violet-500/20 bg-violet-500/10 text-violet-700',
  'Additional Information Required':
    'border-orange-500/20 bg-orange-500/10 text-orange-700',
  Disputed: 'border-rose-500/20 bg-rose-500/10 text-rose-700',
  Rejected: 'border-rose-500/20 bg-rose-500/10 text-rose-700',
  Withdrawn: 'border-border bg-muted text-muted-foreground',
  Draft: 'border-border bg-muted text-muted-foreground',
};
const statusText: Record<string, string> = {
  Verified:
    'Brand confirmed and Adorzia review complete. This record is read-only.',
  'Awaiting Brand Confirmation':
    'The brand has been invited to confirm your role and contribution.',
  'Under Review':
    'Adorzia is reviewing the submitted attribution and supporting evidence.',
  Disputed: 'An attribution concern is open and being tracked.',
  Submitted: 'Your request was received and is queued for brand confirmation.',
  Draft: 'This request is saved privately and has not been submitted.',
  'Additional Information Required':
    'The reviewer needs more detail or evidence before continuing.',
  Approved:
    'Review passed. A Design Credit will be issued in this simulated workflow.',
  Rejected:
    'This request was not approved. Review the feedback and submit a new request if appropriate.',
  Withdrawn: 'You withdrew this request before verification was completed.',
};
const reasons = [
  'Incorrect creative role',
  'Missing creative contribution',
  'Incorrect designer attribution',
  'Incorrect brand or collection information',
  'Unauthorized use of designer identity',
  'Other attribution concerns',
];
const cls = (...values: Array<string | false | undefined>) =>
  values.filter(Boolean).join(' ');
const card = 'rounded-2xl border border-border bg-card shadow-sm';
function Status({ value }: { value: string }) {
  return (
    <span
      className={cls(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10px] font-semibold',
        statusTone[value] ?? statusTone.Submitted,
      )}
    >
      {value === 'Verified' && <BadgeCheck className="size-3" />}
      {value}
    </span>
  );
}
function Section({
  title,
  note,
  children,
  className = '',
}: {
  title: string;
  note?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cls(card, 'p-5 sm:p-6', className)}>
      <div className="mb-4">
        <h2 className="text-sm font-semibold">{title}</h2>
        {note && (
          <p className="mt-1 text-xs leading-5 text-muted-foreground">{note}</p>
        )}
      </div>
      {children}
    </section>
  );
}
function Timeline({ status }: { status: string }) {
  const stages = [
    'Request submitted',
    'Brand confirmation',
    'Adorzia review',
    'Credit issued',
  ];
  const active =
    status === 'Verified' || status === 'Approved'
      ? 4
      : status === 'Under Review'
        ? 3
        : status === 'Awaiting Brand Confirmation' || status === 'Submitted'
          ? 2
          : 1;
  return (
    <ol className="grid gap-3 sm:grid-cols-4">
      {stages.map((stage, index) => (
        <li key={stage} className="flex items-start gap-2 text-xs">
          <span
            className={cls(
              'mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full',
              index < active
                ? 'bg-emerald-600 text-white'
                : 'bg-muted text-muted-foreground',
            )}
          >
            {index < active ? <Check className="size-3" /> : index + 1}
          </span>
          <span
            className={index < active ? 'font-medium' : 'text-muted-foreground'}
          >
            {stage}
          </span>
        </li>
      ))}
    </ol>
  );
}
function Stat({
  label,
  value,
  sub,
  icon,
}: {
  label: string;
  value: number | string;
  sub: string;
  icon: ReactNode;
}) {
  return (
    <div className={cls(card, 'p-4')}>
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{label}</span>
        <span className="text-muted-foreground">{icon}</span>
      </div>
      <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 text-[10px] text-muted-foreground">{sub}</p>
    </div>
  );
}

export function DesignCreditsPage({ path }: { path: string }) {
  const navigate = useNavigate();
  const [credits, setCredits] = useState(INITIAL_CREDITS);
  const [requests, setRequests] = useState(initialRequests);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All Credits');
  const [roleFilter, setRoleFilter] = useState('All roles');
  const [categoryFilter, setCategoryFilter] = useState('All categories');
  const [seasonFilter, setSeasonFilter] = useState('All seasons');
  const [yearFilter, setYearFilter] = useState('All years');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [sort, setSort] = useState('Newest first');
  const [listView, setListView] = useState(false);
  const [dialog, setDialog] = useState<'share' | 'dispute' | 'passport' | null>(
    null,
  );
  const [focusCredit, setFocusCredit] = useState<DesignCredit | null>(null);
  const [toast, setToast] = useState('');
  const liveCredits = useLiveCreditsRepository();

  useEffect(() => {
    if (liveCredits.data) setCredits(liveCredits.data);
  }, [liveCredits.data]);

  const route = path.replace(/\/$/, '');
  const isRequests = route.includes('/requests');
  const isForm = route.endsWith('/request');
  const requestId = isRequests ? route.split('/')[4] : undefined;
  const creditId = !isRequests && !isForm ? route.split('/')[3] : undefined;
  const detail = creditId
    ? credits.find((item) => item.id === creditId)
    : undefined;
  const currentRequest = requestId
    ? requests.find((item) => item.id === requestId)
    : undefined;
  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2800);
  };
  const visible = useMemo(() => {
    let result = credits.filter((item) =>
      `${item.title} ${item.brand} ${item.category} ${item.role.join(' ')}`
        .toLowerCase()
        .includes(query.toLowerCase()),
    );
    if (tab === 'Verified')
      result = result.filter((item) => item.status === 'Verified');
    else if (tab === 'Pending')
      result = result.filter((item) =>
        ['Awaiting Brand Confirmation', 'Under Review'].includes(item.status),
      );
    else if (tab === 'Disputed')
      result = result.filter((item) => item.status === 'Disputed');
    if (roleFilter !== 'All roles')
      result = result.filter((item) => item.role.includes(roleFilter));
    if (categoryFilter !== 'All categories')
      result = result.filter((item) => item.category === categoryFilter);
    if (seasonFilter !== 'All seasons')
      result = result.filter((item) => item.season === seasonFilter);
    if (yearFilter !== 'All years')
      result = result.filter((item) => item.year === yearFilter);
    if (dateFrom)
      result = result.filter((item) => item.releaseDate >= dateFrom);
    if (dateTo) result = result.filter((item) => item.releaseDate <= dateTo);
    return sort === 'Oldest first' ? [...result].reverse() : result;
  }, [
    credits,
    query,
    tab,
    roleFilter,
    categoryFilter,
    seasonFilter,
    yearFilter,
    dateFrom,
    dateTo,
    sort,
  ]);
  const openShare = (item: DesignCredit) => {
    setFocusCredit(item);
    setDialog('share');
  };
  const beginDispute = (item: DesignCredit) => {
    setFocusCredit(item);
    setDialog('dispute');
  };
  const statusCounts = {
    total: credits.length,
    verified: credits.filter((c) => c.status === 'Verified').length,
    brands: new Set(credits.map((c) => c.brand)).size,
    pending: credits.filter((c) =>
      ['Awaiting Brand Confirmation', 'Under Review'].includes(c.status),
    ).length,
  };
  function submitRequest(event: FormEvent<HTMLFormElement>, saveDraft = false) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const roles = data.getAll('role').map(String);
    if (!saveDraft && roles.length === 0) {
      notify('Select at least one creative role');
      return;
    }
    const item: CreditRequest = {
      id: `REQ-${new Date().getFullYear()}-${String(Date.now()).slice(-4)}`,
      title: String(data.get('title') ?? '') || 'Untitled credit request',
      brand: String(data.get('brand') ?? '') || 'Brand not specified',
      status: saveDraft ? 'Draft' : 'Submitted',
      role: roles,
      category: String(data.get('category') ?? ''),
      season: String(data.get('season') ?? ''),
      year: String(data.get('year') ?? ''),
      releaseDate: String(data.get('releaseDate') ?? ''),
      description: String(data.get('description') ?? ''),
      responsibilities: String(data.get('responsibilities') ?? ''),
      start: String(data.get('start') ?? ''),
      end: String(data.get('end') ?? ''),
      url: String(data.get('url') ?? ''),
      passport: String(data.get('passport') ?? ''),
      collaborators: String(data.get('collaborators') ?? ''),
      evidence: String(data.get('evidence') ?? '')
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean),
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    setRequests((items) => [item, ...items]);
    notify(saveDraft ? 'Draft saved' : 'Credit request submitted');
    navigate(`/profile/credits/requests/${item.id}`);
    if (!hasLiveSession()) return;
    const year = Number.parseInt(item.year, 10);
    void createCredit({
      brandName: item.brand,
      title: item.title,
      category: item.category || 'Fashion',
      roles: item.role.length > 0 ? item.role : ['Contributor'],
      contribution: item.description || null,
      responsibilities: item.responsibilities
        ? item.responsibilities
            .split(/[;\n]/)
            .map((entry) => entry.trim())
            .filter(Boolean)
        : null,
      collaborators: item.collaborators
        ? item.collaborators
            .split(',')
            .map((name) => ({ name: name.trim() }))
            .filter((collaborator) => collaborator.name.length > 0)
        : null,
      season: item.season || null,
      year:
        Number.isFinite(year) && year >= 1900 && year <= 2200 ? year : null,
      releaseDate: item.releaseDate
        ? new Date(item.releaseDate).toISOString()
        : null,
      issuingOrganization: item.brand || null,
    })
      .then((created) =>
        saveDraft ? created : submitCredit(created.id),
      )
      .then((dto) => {
        setRequests((list) =>
          list.map((request) =>
            request.id === item.id
              ? { ...request, serverId: dto.id }
              : request,
          ),
        );
        if (saveDraft) return;
        const mapped = creditDtoToDesignCredit(dto);
        setCredits((list) =>
          list.some((credit) => credit.id === mapped.id)
            ? list.map((credit) =>
                credit.id === mapped.id ? mapped : credit,
              )
            : [mapped, ...list],
        );
      })
      .catch(() => undefined);
  }
  function withdrawRequest(item: CreditRequest) {
    if (
      !['Draft', 'Submitted', 'Awaiting Brand Confirmation'].includes(
        item.status,
      )
    )
      return;
    if (hasLiveSession() && item.serverId) {
      void withdrawCredit(item.serverId).catch(() => undefined);
    }
    setRequests((list) =>
      list.map((request) =>
        request.id === item.id
          ? {
              ...request,
              status: 'Withdrawn',
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : request,
      ),
    );
    notify('Request withdrawn');
    navigate('/profile/credits/requests');
  }
  function submitDispute(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!focusCredit) return;
    const form = new FormData(event.currentTarget);
    const reason = String(form.get('reason') ?? '').trim();
    const details = String(form.get('details') ?? '').trim();
    if (hasLiveSession() && focusCredit.serverId) {
      void disputeCredit(
        focusCredit.serverId,
        reason || 'Attribution concern',
        details || undefined,
      )
        .then((dto) => {
          const mapped = creditDtoToDesignCredit(dto);
          setCredits((list) =>
            list.map((item) =>
              item.id === focusCredit.id ? mapped : item,
            ),
          );
        })
        .catch(() => undefined);
    }
    setCredits((list) =>
      list.map((item) =>
        item.id === focusCredit.id
          ? {
              ...item,
              status: 'Disputed',
              updatedAt: new Date().toISOString().slice(0, 10),
            }
          : item,
      ),
    );
    setDialog(null);
    notify('Attribution dispute recorded for review');
  }

  if (isForm)
    return (
      <PageShell
        title="Request a Design Credit"
        description="Document your contribution to a published fashion creation. Requests are simulated in this frontend demo."
        layout="wide"
      >
        <div className="mx-auto max-w-4xl space-y-4">
          <button
            onClick={() => navigate('/profile/credits')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground"
          >
            Back to credits
          </button>
          <Section
            title="Create a credit request"
            note="Provide enough detail for the brand and Adorzia reviewers to confirm your creative attribution. You can save a private draft at any time."
          >
            <form
              id="credit-request-form"
              onSubmit={(event) => submitRequest(event)}
              className="space-y-6"
            >
              <fieldset>
                <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Creation information
                </legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    ['brand', 'Brand name', 'Maison or label'],
                    ['title', 'Design or collection title', 'Collection name'],
                    ['year', 'Year', '2025'],
                    ['url', 'Product or collection URL', 'https://'],
                  ].map(([name, label, placeholder]) => (
                    <label key={name} className="text-xs font-medium">
                      {label}
                      <input
                        name={name}
                        placeholder={placeholder}
                        required={name !== 'url'}
                        className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                      />
                    </label>
                  ))}
                  <label className="text-xs font-medium">
                    Category
                    <select
                      name="category"
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    >
                      {[
                        'Ready-to-wear',
                        'Eveningwear',
                        'Couture',
                        'Textiles',
                        'Print Design',
                        'Accessories',
                        'Embellishment',
                        'Other',
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs font-medium">
                    Season
                    <select
                      name="season"
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    >
                      {[
                        'Spring',
                        'Summer',
                        'Autumn/Winter',
                        'Resort',
                        'Pre-Fall',
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs font-medium">
                    Publication or release date
                    <input
                      name="releaseDate"
                      type="date"
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="text-xs font-medium">
                    Digital Design Passport ID (optional)
                    <input
                      name="passport"
                      placeholder="DDP-XX-25-0000"
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Contribution information
                </legend>
                <p className="mb-2 text-xs text-muted-foreground">
                  Select every role that applies.
                </p>
                <div className="grid gap-2 sm:grid-cols-3">
                  {CREATIVE_ROLES.map((role) => (
                    <label
                      key={role}
                      className="flex items-center gap-2 rounded-lg border border-border px-2.5 py-2 text-xs"
                    >
                      <input type="checkbox" name="role" value={role} />
                      {role}
                    </label>
                  ))}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  <label className="text-xs font-medium">
                    Contribution description
                    <textarea
                      name="description"
                      required
                      minLength={20}
                      rows={3}
                      className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm"
                      placeholder="Describe the creative work you personally contributed."
                    />
                  </label>
                  <label className="text-xs font-medium">
                    Responsibilities
                    <textarea
                      name="responsibilities"
                      rows={3}
                      className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm"
                      placeholder="Design direction, fittings, artwork, sampling…"
                    />
                  </label>
                  <label className="text-xs font-medium">
                    Contribution start
                    <input
                      name="start"
                      type="date"
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="text-xs font-medium">
                    Contribution end
                    <input
                      name="end"
                      type="date"
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                  <label className="text-xs font-medium sm:col-span-2">
                    Collaborating designers
                    <input
                      name="collaborators"
                      placeholder="Names and roles, separated by commas"
                      className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                    />
                  </label>
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Supporting evidence
                </legend>
                <div className="rounded-xl border border-dashed border-border bg-muted/30 p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <Upload className="size-4" /> Evidence uploader
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    In this demo, list evidence file names or links. Accepted
                    examples: sketches, technical drawings, moodboards, project
                    documents, images and PDFs.
                  </p>
                  <input
                    name="evidence"
                    placeholder="e.g. fitting-notes.pdf, sketch-board.jpg"
                    className="mt-3 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  />
                </div>
              </fieldset>
              <label className="flex items-start gap-2 rounded-xl bg-muted/50 p-3 text-xs leading-5">
                <input required type="checkbox" className="mt-0.5" />I confirm
                that the information above accurately represents my creative
                contribution and that I have a good-faith basis for this
                attribution.
              </label>
              <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4">
                <button
                  type="button"
                  onClick={(event) => {
                    event.preventDefault();
                    const form = document.getElementById(
                      'credit-request-form',
                    ) as HTMLFormElement | null;
                    if (form)
                      submitRequest(
                        {
                          preventDefault: () => undefined,
                          currentTarget: form,
                        } as unknown as FormEvent<HTMLFormElement>,
                        true,
                      );
                  }}
                  className="rounded-lg border border-border px-3 py-2 text-xs font-semibold"
                >
                  Save draft
                </button>
                <button
                  type="submit"
                  className={buttonVariants({ variant: 'primary', size: 'sm' })}
                >
                  Submit request
                </button>
              </div>
            </form>
          </Section>
        </div>
      </PageShell>
    );

  if (isRequests && currentRequest)
    return (
      <PageShell
        title={currentRequest.title}
        description={`Credit request ${currentRequest.id} · ${currentRequest.brand}`}
        layout="wide"
        actions={<Status value={currentRequest.status} />}
      >
        <div className="mx-auto max-w-4xl space-y-4">
          <button
            onClick={() => navigate('/profile/credits/requests')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground"
          >
            All requests
          </button>
          <Section
            title="Request status"
            note={statusText[currentRequest.status]}
          >
            <div className="mb-5">
              <Timeline status={currentRequest.status} />
            </div>
            <p className="rounded-xl bg-muted/50 p-3 text-xs leading-5">
              {currentRequest.status === 'Awaiting Brand Confirmation'
                ? 'Next: the brand confirms the role and scope, then Adorzia reviews the evidence.'
                : 'This is a simulated verification state for the frontend demo.'}
            </p>
          </Section>
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
            <Section title="Submitted information">
              <dl className="grid grid-cols-2 gap-x-4 gap-y-4 text-xs">
                {[
                  ['Brand', currentRequest.brand],
                  ['Collection', currentRequest.title],
                  ['Role', currentRequest.role.join(', ') || 'Not selected'],
                  ['Category', currentRequest.category],
                  ['Season', `${currentRequest.season} ${currentRequest.year}`],
                  [
                    'Release date',
                    currentRequest.releaseDate || 'Not provided',
                  ],
                  ['Passport', currentRequest.passport || 'Not provided'],
                  [
                    'Contribution period',
                    `${currentRequest.start || 'Not provided'} – ${currentRequest.end || 'Not provided'}`,
                  ],
                  ['Collection URL', currentRequest.url || 'Not provided'],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-5 text-xs font-semibold">
                Contribution description
              </h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {currentRequest.description}
              </p>
              <h3 className="mt-4 text-xs font-semibold">
                Responsibilities and collaborators
              </h3>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                {currentRequest.responsibilities ||
                  'No additional responsibilities listed.'}{' '}
                · {currentRequest.collaborators || 'No collaborators listed.'}
              </p>
            </Section>
            <Section title="Evidence & activity">
              <div className="space-y-2">
                {currentRequest.evidence.length ? (
                  currentRequest.evidence.map((file) => (
                    <div
                      key={file}
                      className="flex items-center gap-2 rounded-lg bg-muted/50 p-2.5 text-xs"
                    >
                      <FileText className="size-4 text-muted-foreground" />
                      {file}
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-muted-foreground">
                    No evidence listed.
                  </p>
                )}
              </div>
              <h3 className="mb-2 mt-5 text-xs font-semibold">
                Request history
              </h3>
              <p className="border-l-2 border-accent pl-3 text-xs leading-5">
                <b>{currentRequest.updatedAt}</b> · Status:{' '}
                {currentRequest.status}
                <span className="block text-muted-foreground">
                  Reviewer feedback: no additional feedback in this demo.
                </span>
              </p>
              {['Draft', 'Submitted', 'Awaiting Brand Confirmation'].includes(
                currentRequest.status,
              ) && (
                <button
                  onClick={() => withdrawRequest(currentRequest)}
                  className="mt-5 rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted"
                >
                  Withdraw request
                </button>
              )}
            </Section>
          </div>
        </div>
      </PageShell>
    );

  if (isRequests)
    return (
      <PageShell
        title="Credit requests"
        description="Track drafts and attribution reviews in one place."
        layout="wide"
        actions={
          <button
            onClick={() => navigate('/profile/credits/request')}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <Plus className="mr-1 size-3.5" /> New request
          </button>
        }
      >
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              'All requests',
              'Draft',
              'Submitted',
              'Awaiting Brand Confirmation',
              'Under Review',
              'Additional Information Required',
              'Approved',
              'Rejected',
              'Withdrawn',
            ].map((name) => (
              <button
                key={name}
                onClick={() => setTab(name)}
                className={cls(
                  'rounded-full border px-3 py-1.5 text-xs font-medium',
                  tab === name
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border hover:bg-muted',
                )}
              >
                {name}
              </button>
            ))}
          </div>
          {requests.filter(
            (item) =>
              tab === 'All requests' ||
              ['All Credits', 'Verified', 'Pending', 'Disputed'].includes(
                tab,
              ) ||
              item.status === tab,
          ).length ? (
            <div className="space-y-2">
              {requests
                .filter(
                  (item) =>
                    tab === 'All requests' ||
                    ['All Credits', 'Verified', 'Pending', 'Disputed'].includes(
                      tab,
                    ) ||
                    item.status === tab,
                )
                .map((item) => (
                  <button
                    key={item.id}
                    onClick={() =>
                      navigate(`/profile/credits/requests/${item.id}`)
                    }
                    className={cls(
                      card,
                      'flex w-full items-center gap-3 p-3 text-left transition hover:border-accent/50 sm:p-4',
                    )}
                  >
                    <span className="relative block h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-border bg-muted">
                      <img
                        src={getBrandImagery(item.id).src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="img-zoom size-full object-cover"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {item.brand} ·{' '}
                        {item.role.join(', ') || 'No role selected'} · {item.id}
                      </span>
                    </span>
                    <Status value={item.status} />
                    <ChevronRight className="size-4 text-muted-foreground" />
                  </button>
                ))}
            </div>
          ) : (
            <div className={cls(card, 'py-12 text-center')}>
              <FileText className="mx-auto size-7 text-muted-foreground" />
              <p className="mt-2 text-sm font-semibold">
                No requests in this state
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                New and saved requests will appear here.
              </p>
            </div>
          )}
        </div>
      </PageShell>
    );

  if (detail)
    return (
      <PageShell
        title={detail.title}
        description={`${detail.brand} · ${detail.season} ${detail.year} · ${detail.category}`}
        layout="wide"
        actions={<Status value={detail.status} />}
      >
        <div className="space-y-4">
          <button
            onClick={() => navigate('/profile/credits')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-muted-foreground"
          >
            All credits
          </button>
          <div className="grid gap-4 xl:grid-cols-[1.25fr_0.75fr]">
            <div className="space-y-4">
              <section className={cls(card, 'overflow-hidden')}>
                <div className="relative isolate h-64 overflow-hidden sm:h-80">
                  <img
                    src={getBrandImagery(detail.id).src}
                    alt={getBrandImagery(detail.id).alt}
                    decoding="async"
                    className="img-zoom size-full object-cover"
                  />
                  <div className="scrim-bottom absolute inset-x-0 bottom-0 p-5 pt-14 text-white">
                    <p className="text-xs font-medium text-white/80">
                      {detail.brand} · {detail.season} {detail.year}
                    </p>
                    <h2 className="mt-1 text-2xl font-semibold">
                      {detail.title}
                    </h2>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
                  {[
                    ['Category', detail.category],
                    ['Release date', detail.releaseDate],
                    ['Credit ID', detail.id],
                    ['Passport', detail.passport],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <p className="text-[10px] text-muted-foreground">
                        {label}
                      </p>
                      <p className="mt-1 truncate text-xs font-semibold">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
              <Section title="Creation overview">
                <p className="text-sm leading-6 text-muted-foreground">
                  {detail.contribution}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <Badge variant="muted">{detail.category}</Badge>
                  <Badge variant="muted">
                    {detail.season} {detail.year}
                  </Badge>
                  <Badge variant="muted">Released {detail.releaseDate}</Badge>
                </div>
              </Section>
              <Section
                title="Designer attribution"
                note="Ayesha Rahman · Fashion & Textile Designer"
              >
                <div className="flex gap-3">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=85"
                    alt="Ayesha Rahman"
                    className="size-12 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-semibold">
                      Ayesha Rahman{' '}
                      <BadgeCheck className="ml-1 inline size-4 text-sky-600" />
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {detail.role.join(' · ')}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6">{detail.contribution}</p>
                <h3 className="mt-4 text-xs font-semibold">
                  Creative responsibilities
                </h3>
                <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                  {detail.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg bg-muted/50 px-3 py-2 text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-4 text-xs font-semibold">
                  Collaborating designers
                </h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {detail.collaborators.map((person) => (
                    <Badge variant="muted" key={person}>
                      {person}
                    </Badge>
                  ))}
                </div>
              </Section>
              <Section title="Attribution history">
                <ol className="space-y-3 text-xs">
                  <li className="flex gap-2">
                    <span className="mt-1 size-2 rounded-full bg-emerald-500" />
                    <span>
                      <b>Credit created</b>
                      <span className="ml-2 text-muted-foreground">
                        {detail.createdAt}
                      </span>
                      <span className="block text-muted-foreground">
                        Contribution submitted to the credit record.
                      </span>
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span
                      className={cls(
                        'mt-1 size-2 rounded-full',
                        detail.status === 'Verified'
                          ? 'bg-emerald-500'
                          : 'bg-amber-500',
                      )}
                    />
                    <span>
                      <b>
                        {detail.status === 'Verified'
                          ? 'Brand and Adorzia review complete'
                          : `Current status: ${detail.status}`}
                      </b>
                      <span className="ml-2 text-muted-foreground">
                        {detail.updatedAt}
                      </span>
                    </span>
                  </li>
                </ol>
              </Section>
            </div>
            <div className="space-y-4">
              <Section title="Credit information">
                <dl className="space-y-3 text-xs">
                  {[
                    ['Credit ID', detail.id],
                    ['Status', detail.status],
                    ['Issuing organization', detail.issuingOrganization],
                    [
                      'Verification date',
                      detail.verificationDate ?? 'In progress',
                    ],
                    ['Credit creation date', detail.createdAt],
                    ['Last updated', detail.updatedAt],
                  ].map(([k, v]) => (
                    <div
                      key={k}
                      className="flex justify-between gap-4 border-b border-border pb-2 last:border-0"
                    >
                      <dt className="text-muted-foreground">{k}</dt>
                      <dd className="text-right font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-3 rounded-lg bg-muted/60 p-3 text-[11px] leading-5 text-muted-foreground">
                  Verified records are immutable from the designer view. Report
                  an attribution issue to begin a review.
                </p>
              </Section>
              <Section
                title="Digital Design Passport"
                note="Passport linkage and verification shown here are simulated demo data."
              >
                <div className="rounded-xl border border-border bg-muted/30 p-4">
                  <div className="flex items-center justify-between">
                    <BookOpen className="size-5 text-accent" />
                    <Status
                      value={
                        detail.status === 'Verified'
                          ? 'Verified'
                          : 'Under Review'
                      }
                    />
                  </div>
                  <p className="mt-4 text-[10px] uppercase tracking-wider text-muted-foreground">
                    Passport identifier
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {detail.passport}
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    Recognized contributor: Ayesha Rahman ·{' '}
                    {detail.role.join(', ')}
                  </p>
                  <button
                    onClick={() => {
                      setFocusCredit(detail);
                      setDialog('passport');
                    }}
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent"
                  >
                    View Digital Design Passport{' '}
                  </button>
                </div>
              </Section>
              <Section title="Available actions">
                <div className="grid gap-2">
                  <button
                    onClick={() => openShare(detail)}
                    className="rounded-lg border border-border px-3 py-2.5 text-left text-xs font-semibold hover:bg-muted"
                  >
                    <Share2 className="mr-2 inline size-3.5" />
                    Share credit
                  </button>
                  <button
                    onClick={() => {
                      void navigator.clipboard?.writeText(window.location.href);
                      notify('Credit link copied');
                    }}
                    className="rounded-lg border border-border px-3 py-2.5 text-left text-xs font-semibold hover:bg-muted"
                  >
                    Copy credit link
                  </button>
                  <button
                    onClick={() => {
                      const blob = new Blob([JSON.stringify(detail, null, 2)], {
                        type: 'application/json',
                      });
                      const link = document.createElement('a');
                      link.href = URL.createObjectURL(blob);
                      link.download = `${detail.id}.json`;
                      link.click();
                      URL.revokeObjectURL(link.href);
                      notify('Credit record downloaded');
                    }}
                    className="rounded-lg border border-border px-3 py-2.5 text-left text-xs font-semibold hover:bg-muted"
                  >
                    <Download className="mr-2 inline size-3.5" />
                    Download credit record
                  </button>
                  <button
                    onClick={() => beginDispute(detail)}
                    className="rounded-lg border border-rose-500/30 px-3 py-2.5 text-left text-xs font-semibold text-rose-700 hover:bg-rose-500/5"
                  >
                    <CircleAlert className="mr-2 inline size-3.5" />
                    Report incorrect attribution
                  </button>
                </div>
              </Section>
            </div>
          </div>
        </div>
      </PageShell>
    );

  return (
    <PageShell
      title="Design Credits"
      description="A verified record of your creative contributions to fashion products, collections and brand collaborations."
      layout="wide"
      actions={
        <div className="flex gap-2">
          <button
            onClick={() => navigate('/profile/credits/requests')}
            className="rounded-lg border border-border px-3 py-2 text-xs font-semibold hover:bg-muted"
          >
            View requests
          </button>
          <button
            onClick={() => navigate('/profile/credits/request')}
            className={buttonVariants({ variant: 'primary', size: 'sm' })}
          >
            <Plus className="mr-1 size-3.5" /> Request credit
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Stat
            label="Total design credits"
            value={statusCounts.total}
            sub="Documented contributions"
            icon={<BookOpen className="size-4" />}
          />
          <Stat
            label="Verified credits"
            value={statusCounts.verified}
            sub="Brand and Adorzia reviewed"
            icon={<ShieldCheck className="size-4" />}
          />
          <Stat
            label="Collaborated brands"
            value={statusCounts.brands}
            sub="Across your credit record"
            icon={<BadgeCheck className="size-4" />}
          />
          <Stat
            label="Pending verification"
            value={statusCounts.pending}
            sub="Awaiting confirmation or review"
            icon={<CircleAlert className="size-4" />}
          />
        </div>
        <Section
          title="Credit record"
          note="Portfolio demonstrates talent. Design Credits establish recognition. Digital Design Passports preserve creative attribution."
        >
          <div className="flex gap-2 overflow-x-auto border-b border-border pb-3">
            {['All Credits', 'Verified', 'Pending', 'Disputed'].map((name) => (
              <button
                key={name}
                onClick={() => setTab(name)}
                className={cls(
                  'whitespace-nowrap rounded-full border px-3 py-1.5 text-xs font-semibold',
                  tab === name
                    ? 'border-foreground bg-foreground text-background'
                    : 'border-border hover:bg-muted',
                )}
              >
                {name}{' '}
                <span className="ml-1 opacity-70">
                  {name === 'All Credits'
                    ? credits.length
                    : name === 'Verified'
                      ? statusCounts.verified
                      : name === 'Pending'
                        ? statusCounts.pending
                        : credits.filter((x) => x.status === 'Disputed').length}
                </span>
              </button>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <label className="relative min-w-[190px] flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search design, brand or role"
                aria-label="Search design credits"
                className="h-10 w-full rounded-lg border border-border bg-background pl-9 pr-3 text-xs"
              />
            </label>
            <label className="sr-only" htmlFor="credit-role">
              Filter role
            </label>
            <select
              id="credit-role"
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-2 text-xs"
            >
              <option>All roles</option>
              {CREATIVE_ROLES.map((role) => (
                <option key={role}>{role}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="credit-category">
              Filter category
            </label>
            <select
              id="credit-category"
              value={categoryFilter}
              onChange={(event) => setCategoryFilter(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-2 text-xs"
            >
              <option>All categories</option>
              {[...new Set(credits.map((item) => item.category))].map(
                (category) => (
                  <option key={category}>{category}</option>
                ),
              )}
            </select>
            <select
              aria-label="Filter season"
              value={seasonFilter}
              onChange={(event) => setSeasonFilter(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-2 text-xs"
            >
              <option>All seasons</option>
              {[...new Set(credits.map((item) => item.season))].map(
                (season) => (
                  <option key={season}>{season}</option>
                ),
              )}
            </select>
            <select
              aria-label="Filter year"
              value={yearFilter}
              onChange={(event) => setYearFilter(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-2 text-xs"
            >
              <option>All years</option>
              {[...new Set(credits.map((item) => item.year))].map((year) => (
                <option key={year}>{year}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="date-from">
              Release date from
            </label>
            <input
              id="date-from"
              aria-label="Release date from"
              type="date"
              value={dateFrom}
              onChange={(event) => setDateFrom(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-2 text-xs"
            />
            <label className="sr-only" htmlFor="date-to">
              Release date to
            </label>
            <input
              id="date-to"
              aria-label="Release date to"
              type="date"
              value={dateTo}
              onChange={(event) => setDateTo(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-2 text-xs"
            />
            <select
              aria-label="Sort credits"
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              className="h-10 rounded-lg border border-border bg-background px-2 text-xs"
            >
              <option>Newest first</option>
              <option>Oldest first</option>
            </select>
            <button
              onClick={() => setListView(false)}
              aria-label="Grid view"
              aria-pressed={!listView}
              className={cls(
                'rounded-lg border p-2',
                !listView ? 'bg-muted' : 'border-border',
              )}
            >
              <Grid2X2 className="size-4" />
            </button>
            <button
              onClick={() => setListView(true)}
              aria-label="List view"
              aria-pressed={listView}
              className={cls(
                'rounded-lg border p-2',
                listView ? 'bg-muted' : 'border-border',
              )}
            >
              <List className="size-4" />
            </button>
          </div>
          {visible.length ? (
            <div
              className={cls(
                'mt-4',
                listView
                  ? 'space-y-2'
                  : 'grid gap-3 sm:grid-cols-2 xl:grid-cols-3',
              )}
            >
              {visible.map((item) =>
                listView ? (
                  <article
                    key={item.id}
                    className="flex items-center gap-3 rounded-xl border border-border p-2.5"
                  >
                    <img
                      src={getBrandImagery(item.id).src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-16 rounded-lg object-cover"
                    />
                    <button
                      onClick={() => navigate(`/profile/credits/${item.id}`)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <span className="block truncate text-sm font-semibold">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs text-muted-foreground">
                        {item.brand} · {item.role.join(', ')}
                      </span>
                    </button>
                    <Status value={item.status} />
                    <button
                      onClick={() => navigate(`/profile/credits/${item.id}`)}
                      aria-label={`View ${item.title}`}
                      className="rounded-lg p-2 hover:bg-muted"
                    ></button>
                  </article>
                ) : (
                  <article
                    key={item.id}
                    className={cls(
                      card,
                      'group overflow-hidden transition hover:-translate-y-0.5 hover:shadow-md',
                    )}
                  >
                    <button
                      onClick={() => navigate(`/profile/credits/${item.id}`)}
                      className="relative block aspect-[4/3] w-full overflow-hidden text-left"
                    >
                      <img
                        src={getBrandImagery(item.id).src}
                        alt={getBrandImagery(item.id).alt}
                        loading="lazy"
                        decoding="async"
                        className="img-zoom size-full object-cover"
                      />
                      <div className="scrim-bottom absolute inset-x-0 bottom-0 p-3 pt-10 text-white">
                        <p className="text-[10px] text-white/75">
                          {item.brand}
                        </p>
                        <h3 className="mt-1 text-sm font-semibold">
                          {item.title}
                        </h3>
                      </div>
                      <span className="absolute right-2 top-2">
                        <Status value={item.status} />
                      </span>
                    </button>
                    <div className="space-y-3 p-3.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold">
                            {item.role.join(' · ')}
                          </p>
                          <p className="mt-1 text-[10px] text-muted-foreground">
                            {item.category} · {item.season} {item.year}
                          </p>
                        </div>
                        <Badge variant="muted">{item.id}</Badge>
                      </div>
                      <p className="line-clamp-2 text-xs leading-5 text-muted-foreground">
                        {item.summary}
                      </p>
                      <div className="flex items-center justify-between border-t border-border pt-2">
                        <button
                          onClick={() => {
                            setFocusCredit(item);
                            setDialog('passport');
                          }}
                          className="text-left text-[10px] text-muted-foreground hover:text-foreground"
                        >
                          Passport {item.passport}
                        </button>
                        <div className="flex gap-1">
                          <button
                            onClick={() =>
                              navigate(`/profile/credits/${item.id}`)
                            }
                            aria-label={`View ${item.title}`}
                            className="rounded-md p-1.5 hover:bg-muted"
                          ></button>
                          <button
                            onClick={() => openShare(item)}
                            aria-label={`Share ${item.title}`}
                            className="rounded-md p-1.5 hover:bg-muted"
                          >
                            <Share2 className="size-3.5" />
                          </button>
                          <button
                            onClick={() => beginDispute(item)}
                            aria-label={`Report ${item.title}`}
                            className="rounded-md p-1.5 hover:bg-muted"
                          >
                            <MoreHorizontal className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ),
              )}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-border py-12 text-center">
              <Filter className="mx-auto size-7 text-muted-foreground" />
              <p className="mt-2 text-sm font-semibold">
                No credits match these filters
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Adjust the search or filters to see more records.
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setRoleFilter('All roles');
                  setCategoryFilter('All categories');
                  setSeasonFilter('All seasons');
                  setYearFilter('All years');
                  setDateFrom('');
                  setDateTo('');
                  setTab('All Credits');
                }}
                className="mt-3 text-xs font-semibold text-accent"
              >
                Clear filters
              </button>
            </div>
          )}
        </Section>
        <div className="grid gap-4 md:grid-cols-2">
          <Section
            title="How verification works"
            note="All verification states in this frontend are simulated. They do not represent an external brand or Adorzia review."
          >
            <Timeline status="Under Review" />
          </Section>
          <Section
            title="Manage your requests"
            note="Save a draft, track confirmation, or review feedback for any request."
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold">
                  {requests.length} request{requests.length === 1 ? '' : 's'} in
                  your workspace
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {requests.filter((r) => r.status === 'Draft').length} drafts ·{' '}
                  {requests.filter((r) => r.status !== 'Draft').length}{' '}
                  submitted
                </p>
              </div>
              <Link
                to="/profile/credits/requests"
                className="inline-flex items-center gap-1 text-xs font-semibold text-accent"
              >
                Open requests
              </Link>
            </div>
          </Section>
        </div>
      </div>
      {toast && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 rounded-xl bg-foreground px-4 py-3 text-sm font-medium text-background shadow-lg"
        >
          {toast}
        </div>
      )}
      {dialog && focusCredit && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setDialog(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="credit-dialog-title"
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-border bg-card p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between">
              <div>
                <h2 id="credit-dialog-title" className="text-lg font-semibold">
                  {dialog === 'share'
                    ? 'Share Design Credit'
                    : dialog === 'passport'
                      ? 'Digital Design Passport'
                      : 'Report attribution concern'}
                </h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {focusCredit.title} · {focusCredit.brand}
                </p>
              </div>
              <button
                onClick={() => setDialog(null)}
                className="rounded-lg p-2 hover:bg-muted"
                aria-label="Close dialog"
              >
                <X className="size-4" />
              </button>
            </div>
            {dialog === 'share' ? (
              <div className="mt-5 space-y-3">
                <p className="text-sm leading-6 text-muted-foreground">
                  Share this documented contribution with a collaborator,
                  recruiter or brand.
                </p>
                <label className="text-xs font-medium">
                  Credit link
                  <input
                    readOnly
                    value={`${window.location.origin}/profile/credits/${focusCredit.id}`}
                    className="mt-1.5 h-10 w-full rounded-lg border border-border bg-muted px-3 text-xs"
                  />
                </label>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => {
                      void navigator.clipboard?.writeText(
                        `${window.location.origin}/profile/credits/${focusCredit.id}`,
                      );
                      setDialog(null);
                      notify('Credit link copied');
                    }}
                    className={buttonVariants({
                      variant: 'primary',
                      size: 'sm',
                    })}
                  >
                    Copy link
                  </button>
                </div>
              </div>
            ) : dialog === 'passport' ? (
              <div className="mt-5 rounded-xl border border-border bg-muted/30 p-4">
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                  Passport identifier
                </p>
                <p className="mt-1 font-semibold">{focusCredit.passport}</p>
                <p className="mt-3 text-xs leading-5 text-muted-foreground">
                  Associated creation: {focusCredit.title}. Recognized
                  contributor: Ayesha Rahman ({focusCredit.role.join(', ')}).
                  This passport preview uses simulated verification data.
                </p>
                <div className="mt-4">
                  <Status
                    value={
                      focusCredit.status === 'Verified'
                        ? 'Verified'
                        : 'Under Review'
                    }
                  />
                </div>
              </div>
            ) : (
              <form onSubmit={submitDispute} className="mt-5 space-y-3">
                <label className="block text-xs font-medium">
                  Dispute reason
                  <select
                    name="reason"
                    required
                    className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  >
                    {reasons.map((reason) => (
                      <option key={reason}>{reason}</option>
                    ))}
                  </select>
                </label>
                <label className="block text-xs font-medium">
                  Details
                  <textarea
                    name="details"
                    required
                    minLength={15}
                    rows={3}
                    placeholder="Describe what should be reviewed and why."
                    className="mt-1.5 w-full rounded-lg border border-border bg-background p-3 text-sm"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Evidence file names or links
                  <input
                    className="mt-1.5 h-10 w-full rounded-lg border border-border bg-background px-3 text-xs"
                    placeholder="evidence.pdf, https://…"
                  />
                </label>
                <label className="flex items-start gap-2 rounded-lg bg-muted/50 p-3 text-xs">
                  <input type="checkbox" required className="mt-0.5" />I confirm
                  this report is accurate to the best of my knowledge.
                </label>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setDialog(null)}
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
                    Confirm dispute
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
