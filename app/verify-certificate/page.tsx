'use client';

import { useState, useEffect, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import gsap from 'gsap';
import QRCode from 'qrcode';

interface CertificateRecord {
  code: string;
  name: string;
  course: string;
  duration: string;
  issueDate: string;
}

// ✏️ Yahan apne students ke certificates add karo. Code sirf alphabets ka, "RA" se start.
const CERTIFICATES: CertificateRecord[] = [
  { code: 'RAKQMT', name: 'Ankit Gupta', course: 'Performance Marketing', duration: '12 Weeks', issueDate: '2026-12-09' },
  { code: 'RAZPLW', name: 'Priya Verma', course: 'MERN Stack Development', duration: '20 Weeks', issueDate: '2026-07-15' },
  { code: 'RAHVNC', name: 'Rahul Sharma', course: 'PHP Full Stack Development', duration: '16 Weeks', issueDate: '2026-06-30' },
  { code: 'RAYSGT', name: 'Neha Gupta', course: 'Digital Marketing', duration: '12 Weeks', issueDate: '2026-09-05' },
];

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

const loadImage = (src: string) =>
  new Promise<HTMLImageElement | null>(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });

const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = 'Arial, Helvetica, sans-serif';
const NAVY = '#0B1F4B';
const GOLD_TEXT = '#9A6B1C';

const fitFont = (
  ctx: CanvasRenderingContext2D,
  text: string,
  weight: string,
  family: string,
  maxSize: number,
  maxWidth: number
) => {
  let size = maxSize;
  ctx.font = `${weight} ${size}px ${family}`;
  while (ctx.measureText(text).width > maxWidth && size > 20) {
    size -= 2;
    ctx.font = `${weight} ${size}px ${family}`;
  }
  return size;
};

const drawContain = (
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number
) => {
  const ratio = Math.min(w / img.width, h / img.height);
  const dw = img.width * ratio;
  const dh = img.height * ratio;
  ctx.drawImage(img, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
};

const drawSeal = (ctx: CanvasRenderingContext2D, cx: number, cy: number) => {
  const goldGrad = ctx.createLinearGradient(cx - 130, cy - 130, cx + 130, cy + 180);
  goldGrad.addColorStop(0, '#F7E7A1');
  goldGrad.addColorStop(0.5, '#C99A3F');
  goldGrad.addColorStop(1, '#8F5F18');

  // Ribbons
  ctx.fillStyle = goldGrad;
  ctx.beginPath();
  ctx.moveTo(cx - 75, cy + 80);
  ctx.lineTo(cx - 125, cy + 175);
  ctx.lineTo(cx - 60, cy + 150);
  ctx.lineTo(cx - 10, cy + 180);
  ctx.lineTo(cx + 5, cy + 90);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(cx + 75, cy + 80);
  ctx.lineTo(cx + 125, cy + 175);
  ctx.lineTo(cx + 60, cy + 150);
  ctx.lineTo(cx + 10, cy + 180);
  ctx.lineTo(cx - 5, cy + 90);
  ctx.closePath();
  ctx.fill();

  // Scalloped edge
  const steps = 56;
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const rad = i % 2 === 0 ? 142 : 130;
    const x = cx + Math.cos(a) * rad;
    const y = cy + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = goldGrad;
  ctx.fill();

  // Inner disc
  ctx.beginPath();
  ctx.arc(cx, cy, 112, 0, Math.PI * 2);
  ctx.fillStyle = '#B98630';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(cx, cy, 100, 0, Math.PI * 2);
  if (typeof ctx.createConicGradient === 'function') {
    const conic = ctx.createConicGradient(0, cx, cy);
    conic.addColorStop(0, '#F8E9A8');
    conic.addColorStop(0.25, '#A8741F');
    conic.addColorStop(0.5, '#F8E9A8');
    conic.addColorStop(0.75, '#C99A4B');
    conic.addColorStop(1, '#F8E9A8');
    ctx.fillStyle = conic;
  } else {
    const radial = ctx.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, 100);
    radial.addColorStop(0, '#F8E9A8');
    radial.addColorStop(1, '#A8741F');
    ctx.fillStyle = radial;
  }
  ctx.fill();
};

