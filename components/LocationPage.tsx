import Link from 'next/link';

export type LocationContent = {
  hero: { title: string; paragraphs: string[]; primaryCta: string; secondaryCta: string };
  about: { heading: string; paragraphs: string[]; listIntro: string; list: string[] };
  courses: { heading: string; items: { title: string; desc: string; href: string }[] };
  training: { heading: string; paragraphs: string[]; listIntro: string; list: string[]; closing?: string };
  campus: { heading: string; paragraphs: string[]; photos: { src: string; caption: string }[] };
  testimonials: { heading: string; intro?: string; items: { quote: string; name: string; course: string }[] };
  location: {
    heading: string;
    paragraphs: string[];
    branch?: { name: string; label: string };
    address: string;
    phone: string;
    websiteText: string;
    mapEmbedUrl: string;
    mapLink?: { text: string; url: string };
    labels: boolean;
  };
  faq: { heading: string; items: { q: string; a: string }[] };
  finalCta: { heading: string; paragraphs: string[]; button: string };
};

const TEL = 'tel:+919211816999';
const WEBSITE = 'https://royalfinityacademy.com/';

const wrap = 'max-w-7xl mx-auto px-4 sm:px-6 lg:px-8';
const h2 = 'text-2xl sm:text-4xl font-black uppercase tracking-wide leading-tight mb-6';
const text = 'text-sm sm:text-base leading-relaxed font-medium mb-4';
const primaryBtn =
  'px-8 py-4 rounded-full bg-gradient-to-r from-amber-500 to-yellow-400 text-black text-center font-extrabold text-xs uppercase tracking-widest hover:scale-105 transition-all';
const secondaryBtn =
  'px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-center font-bold text-xs uppercase tracking-widest transition-all';

