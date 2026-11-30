import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Quote,
  ShieldCheck,
} from "lucide-react";
import Container from "@/components/ui/Container";
import BookletLauncher from "@/components/company-profile/BookletLauncher";
import ProfileSectionNav, { type ProfileSection } from "@/components/company-profile/ProfileSectionNav";
import { destinations } from "@/data/destinations";
import {
  profileChips,
  profileCommitments,
  profileCtaChecks,
  profileDestinations,
  profileMessage,
  profileMessageMD,
  profileMeta,
  profileOutcomeChecks,
  profileOutcomes,
  profilePartners,
  profileRegulatory,
  profileSeals,
  profileServices,
  profileStages,
  profileStats,
  profileValues,
} from "@/data/companyProfile";
import { siteConfig } from "@/lib/utils";

const sections: ProfileSection[] = [
  { id: "about", label: "About" },
  { id: "vision", label: "Vision & values" },
  { id: "destinations", label: "Destinations" },
  { id: "services", label: "What we do" },
  { id: "process", label: "Process" },
  { id: "partners", label: "Partners" },
  { id: "outcomes", label: "Outcomes" },
  { id: "ethics", label: "Compliance" },
  { id: "leadership", label: "Leadership" },
  { id: "contact", label: "Contact" },
];

// Sections sit under the site header and the sticky section bar.
const anchor = "scroll-mt-[calc(var(--header-height)+4.5rem)]";

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return <p className={`mono-label mb-3 ${light ? "text-sky-light" : "text-brass-dark"}`}>{children}</p>;
}

function Heading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2 className={`text-3xl leading-[1.1] sm:text-4xl ${light ? "text-paper" : "text-ink"}`}>{children}</h2>
  );
}