interface Assets {
  logo: HTMLImageElement | null;
  sig1: HTMLImageElement | null;
  sig2: HTMLImageElement | null;
  qr: HTMLImageElement | null;
}

const drawCertificate = (canvas: HTMLCanvasElement, cert: CertificateRecord, assets: Assets) => {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const W = 2000;
  const H = 1414;
  canvas.width = W;
  canvas.height = H;
  ctx.clearRect(0, 0, W, H);

  // ===== Background: blue top / gold bottom =====
  const blue = ctx.createLinearGradient(0, 0, W, 0);
  blue.addColorStop(0, '#0F3A7D');
  blue.addColorStop(0.35, '#0F3A7D');
  blue.addColorStop(1, '#061A40');
  ctx.fillStyle = blue;
  ctx.fillRect(0, 0, W, H / 2);

  const goldBg = ctx.createLinearGradient(0, H / 2, W, H);
  goldBg.addColorStop(0, '#B38A2E');
  goldBg.addColorStop(0.5, '#EBD186');
  goldBg.addColorStop(1, '#8D5E1A');
  ctx.fillStyle = goldBg;
  ctx.fillRect(0, H / 2, W, H / 2);

  // ===== White panel =====
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(58, 66, W - 116, H - 132);

  // ===== Gold borders =====
  const borderGold = ctx.createLinearGradient(0, 0, W, 0);
  borderGold.addColorStop(0, '#B5832A');
  borderGold.addColorStop(0.5, '#E9CF85');
  borderGold.addColorStop(1, '#B5832A');
  ctx.strokeStyle = borderGold;
  ctx.lineWidth = 3;
  ctx.strokeRect(78, 82, W - 156, H - 164);
  ctx.lineWidth = 6;
  ctx.strokeRect(100, 105, W - 200, H - 210);

  // Corner ornaments
  const corners: [number, number, number][] = [
    [100, 105, 0],
    [W - 100, 105, Math.PI / 2],
    [W - 100, H - 105, Math.PI],
    [100, H - 105, (3 * Math.PI) / 2],
  ];
  corners.forEach(([x, y, start]) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, 62, start, start + Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, 62, start, start + Math.PI / 2);
    ctx.lineWidth = 5;
    ctx.strokeStyle = borderGold;
    ctx.stroke();
  });

  ctx.textAlign = 'center';

  // ===== Logo (top-left) =====
  if (assets.logo) drawContain(ctx, assets.logo, 190, 150, 220, 200);
  ctx.fillStyle = GOLD_TEXT;
  ctx.font = `600 48px ${SERIF}`;
  ctx.fillText('ROYALFINITY', 300, 385);
  ctx.font = `500 24px ${SERIF}`;
  ctx.fillText('A C A D E M Y', 300, 418);

  // ===== Title =====
  ctx.fillStyle = NAVY;
  fitFont(ctx, 'CERTIFICATE', 'bold', SERIF, 170, 900);
  ctx.fillText('CERTIFICATE', 1000, 325);

  ctx.fillStyle = GOLD_TEXT;
  fitFont(ctx, 'OF ACHIEVEMENT', 'bold', SERIF, 84, 640);
  ctx.fillText('OF ACHIEVEMENT', 1000, 418);

  // ===== QR (top-right) =====
  if (assets.qr) {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(1540, 168, 306, 306);
    ctx.drawImage(assets.qr, 1548, 175, 290, 290);
  }

  // ===== Presented to =====
  ctx.fillStyle = GOLD_TEXT;
  ctx.font = `bold 46px ${SERIF}`;
  ctx.fillText('This certificate is proudly presented to', 1000, 525);

  // ===== Name =====
  const studentName = cert.name.toUpperCase();
  ctx.fillStyle = NAVY;
  fitFont(ctx, studentName, 'bold', SERIF, 120, 1450);
  ctx.fillText(studentName, 1000, 660);

  // Divider
  ctx.strokeStyle = borderGold;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(268, 716);
  ctx.lineTo(1732, 716);
  ctx.stroke();

  // ===== Course text =====
  ctx.fillStyle = GOLD_TEXT;
  const line1 = `For successfully completing the ${cert.course} at Royalfinity Academy`;
  fitFont(ctx, line1, 'bold', SERIF, 50, 1540);
  ctx.fillText(line1, 1000, 785);
  const line2 = 'with dedication, consistency, and excellent performance.';
  fitFont(ctx, line2, 'bold', SERIF, 50, 1540);
  ctx.fillText(line2, 1000, 852);

  // ===== Signatures =====
  ctx.strokeStyle = '#B5832A';
  ctx.lineWidth = 4;
  [[295, 705], [1295, 1705]].forEach(([x1, x2]) => {
    ctx.beginPath();
    ctx.moveTo(x1, 1040);
    ctx.lineTo(x2, 1040);
    ctx.stroke();
  });

  const signatures: { img: HTMLImageElement | null; cx: number; fallback: string }[] = [
    { img: assets.sig1, cx: 500, fallback: 'Bhumika' },
    { img: assets.sig2, cx: 1500, fallback: 'Lavish' },
  ];
  signatures.forEach(({ img, cx, fallback }) => {
    if (img) {
      drawContain(ctx, img, cx - 170, 895, 340, 140);
    } else {
      ctx.fillStyle = '#1E1B8C';
      ctx.font = `italic 64px "Brush Script MT", "Segoe Script", cursive`;
      ctx.fillText(fallback, cx, 1015);
    }
  });

  ctx.fillStyle = GOLD_TEXT;
  ctx.font = `bold 42px ${SERIF}`;
  ctx.fillText('BHUMIKA GANDHI', 500, 1090);
  ctx.fillText('Lavish Sachdeva', 1500, 1090);

  ctx.fillStyle = '#111111';
  ctx.font = `400 38px ${SERIF}`;
  ctx.fillText('Founder & CEO', 500, 1136);
  ctx.fillText('CO-Founder & CTO', 1500, 1136);

  // ===== Seal =====
  drawSeal(ctx, 1000, 1050);

  // ===== Certificate code =====
  ctx.fillStyle = '#111111';
  ctx.font = `bold 40px ${SANS}`;
  ctx.fillText(`CERTIFICATE CODE: ${cert.code}`, 1000, 1285);
};