function CheckList({ items, className }: { items: string[]; className: string }) {
  return (
    <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 items-start rounded-2xl border p-4 text-sm font-semibold ${className}`}>
          <span className="text-amber-500">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function LocationPage({ content }: { content: LocationContent }) {
  const { hero, about, courses, training, campus, testimonials, location, faq, finalCta } = content;
  const photos = campus.photos.filter((p) => p.src);
  const showTestimonials = testimonials.intro || testimonials.items.length > 0;

  return (
    <div className="relative w-full min-h-screen bg-[#0A0A0C] text-white overflow-hidden">
      {/* 1. Hero */}
      <section className="w-full py-24 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight leading-tight mb-6">{hero.title}</h1>
          {hero.paragraphs.map((p) => (
            <p key={p} className={`${text} text-white/70`}>{p}</p>
          ))}
          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <Link href="/courses" className={primaryBtn}>{hero.primaryCta}</Link>
            <Link href="/contact" className={secondaryBtn}>{hero.secondaryCta}</Link>
          </div>
        </div>
      </section>

      {/* 2. About */}
      <section className="w-full py-20 lg:py-28 bg-white text-slate-900">
        <div className={wrap}>
          <h2 className={h2}>{about.heading}</h2>
          {about.paragraphs.map((p) => (
            <p key={p} className={`${text} text-slate-600`}>{p}</p>
          ))}
          <p className={`${text} text-slate-900 font-bold mt-6`}>{about.listIntro}</p>
          <CheckList items={about.list} className="border-slate-200 text-slate-700" />
        </div>
      </section>

      {/* 3. Courses */}
      <section className="w-full py-20 lg:py-28 bg-[#050507]">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>{courses.heading}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
            {courses.items.map((c) => (
              <Link key={c.title} href={c.href} className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:border-amber-500/30 transition-all group">
                <h3 className="text-xl font-black uppercase mb-3 group-hover:text-amber-400 transition-colors">{c.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{c.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Practical training */}
      <section className="w-full py-20 lg:py-28">
        <div className={wrap}>
          <h2 className={h2}>{training.heading}</h2>
          {training.paragraphs.map((p) => (
            <p key={p} className={`${text} text-white/60`}>{p}</p>
          ))}
          <p className={`${text} font-bold mt-6`}>{training.listIntro}</p>
          <CheckList items={training.list} className="border-white/5 bg-white/[0.02] text-white/70" />
          {training.closing && <p className={`${text} text-white/60 mt-6`}>{training.closing}</p>}
        </div>
      </section>

      {/* 5. Campus */}
      <section className="w-full py-20 lg:py-28 bg-[#050507]">
        <div className={`${wrap} text-center`}>
          <h2 className={h2}>{campus.heading}</h2>
          {campus.paragraphs.map((p) => (
            <p key={p} className={`${text} text-white/60 max-w-2xl mx-auto`}>{p}</p>
          ))}
          {photos.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
              {photos.map((photo) => (
                <figure key={photo.caption} className="rounded-3xl overflow-hidden border border-white/10">
                  <img src={photo.src} alt={photo.caption} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                  <figcaption className="p-4 text-xs font-bold uppercase tracking-widest text-white/70">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Testimonials */}
      {showTestimonials && (
        <section className="w-full py-20 lg:py-28">
          <div className={`${wrap} text-center`}>
            <h2 className={h2}>{testimonials.heading}</h2>
            {testimonials.intro && <p className={`${text} text-white/60`}>{testimonials.intro}</p>}
            {testimonials.items.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                {testimonials.items.map((t) => (
                  <blockquote key={t.name} className="p-8 rounded-3xl border border-white/5 bg-white/[0.02] text-left">
                    <p className="text-sm text-white/70 leading-relaxed mb-4">&ldquo;{t.quote}&rdquo;</p>
                    <footer className="text-xs font-extrabold uppercase tracking-widest text-amber-500">— {t.name}, {t.course}</footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Location & contact */}
      <section className="w-full py-20 lg:py-28 bg-white text-slate-900">
        <div className={wrap}>
          <h2 className={h2}>{location.heading}</h2>
          {location.paragraphs.map((p) => (
            <p key={p} className={`${text} text-slate-600`}>{p}</p>
          ))}
          <address className="not-italic mt-8 space-y-2 text-sm sm:text-base font-semibold text-slate-700">
            {location.branch && (
              <>
                <h3 className="text-xl font-black uppercase text-slate-900">{location.branch.name}</h3>
                <p className="font-extrabold text-amber-600">{location.branch.label}</p>
              </>
            )}
            {location.address && <p>{location.labels && <strong>Address: </strong>}{location.address}</p>}
            <p>{location.labels && <strong>Phone: </strong>}<a href={TEL} className="hover:text-amber-600">{location.phone}</a></p>
            <p>{location.labels && <strong>Website: </strong>}<a href={WEBSITE} className="break-all hover:text-amber-600">{location.websiteText}</a></p>
          </address>
          {location.mapLink?.url && (
            <a href={location.mapLink.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-4 font-bold text-amber-600 underline">
              {location.mapLink.text}
            </a>
          )}
          {location.mapEmbedUrl && (
            <iframe src={location.mapEmbedUrl} title={location.heading} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="w-full h-[360px] mt-8 rounded-3xl border-0" />
          )}
          <div className="flex gap-6 mt-8 text-xs font-extrabold uppercase tracking-widest">
            <Link href="/about" className="hover:text-amber-600">About Us</Link>
            <Link href="/contact" className="hover:text-amber-600">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="w-full py-20 lg:py-28 bg-[#050507]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`${h2} text-center`}>{faq.heading}</h2>
          <div className="space-y-4 mt-10">
            {faq.items.map((item) => (
              <details key={item.q} className="group rounded-3xl border border-white/5 bg-white/[0.02]">
                <summary className="p-6 flex justify-between gap-4 cursor-pointer list-none text-sm font-extrabold">
                  <span>{item.q}</span>
                  <span className="text-amber-500 group-open:rotate-45 transition-transform">＋</span>
                </summary>
                <p className="px-6 pb-6 text-sm text-white/60 leading-relaxed">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="w-full py-24 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
          <h2 className={h2}>{finalCta.heading}</h2>
          {finalCta.paragraphs.map((p) => (
            <p key={p} className={`${text} text-white/60`}>{p}</p>
          ))}
          <a href={TEL} className={`${primaryBtn} mt-6`}>{finalCta.button}</a>
        </div>
      </section>
    </div>
  );
}