function CheckList({ items, light = false }: { items: string[]; light?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed sm:text-[15px]">
          <span
            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
              light ? "bg-sky/20 text-sky-light" : "bg-route/10 text-route"
            }`}
          >
            <Check size={12} strokeWidth={3} />
          </span>
          <span className={light ? "text-paper/80" : "text-ink/80"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function LeaderMessage({
  message,
  photo,
  flip = false,
}: {
  message: { author: string; role: string; paragraphs: string[] };
  photo: string;
  flip?: boolean;
}) {
  const [title, company] = message.role.split(" · ");
  return (
    <article className="grid gap-8 rounded-pass border border-ink/10 bg-white p-6 shadow-stamp sm:p-10 lg:grid-cols-[280px_1fr] lg:gap-12">
      <div className={flip ? "lg:order-2" : undefined}>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl bg-paper-dim">
          <Image src={photo} alt={message.author} fill sizes="280px" className="object-cover" />
        </div>
        <div className="mt-4 text-center lg:text-left">
          <p className="font-display text-xl text-ink">{message.author}</p>
          <p className="mono-label mt-1 text-ink-60">{title}</p>
          {company && <p className="mt-0.5 text-xs text-ink-60">{company}</p>}
        </div>
      </div>
      <div>
        <Quote size={32} className="text-brass/30" aria-hidden />
        <div className="mt-3 space-y-4 text-[15px] leading-relaxed text-ink/80 sm:text-base">
          {message.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "font-display text-lg leading-relaxed text-ink sm:text-xl" : undefined}>
              {p}
            </p>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function CompanyProfileView() {
  const slugFor = (name: string) => destinations.find((d) => d.name === name)?.slug;

  return (
    <div className="cp-web">
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-ink pb-16 pt-12 sm:pb-20 sm:pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brass/20 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 bottom-0 h-[360px] w-[360px] rounded-full bg-sky/10 blur-3xl"
        />
        <Container className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
          <div>
            <p className="mono-label mb-5 inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-paper/70">
              {profileMeta.legalName} · {profileMeta.edition}
            </p>
            <h1 className="text-4xl leading-[1.05] text-paper sm:text-5xl lg:text-6xl">
              Company <em className="text-sky">Profile.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">
              An international education consultancy in Banepa, Kavrepalanchok — taking Nepali students from the first
              free consultation to the boarding gate.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Registered with the Ministry of Education", "ECAN Member", "KECAN Member"].map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center gap-1.5 rounded-full border border-paper/20 bg-paper/5 px-3 py-1.5 text-xs text-paper/80"
                >
                  <ShieldCheck size={13} className="text-sky" /> {p}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/contact" className="btn-primary">
                Book free consultation <ArrowRight size={16} />
              </Link>
              <BookletLauncher />
            </div>
          </div>

          {/* At a glance */}
          <div className="rounded-pass border border-paper/10 bg-paper/[0.04] p-6 backdrop-blur sm:p-8">
            <p className="mono-label text-paper/60">At a glance</p>
            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl bg-paper/10">
              {profileStats.map((s) => (
                <div key={s.label} className="bg-ink p-5">
                  <p className="font-display text-4xl leading-none text-paper sm:text-5xl">
                    {s.value}
                    {s.sup && <span className="text-2xl text-sky sm:text-3xl">{s.sup}</span>}
                  </p>
                  <p className="mono-label mt-3 text-paper/60">{s.label}</p>
                </div>
              ))}
            </div>
            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {profileChips.slice(0, 4).map((c) => (
                <div key={c.eyebrow}>
                  <dt className="mono-label text-paper/50">{c.eyebrow}</dt>
                  <dd className="mt-1 text-paper/90">{c.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <ProfileSectionNav sections={sections} />

      {/* ---------------- About ---------------- */}
      <section id="about" className={`section-pad ${anchor}`}>
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <Heading>
              An agency that treats your file <em className="text-brass">like it matters.</em>
            </Heading>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/80 sm:text-lg">
              <p className="text-ink">
                Discovery Pathway Pvt. Ltd. is an international education consultancy headquartered in Banepa,
                Kavrepalanchok. Established in {profileMeta.established} and registered with the {profileMeta.registrar},
                we hold the technical and certification requirements the sector demands.
              </p>
              <p>
                Our counsellors guide students into universities and colleges across South Korea, Japan, Australia, the
                United Kingdom, Canada, the United States, Germany and Finland. Several have visited the campuses they
                recommend, and IELTS, PTE and Japanese classes run in-house rather than being outsourced.
              </p>
              <p>
                Four years of practice has taught us that most refused applications are not refused for lack of merit.
                They are refused for lack of preparation — a thin financial file, an unexplained gap, an undeclared earlier
                refusal. Our process closes those gaps before anything is submitted.
              </p>
            </div>
          </div>
          <div className="space-y-4 lg:pt-10">
            <div className="rounded-pass border-l-4 border-brass bg-paper-dim p-6">
              <h3 className="text-xl">Our purpose</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                To turn an ambition to study abroad into a documented, defensible application — and to be honest with a
                student when the answer should be &ldquo;not this country, not this year.&rdquo;
              </p>
            </div>
            <div className="rounded-pass border-l-4 border-sky bg-paper-dim p-6">
              <h3 className="text-xl">Who we serve</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/75 sm:text-[15px]">
                Students and families from all over Nepal, and partner institutions abroad who need reliably prepared,
                verified applicant files from Nepal.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {profileChips.slice(4).map((c) => (
                <div key={c.eyebrow} className="rounded-2xl border border-ink/10 bg-white p-4">
                  <p className="mono-label text-brass-dark">{c.eyebrow}</p>
                  <p className="mt-1 font-display text-base leading-snug text-ink">{c.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Vision, mission & values ---------------- */}
      <section id="vision" className={`section-pad bg-white ${anchor}`}>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-pass bg-ink p-8 sm:p-10">
              <p className="mono-label text-sky-light">I · Vision</p>
              <p className="mt-4 font-display text-2xl leading-snug text-paper sm:text-[28px]">
                To be the consultancy Nepali families trust with the decision, not just the paperwork — known for
                accurate advice, prepared files, and students who arrive abroad ready for what they find.
              </p>
            </div>
            <div className="rounded-pass border border-ink/10 bg-paper p-8 sm:p-10">
              <p className="mono-label text-brass-dark">II · Mission</p>
              <div className="mt-4 space-y-4 leading-relaxed text-ink/80">
                <p>
                  To match every student to a destination, institution and budget realistic for their profile, and to
                  prepare each application to a standard that survives close scrutiny by an admissions office and an
                  immigration officer alike.
                </p>
                <p>
                  We deliver language and test preparation, documentation, admission and visa filing as one continuous
                  service, and we tell students what a decision will actually cost them before they commit to it.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <Eyebrow>Our values</Eyebrow>
              <Heading>Six commitments for when a case gets difficult.</Heading>
            </div>
            <p className="max-w-sm text-sm text-ink-60">
              No guaranteed outcomes, no hidden charges, and no application we would not defend line by line.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profileValues.map((v) => (
              <div
                key={v.n}
                className="group rounded-pass border border-ink/10 bg-paper p-6 transition-colors hover:border-brass/40"
              >
                <span className="font-mono text-sm text-brass">{v.n}</span>
                <h3 className="mt-3 text-xl">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{v.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- Destinations ---------------- */}
      <section id="destinations" className={`section-pad ${anchor}`}>
        <Container>
          <Eyebrow>Where you could go</Eyebrow>
          <Heading>
            Eight destinations, <em className="text-brass">managed end to end.</em>
          </Heading>
          <p className="mt-4 max-w-2xl text-ink/70">
            Every route below is one we handle ourselves — from institution selection through to visa filing.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {profileDestinations.map((d) => {
              const slug = slugFor(d.name);
              const body = (
                <>
                  <div className="flex items-start justify-between gap-2">
                    <span
                      className={`rounded-md border px-2 py-1 font-mono text-[11px] tracking-stamp ${
                        d.featured ? "border-paper/30 text-paper/80" : "border-ink/15 text-ink-60"
                      }`}
                    >
                      {d.code}
                    </span>
                    {slug && (
                      <ArrowUpRight
                        size={18}
                        className={`transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                          d.featured ? "text-paper/70" : "text-ink-60"
                        }`}
                      />
                    )}
                  </div>
                  <h3 className={`mt-6 text-lg sm:text-xl ${d.featured ? "text-paper" : ""}`}>{d.name}</h3>
                  <p className={`mt-1 text-xs sm:text-sm ${d.featured ? "text-paper/70" : "text-ink-60"}`}>{d.route}</p>
                  {d.featured && (
                    <span className="mono-label mt-3 inline-block rounded-full bg-sky-dark px-2.5 py-1 text-[10px] text-white">
                      Most requested
                    </span>
                  )}
                </>
              );
              const cls = `group block h-full rounded-pass border p-4 transition-all hover:-translate-y-0.5 hover:shadow-stamp sm:p-5 ${
                d.featured ? "border-ink bg-ink" : "border-ink/10 bg-white"
              }`;
              return slug ? (
                <Link key={d.code} href={`/destinations/${slug}`} className={cls}>
                  {body}
                </Link>
              ) : (
                <div key={d.code} className={cls}>
                  {body}
                </div>
              );
            })}
          </div>
          <div className="mt-6 flex flex-col gap-4 rounded-pass border border-sky/40 bg-sky/10 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-3xl text-sm leading-relaxed text-ink/80 sm:text-[15px]">
              <strong className="text-ink">Our deepest route: South Korea.</strong> Degree placement on the D-2 route and
              language-track study on D-4, backed by authorised representation for Gimhae University and Far East
              University and long-standing relationships across the Busan region.
            </p>
            <Link href="/destinations/south-korea/universities" className="btn-secondary shrink-0">
              Korea universities
            </Link>
          </div>
        </Container>
      </section>

      {/* ---------------- Services ---------------- */}
      <section id="services" className={`section-pad bg-white ${anchor}`}>
        <Container>
          <Eyebrow>What we provide</Eyebrow>
          <Heading>Everything from the first question to the flight.</Heading>
          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {profileServices.map((s, i) => (
              <div key={s.title} className="flex gap-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brass/10 font-mono text-sm text-brass-dark">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70 sm:text-[15px]">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ---------------- Process ---------------- */}
      <section id="process" className={`section-pad bg-ink ${anchor}`}>
        <Container>
          <Eyebrow light>How we work</Eyebrow>
          <Heading light>Six stages. One destination.</Heading>
          <p className="mt-4 max-w-2xl text-paper/70">
            Indicative timelines. Each stage begins only once the previous one is genuinely complete.
          </p>
          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {profileStages.map((s) => (
              <li key={s.n} className="rounded-pass border border-paper/10 bg-paper/[0.04] p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="mono-label text-sky">{s.n}</span>
                  <span className="rounded-full bg-paper/10 px-3 py-1 text-xs text-paper/80">{s.duration}</span>
                </div>
                <h3 className="mt-4 text-xl text-paper">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/65">{s.body}</p>
              </li>
            ))}
          </ol>
          <Link href="/process" className="btn-ghost-inverse mt-8">
            See the full process <ArrowRight size={16} />
          </Link>
        </Container>
      </section>

      {/* ---------------- Partners ---------------- */}
      <section id="partners" className={`section-pad ${anchor}`}>
        <Container>
          <Eyebrow>Our network</Eyebrow>
          <Heading>50+ institutional partners</Heading>
          <p className="mt-4 max-w-2xl text-ink/70">
            Direct relationships mean faster admission decisions and real scholarship access. A selection:
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {profilePartners.map((g) => (
              <div key={g.region} className="rounded-pass border border-ink/10 bg-white p-6">
                <h3 className="mono-label text-brass-dark">{g.region}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.names.map((n) => (
                    <li key={n} className="flex gap-2.5 text-sm text-ink/80">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-dark" />
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <h3 className="mono-label mt-12 text-ink-60">Accreditation &amp; test partners</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {profileSeals.map((s) => (
              <div key={s.eyebrow} className="flex gap-3 rounded-2xl border border-brass/25 bg-brass/[0.04] p-4">
                <ShieldCheck size={20} className="mt-0.5 shrink-0 text-brass" />
                <div>
                  <p className="mono-label text-brass-dark">{s.eyebrow}</p>
                  <p className="mt-1 text-sm font-medium leading-snug text-ink">{s.label}</p>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/certificates"
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-dark hover:underline"
          >
            View our certificates <ArrowRight size={14} />
          </Link>
        </Container>
      </section>

      {/* ---------------- Outcomes ---------------- */}
      <section id="outcomes" className={`section-pad bg-white ${anchor}`}>
        <Container className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <Eyebrow>Outcomes</Eyebrow>
            <Heading>What students go on to</Heading>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {profileOutcomes.map((o) => (
                <div key={o.title} className="rounded-pass border border-ink/10 bg-paper p-6">
                  <h3 className="text-xl">{o.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{o.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm leading-relaxed text-ink-60">
              Several of our own staff are former students who took these routes and returned to counsel the next
              intake — the clearest measure we have that the advice was sound.
            </p>
          </div>
          <div className="rounded-pass bg-paper-dim p-6 sm:p-8">
            <h3 className="text-xl">What students tell us matters most</h3>
            <div className="mt-5">
              <CheckList items={profileOutcomeChecks} />
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Compliance ---------------- */}
      <section id="ethics" className={`section-pad ${anchor}`}>
        <Container>
          <Eyebrow>Governance</Eyebrow>
          <Heading>Compliance &amp; recruitment ethics</Heading>
          <p className="mt-4 max-w-2xl text-ink/70">
            Discovery Pathway operates as a registered education consultancy under the Government of Nepal and works
            within the codes of the associations we belong to.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            <div className="rounded-pass border border-ink/10 bg-white p-6 sm:p-8">
              <h3 className="mono-label text-brass-dark">Regulatory position</h3>
              <div className="mt-5">
                <CheckList items={profileRegulatory} />
              </div>
            </div>
            <div className="rounded-pass border border-ink/10 bg-white p-6 sm:p-8">
              <h3 className="mono-label text-brass-dark">Our commitments</h3>
              <div className="mt-5">
                <CheckList items={profileCommitments} />
              </div>
            </div>
          </div>
          <p className="mt-6 text-xs leading-relaxed text-ink-60">
            This section summarises internal policy as at 2026 and is not legal advice. Registration details and full
            terms are set out in our service agreement and available on request.
          </p>
        </Container>
      </section>

      {/* ---------------- Leadership ---------------- */}
      <section id="leadership" className={`section-pad bg-paper-dim ${anchor}`}>
        <Container>
          <Eyebrow>Leadership</Eyebrow>
          <Heading>A word from the people responsible.</Heading>
          <div className="mt-10 space-y-6">
            <LeaderMessage message={profileMessage} photo="/images/team/amit-neupane.jpg" />
            <LeaderMessage message={profileMessageMD} photo="/images/team/suman-gautam.jpg" flip />
          </div>
          <Link
            href="/team"
            className="mt-8 inline-flex items-center gap-1.5 text-sm font-semibold text-brass-dark hover:underline"
          >
            Meet the whole team <ArrowRight size={14} />
          </Link>
        </Container>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section id="contact" className={`section-pad relative overflow-hidden bg-ink ${anchor}`}>
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-brass/20 blur-3xl"
        />
        <Container className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div>
            <Eyebrow light>Get in touch</Eyebrow>
            <h2 className="text-3xl leading-[1.1] text-paper sm:text-5xl">
              Your consultation is free.
              <br />
              <em className="text-sky">Your future shouldn&rsquo;t wait.</em>
            </h2>
            <p className="mt-5 max-w-lg text-paper/70">
              Walk into the Banepa office, call, or message on WhatsApp. Students, parents and partner institutions are
              equally welcome.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-3 rounded-2xl border border-paper/10 bg-paper/5 p-4 transition-colors hover:bg-paper/10"
              >
                <Phone size={18} className="shrink-0 text-sky" />
                <span>
                  <span className="mono-label block text-paper/50">Telephone</span>
                  <span className="text-sm text-paper">{siteConfig.phone}</span>
                </span>
              </a>
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-paper/10 bg-paper/5 p-4 transition-colors hover:bg-paper/10"
              >
                <MessageCircle size={18} className="shrink-0 text-sky" />
                <span>
                  <span className="mono-label block text-paper/50">WhatsApp</span>
                  <span className="text-sm text-paper">Message us</span>
                </span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex min-w-0 items-center gap-3 rounded-2xl border border-paper/10 bg-paper/5 p-4 transition-colors hover:bg-paper/10"
              >
                <Mail size={18} className="shrink-0 text-sky" />
                <span className="min-w-0">
                  <span className="mono-label block text-paper/50">Email</span>
                  <span className="block truncate text-sm text-paper">{siteConfig.email}</span>
                </span>
              </a>
              <div className="flex items-center gap-3 rounded-2xl border border-paper/10 bg-paper/5 p-4">
                <MapPin size={18} className="shrink-0 text-sky" />
                <span>
                  <span className="mono-label block text-paper/50">Office</span>
                  <span className="text-sm text-paper">Tindobato Margh, Banepa-8</span>
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-pass border border-dashed border-paper/25 bg-paper/[0.04] p-6 sm:p-8">
            <div className="flex items-baseline justify-between border-b border-paper/15 pb-4">
              <span className="mono-label text-paper/60">What you get</span>
              <span className="font-display text-lg text-sky">Free</span>
            </div>
            <div className="mt-5">
              <CheckList items={profileCtaChecks} light />
            </div>
            <Link href="/contact" className="btn-primary mt-8 w-full">
              Book free consultation <ArrowRight size={16} />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
