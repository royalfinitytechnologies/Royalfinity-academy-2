'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import gsap from 'gsap';

interface CertificateRecord {
  code: string;
  name: string;
  course: string;
  duration?: string;
  issueDate?: string;
}

// ✏️ Add each student's record here.
// The image path is generated automatically as /certificates/<CODE>.png
// Example: code 'RAKQMT' -> public/certificates/RAKQMT.png
const CERTIFICATES: CertificateRecord[] = [
  { code: 'RAKQMT', name: 'Ankit Gupta', course: 'Performance Marketing', duration: '1 Month', issueDate: '2026-12-09' },
  { code: 'RAZPLW', name: 'Priya Verma', course: 'MERN Stack Development', duration: '20 Weeks', issueDate: '2026-07-15' },
  { code: 'RAHVNC', name: 'Rahul Sharma', course: 'PHP Full Stack Development', duration: '16 Weeks', issueDate: '2026-06-30' },
  { code: 'RAYSGT', name: 'Neha Gupta', course: 'Digital Marketing', duration: '12 Weeks', issueDate: '2026-09-05' },
];

// Bump this number (2 -> 3 -> 4...) whenever you replace certificate images,
// so browsers/CDN stop showing the old cached image.
const CERT_VERSION = '2';

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

function VerifyContent() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState('');
  const [result, setResult] = useState<CertificateRecord | null>(null);
  const [searched, setSearched] = useState(false);

  const runVerify = (raw: string) => {
    const cleaned = raw.toUpperCase().replace(/[^A-Z]/g, '');
    const found = CERTIFICATES.find(c => c.code === cleaned) || null;
    setResult(found);
    setSearched(true);
  };

  // Auto-verify when opened from a link/QR: /verify-certificate?code=RAKQMT
  useEffect(() => {
    const qp = searchParams.get('code');
    if (qp) {
      setCode(qp.toUpperCase());
      runVerify(qp);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    gsap.fromTo(
      '.gsap-verify-title',
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power3.out' }
    );
  }, []);

  useEffect(() => {
    if (searched) {
      gsap.fromTo(
        '.gsap-verify-result',
        { y: 30, opacity: 0, scale: 0.98 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'power3.out' }
      );
    }
  }, [searched, result]);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    runVerify(code);
  };

  // Tell Lenis smooth-scroll about the new page height (result renders dynamically)
  const refreshScroll = () => {
    (window as unknown as { lenis?: { resize: () => void } }).lenis?.resize();
  };

  useEffect(() => {
    refreshScroll();
    const t = setTimeout(refreshScroll, 300);
    return () => clearTimeout(t);
  }, [result, searched]);

  const imgUrl = result ? `/certificates/${result.code}.png?v=${CERT_VERSION}` : '';

  const details = result
    ? [
        { label: 'Student Name', value: result.name },
        { label: 'Program', value: result.course },
        ...(result.duration ? [{ label: 'Duration', value: result.duration }] : []),
        ...(result.issueDate ? [{ label: 'Issue Date', value: formatDate(result.issueDate) }] : []),
        { label: 'Certificate Code', value: result.code },
      ]
    : [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-8 text-xs text-white/40 tracking-wider">
        <Link href="/" className="hover:text-amber-400 transition-colors">Home</Link>
        <span className="mx-2.5">/</span>
        <span className="text-white/60">Verify Certificate</span>
      </nav>

      {/* Heading */}
      <div className="text-center flex flex-col gap-4 mb-12">
        <span className="gsap-verify-title text-xs font-extrabold uppercase tracking-[0.2em] text-amber-500">
          🎓 Certificate Verification
        </span>
        <h1 className="gsap-verify-title text-4xl sm:text-6xl font-black uppercase tracking-tight leading-tight">
          Verify Your <span className="text-sunset-gradient">Certificate</span>
        </h1>
        <p className="gsap-verify-title text-sm text-white/60 max-w-xl mx-auto leading-relaxed font-medium">
          Enter the Certificate Code printed on your certificate (or scan the QR code on it) to verify its authenticity and download your certificate.
        </p>
      </div>

      {/* Verify Form */}
      <form
        onSubmit={handleVerify}
        className="gsap-verify-title p-6 sm:p-8 rounded-[32px] bg-[#0D0D11]/90 border border-white/10 shadow-2xl flex flex-col sm:flex-row gap-4"
      >
        <input
          type="text"
          value={code}
          onChange={e => setCode(e.target.value.toUpperCase())}
          required
          maxLength={12}
          placeholder="Enter Certificate Code (e.g. RAKQMT)"
          className="flex-1 px-5 py-4 bg-[#131317] border border-white/10 hover:border-white/20 focus:border-amber-500 focus:outline-none rounded-2xl text-sm font-bold tracking-[0.25em] uppercase placeholder:tracking-normal placeholder:normal-case placeholder:font-medium placeholder-white/25 transition-all"
        />
        <button
          type="submit"
          className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500 to-yellow-400 text-black font-black text-xs tracking-widest uppercase shadow-lg shadow-amber-500/10 hover:shadow-amber-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-300 cursor-pointer"
        >
          Verify Now
        </button>
      </form>

      {/* Result */}
      {searched && (
        <div className="gsap-verify-result mt-10">
          {result ? (
            <div className="p-6 sm:p-8 rounded-[32px] bg-[#0D0D11]/90 border border-emerald-500/20 shadow-2xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 text-xl font-bold">
                  ✓
                </div>
                <div>
                  <h2 className="text-lg font-black uppercase tracking-wide text-emerald-400">Certificate Verified</h2>
                  <p className="text-xs text-white/50 font-semibold">This certificate was issued by Royalfinity Academy.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {details.map((item, i) => (
                  <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                    <span className="block text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">{item.label}</span>
                    <span className="text-sm font-extrabold text-white">{item.value}</span>
                  </div>
                ))}
              </div>

              {/* Certificate Image */}
              <div className="rounded-2xl overflow-hidden border border-white/10 bg-white mb-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imgUrl}
                  alt={`Certificate of ${result.name}`}
                  onLoad={refreshScroll}
                  className="w-full h-auto block"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={imgUrl}
                  download={`Royalfinity-Certificate-${result.code}.png`}
                  className="flex-1 text-center py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 text-black font-black text-xs sm:text-sm tracking-widest uppercase shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 hover:scale-[1.01] active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  ⬇️ Download Certificate
                </a>
                <a
                  href={imgUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-xs sm:text-sm tracking-widest uppercase transition-all duration-300"
                >
                  👁️ View Full Size
                </a>
              </div>
            </div>
          ) : (
            <div className="p-8 rounded-[32px] bg-[#0D0D11]/90 border border-rose-500/20 text-center shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400 text-2xl font-bold">
                ✕
              </div>
              <h2 className="text-lg font-black uppercase tracking-wide text-rose-400 mb-2">Certificate Not Found</h2>
              <p className="text-xs text-white/50 font-semibold leading-relaxed max-w-md mx-auto mb-6">
                We couldn&apos;t find this code in our records. Please check the code and try again, or contact us for help.
              </p>
              <a
                href="https://wa.me/919211816999?text=Hello%20Royalfinity%20Academy%2C%20I%20need%20help%20verifying%20my%20certificate."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 hover:text-emerald-300 transition-colors"
              >
                💬 Contact on WhatsApp
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function VerifyCertificate() {
  return (
    <div className="relative w-full min-h-screen bg-[#0A0A0C] text-white overflow-x-hidden pt-28 pb-24">
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-glow-purple pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-glow-amber pointer-events-none -z-10 animate-pulse-slow"></div>

      <Suspense
        fallback={
          <div className="text-center py-20 text-white/50 text-xs uppercase tracking-widest font-bold">
            Loading...
          </div>
        }
      >
        <VerifyContent />
      </Suspense>
    </div>
  );
}