function VerifyContent() {
  const searchParams = useSearchParams();
  const [code, setCode] = useState('');
  const [result, setResult] = useState<CertificateRecord | null>(null);
  const [searched, setSearched] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const runVerify = (raw: string) => {
    const cleaned = raw.toUpperCase().replace(/[^A-Z]/g, '');
    const found = CERTIFICATES.find(c => c.code === cleaned) || null;
    setResult(found);
    setSearched(true);
  };

  // Auto-verify when opened from QR / link: /verify-certificate?code=RAKQMT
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

  // Draw certificate whenever a valid result is found
  useEffect(() => {
    if (!result) return;
    let cancelled = false;

    (async () => {
      const verifyUrl = `${window.location.origin}/verify-certificate?code=${result.code}`;
      const [logo, sig1, sig2, qr] = await Promise.all([
        loadImage('/images/Royalfinity-Academy-Logo.png'),
        loadImage('/images/sign-bhumika.png'),
        loadImage('/images/sign-lavish.png'),
        QRCode.toDataURL(verifyUrl, { margin: 0, width: 580, errorCorrectionLevel: 'M' })
          .then(loadImage)
          .catch(() => null),
      ]);
      if (!cancelled && canvasRef.current) {
        drawCertificate(canvasRef.current, result, { logo, sig1, sig2, qr });
      }
    })();

    return () => {
      cancelled = true;
    };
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
          Apne certificate par likha hua Certificate Code yahan daalo (ya certificate ka QR scan karo) aur authenticity verify karke certificate download karo.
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
                  <p className="text-xs text-white/50 font-semibold">Ye certificate Royalfinity Academy dwara issue kiya gaya hai.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  { label: 'Student Name', value: result.name },
                  { label: 'Program', value: result.course },
                  { label: 'Duration', value: result.duration },
                  { label: 'Issue Date', value: formatDate(result.issueDate) },
                  { label: 'Certificate Code', value: result.code },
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
