'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';

interface CertificateRecord {
  code: string;
  name: string;
  course: string;
  duration: string;
  issueDate: string;
}

// ✏️ Yahan apne students ke certificates add karo. Code sirf alphabets ka hai, "RA" se start.
const CERTIFICATES: CertificateRecord[] = [
  { code: 'RAKQMTBN', name: 'Rahul Sharma', course: 'PHP Full Stack Development', duration: '16 Weeks', issueDate: '2026-06-30' },
  { code: 'RAZPLWXD', name: 'Priya Verma', course: 'MERN Stack Development', duration: '20 Weeks', issueDate: '2026-07-15' },
  { code: 'RAHVNCEJ', name: 'Ankit Yadav', course: 'Digital Marketing', duration: '12 Weeks', issueDate: '2026-08-10' },
  { code: 'RAYSGTFK', name: 'Neha Gupta', course: 'Performance Marketing', duration: '12 Weeks', issueDate: '2026-09-05' },
];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

export default function VerifyCertificate() {
  const [code, setCode] = useState('');
  const [result, setResult] = useState<CertificateRecord | null>(null);
  const [searched, setSearched] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    const cleaned = code.toUpperCase().replace(/[^A-Z]/g, '');
    const found = CERTIFICATES.find(c => c.code === cleaned) || null;
    setResult(found);
    setSearched(true);
  };

  // Draw certificate on canvas
  const drawCertificate = (cert: CertificateRecord, logo: HTMLImageElement | null) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1600;
    const H = 1131;
    canvas.width = W;
    canvas.height = H;

    // Background
    ctx.fillStyle = '#FFFDF6';
    ctx.fillRect(0, 0, W, H);

    // Gold gradient
    const gold = ctx.createLinearGradient(0, 0, W, H);
    gold.addColorStop(0, '#B8860B');
    gold.addColorStop(0.5, '#EAB308');
    gold.addColorStop(1, '#A16207');

    // Borders
    ctx.strokeStyle = gold;
    ctx.lineWidth = 14;
    ctx.strokeRect(40, 40, W - 80, H - 80);
    ctx.lineWidth = 3;
    ctx.strokeRect(72, 72, W - 144, H - 144);

    // Corner accents
    ctx.fillStyle = gold;
    [[72, 72], [W - 72, 72], [72, H - 72], [W - 72, H - 72]].forEach(([x, y]) => {
      ctx.beginPath();
      ctx.arc(x, y, 14, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.textAlign = 'center';

    // Logo
    if (logo) {
      const size = 110;
      ctx.drawImage(logo, W / 2 - size / 2, 110, size, size);
    }

    // Academy name
    ctx.fillStyle = '#0A0A0C';
    ctx.font = '800 38px Arial, sans-serif';
    ctx.fillText('ROYALFINITY ACADEMY', W / 2, 270);
    ctx.fillStyle = '#6B7280';
    ctx.font = '600 18px Arial, sans-serif';
    ctx.fillText('F A R I D A B A D  •  H A R Y A N A', W / 2, 300);

    // Title
    ctx.fillStyle = gold;
    ctx.font = 'bold 76px Georgia, serif';
    ctx.fillText('CERTIFICATE', W / 2, 400);
    ctx.fillStyle = '#0A0A0C';
    ctx.font = '600 26px Arial, sans-serif';
    ctx.fillText('O F   C O M P L E T I O N', W / 2, 445);

    // Body
    ctx.fillStyle = '#4B5563';
    ctx.font = 'italic 28px Georgia, serif';
    ctx.fillText('This is to certify that', W / 2, 525);

    // Name (auto-fit)
    let fontSize = 84;
    ctx.font = `bold ${fontSize}px Georgia, serif`;
    while (ctx.measureText(cert.name).width > W - 320 && fontSize > 40) {
      fontSize -= 4;
      ctx.font = `bold ${fontSize}px Georgia, serif`;
    }
    ctx.fillStyle = '#0A0A0C';
    ctx.fillText(cert.name, W / 2, 625);

    // Underline
    ctx.strokeStyle = gold;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 330, 650);
    ctx.lineTo(W / 2 + 330, 650);
    ctx.stroke();

    ctx.fillStyle = '#4B5563';
    ctx.font = 'italic 28px Georgia, serif';
    ctx.fillText('has successfully completed the professional program in', W / 2, 715);

    ctx.fillStyle = '#A16207';
    ctx.font = 'bold 50px Georgia, serif';
    ctx.fillText(cert.course, W / 2, 785);

    ctx.fillStyle = '#4B5563';
    ctx.font = '600 24px Arial, sans-serif';
    ctx.fillText(`Duration: ${cert.duration}   •   Issued on: ${formatDate(cert.issueDate)}`, W / 2, 840);

    // Signatures
    const sigY = 960;
    ctx.strokeStyle = '#9CA3AF';
    ctx.lineWidth = 2;
    [[330, 'Bhumika Gandhi', 'Founder'], [W - 330, 'Lavish Sachdeva', 'Co-Founder']].forEach(([x, name, role]) => {
      const cx = x as number;
      ctx.beginPath();
      ctx.moveTo(cx - 140, sigY);
      ctx.lineTo(cx + 140, sigY);
      ctx.stroke();
      ctx.fillStyle = '#0A0A0C';
      ctx.font = 'bold 24px Georgia, serif';
      ctx.fillText(name as string, cx, sigY + 34);
      ctx.fillStyle = '#6B7280';
      ctx.font = '600 16px Arial, sans-serif';
      ctx.fillText(role as string, cx, sigY + 58);
    });

    // Certificate ID + verify note
    ctx.fillStyle = '#0A0A0C';
    ctx.font = 'bold 24px "Courier New", monospace';
    ctx.fillText(`Certificate ID: ${cert.code}`, W / 2, 985);
    ctx.fillStyle = '#6B7280';
    ctx.font = '600 16px Arial, sans-serif';
    ctx.fillText('Verify at royalfinityacademy.com/verify-certificate', W / 2, 1015);
  };

  useEffect(() => {
    if (!result) return;
    const img = new Image();
    img.onload = () => drawCertificate(result, img);
    img.onerror = () => drawCertificate(result, null);
    img.src = '/images/Royalfinity-Academy-Logo.png';
  }, [result]);

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas || !result) return;
    canvas.toBlob(blob => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Royalfinity-Certificate-${result.code}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 'image/png');
  };

  return (
    <div className="relative w-full min-h-screen bg-[#0A0A0C] text-white overflow-x-hidden pt-28 pb-24">
      <div className="absolute top-20 left-10 w-[500px] h-[500px] bg-glow-purple pointer-events-none -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-20 right-10 w-[500px] h-[500px] bg-glow-amber pointer-events-none -z-10 animate-pulse-slow"></div>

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
            Apne certificate par likha hua unique ID code yahan daalo aur authenticity verify karke certificate download karo.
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
            placeholder="Enter Certificate Code (e.g. RAXXXXXX)"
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
                    <p className="text-xs text-white/50 font-semibold">Ye certificate Royalfinity Academy dwara issue kiya gaya hai.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  {[
                    { label: 'Student Name', value: result.name },
                    { label: 'Program', value: result.course },
                    { label: 'Duration', value: result.duration },
                    { label: 'Issue Date', value: formatDate(result.issueDate) },
                    { label: 'Certificate ID', value: result.code },
                  ].map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-white/[0.02] border border-white/5">
                      <span className="block text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">{item.label}</span>
                      <span className="text-sm font-extrabold text-white">{item.value}</span>
                    </div>
                  ))}
                </div>

                {/* Certificate Preview */}
                <div className="rounded-2xl overflow-hidden border border-white/10 bg-white mb-6">
                  <canvas ref={canvasRef} className="w-full h-auto block" />
                </div>

                <button
                  onClick={handleDownload}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-400 text-black font-black text-xs sm:text-sm tracking-widest uppercase shadow-lg shadow-orange-500/10 hover:shadow-orange-500/25 hover:scale-[1.01] active:scale-95 transition-all duration-300 cursor-pointer"
                >
                  ⬇️ Download Certificate
                </button>
              </div>
            ) : (
              <div className="p-8 rounded-[32px] bg-[#0D0D11]/90 border border-rose-500/20 text-center shadow-2xl">
                <div className="w-14 h-14 rounded-2xl bg-rose-500/15 border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400 text-2xl font-bold">
                  ✕
                </div>
                <h2 className="text-lg font-black uppercase tracking-wide text-rose-400 mb-2">Certificate Not Found</h2>
                <p className="text-xs text-white/50 font-semibold leading-relaxed max-w-md mx-auto mb-6">
                  Ye code hamare records mein nahi mila. Code dobara check karo ya help ke liye contact karo.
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
    </div>
  );
}
