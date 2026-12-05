import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  Mail,
  FileText,
  Image,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Factory,
  Utensils,
  Cpu,
  Car,
  Truck,
  Search,
  ClipboardCheck,
  BarChart3,
  Award,
  History,
  Sliders,
  ChevronDown,
  Menu,
  X,
  Layers,
  Sparkles,
  Lock,
  Eye,
  Check,
  Building2,
  Package,
} from 'lucide-react';

const PHOTO_INSPECTIONS = [
  {
    id: 'metal',
    label: 'Stamped Aluminum Housing',
    batch: 'Batch #A-4920 • Line 3',
    finding: 'Surface defect detected',
    detail: 'Hairline stress scratch (14mm) along upper flange edge — exceeds 0.2mm tolerance.',
    action: 'Auto-quarantined 18 units • Press #3 roller calibration flagged',
    confidence: '99.4% Match',
    zoneLabel: 'Upper Flange Zone B2',
    boxPosition: 'top-8 left-10 w-36 h-20',
  },
  {
    id: 'food',
    label: 'Vacuum-Sealed Food Pouch',
    batch: 'Lot #F-1108 • Packaging Line 1',
    finding: 'Surface defect detected',
    detail: 'Incomplete heat-seal crease & micro-wrinkle on top seam — freshness risk.',
    action: 'Line 1 sealer temperature check triggered • Zero compromised packs shipped',
    confidence: '99.1% Match',
    zoneLabel: 'Top Heat-Seal Margin',
    boxPosition: 'top-5 left-6 right-6 h-12',
  },
  {
    id: 'electronics',
    label: 'Circuit Board Assembly',
    batch: 'Run #E-7741 • SMT Station 4',
    finding: 'Surface defect detected',
    detail: 'Cold solder bridge & flux residue between pins 14 and 15.',
    action: 'Station 4 reflow profile adjusted • Sent to rework bench automatically',
    confidence: '99.7% Match',
    zoneLabel: 'Connector Pin Array J4',
    boxPosition: 'bottom-7 right-8 w-40 h-20',
  },
  {
    id: 'automotive',
    label: 'Precision Brake Rotor',
    batch: 'Cast #M-3309 • Foundry Bay 2',
    finding: 'Surface defect detected',
    detail: 'Micro-pitting cluster on outer friction ring — fails supplier zero-defect standard.',
    action: 'Supplier Lot #88 held at receiving dock • Supplier scorecard updated',
    confidence: '99.5% Match',
    zoneLabel: 'Outer Friction Track',
    boxPosition: 'top-10 right-12 w-32 h-24',
  },
];

const TREND_ALERTS = [
  {
    id: 'spike-37',
    title: 'Surface Scratches Up +37% Over Last 4 Weeks',
    inspectionsScanned: '4,000 inspections analyzed',
    affectedLine: 'Production Line #3 — Evening Shift',
    rootCause: 'Worn guide rail roller on Station 2 + raw coil batch from Vendor #14',
    savedImpact: 'Prevented $68,000 customer return before shipment',
    weeklyBars: [12, 15, 19, 28, 37],
  },
  {
    id: 'seal-24',
    title: 'Packaging Seal Wrinkles Up +24% This Month',
    inspectionsScanned: '6,250 packaging checks analyzed',
    affectedLine: 'High-Speed Filler Line #1',
    rootCause: 'Film tension drift occurring after 4 continuous hours of operation',
    savedImpact: 'Eliminated 1,400 wasted cartons in 48 hours',
    weeklyBars: [9, 10, 14, 18, 24],
  },
  {
    id: 'supplier-41',
    title: 'Incoming Component Variance Up +41% From Supplier B',
    inspectionsScanned: '2,890 receiving reports analyzed',
    affectedLine: 'Receiving Dock & Final Assembly Bay 4',
    rootCause: 'Dimensional tolerance drift on incoming aluminum brackets',
    savedImpact: 'Blocked defective supplier batch prior to assembly',
    weeklyBars: [8, 11, 16, 29, 41],
  },
];

const SECTORS = [
  {
    icon: Factory,
    name: 'Manufacturing',
    headline: 'Eliminate scrap, rework, and surprise line stoppages across every plant.',
    bullet1: 'Spot surface scratches, dents, and misalignments from floor photos instantly',
    bullet2: 'Trace recurring defect spikes straight to the exact machine or shift',
    stat: 'Up to 64% Less Scrap',
  },
  {
    icon: Utensils,
    name: 'Food Production',
    headline: 'Protect brand safety with instant packaging checks and audit-ready lot records.',
    bullet1: 'Catch seal defects, label errors, and damaged packaging before pallets ship',
    bullet2: 'Pull complete batch inspection trails in 3 seconds during safety audits',
    stat: '100% Audit Readiness',
  },
  {
    icon: Cpu,
    name: 'Electronics',
    headline: 'Catch microscopic assembly flaws before boards enter final housing.',
    bullet1: 'Analyze close-up board photos for missing parts, bridges, and surface marks',
    bullet2: 'Track component defect rates across every contract supplier automatically',
    stat: '99.6% Escape Prevention',
  },
  {
    icon: Car,
    name: 'Automotive Suppliers',
    headline: 'Meet strict zero-defect buyer mandates without drowning in paperwork.',
    bullet1: 'Unify inspection logs, part photos, and corrective actions in one place',
    bullet2: 'Prove root-cause resolution to OEM auditors with complete timestamped trails',
    stat: 'Zero Rejected Shipments',
  },
  {
    icon: Truck,
    name: 'Logistics & Warehousing',
    headline: 'Verify incoming and outgoing freight condition with photo-backed proof.',
    bullet1: 'Flag crushed cartons, moisture damage, and mislabeled pallets at the dock',
    bullet2: 'Hold carriers and suppliers accountable with instant visual defect reports',
    stat: '78% Fewer Damage Claims',
  },
];

const CAPABILITIES = [
  {
    icon: Camera,
    title: 'Automatic Photo Analysis',
    desc: 'Inspectors snap a photo on any phone or line camera. Wanteli spots surface defects immediately and attaches the finding to the batch.',
  },
  {
    icon: TrendingUp,
    title: 'Root-Cause & Trend Detection',
    desc: 'Scans thousands of past inspections to warn you when a defect climbs 37%—pinpointing the exact production line, shift, or material lot.',
  },
  {
    icon: ClipboardCheck,
    title: 'Inspection Management',
    desc: 'Replaces clipboards and messy spreadsheets with fast, guided digital checklists for incoming, in-process, and final shipments.',
  },
  {
    icon: AlertTriangle,
    title: 'End-to-End Defect Tracking',
    desc: 'Every flaw is logged with photos, severity tags, batch numbers, and assigned owners until verified fixed.',
  },
  {
    icon: Layers,
    title: 'Corrective-Action Workflows',
    desc: 'Turns every repeat defect into a clear step-by-step fix plan with due dates, reminders, and sign-off verification.',
  },
  {
    icon: BarChart3,
    title: 'Live Quality Dashboards',
    desc: 'Gives plant managers and executives an instant view of pass rates, top defects, and line performance across every facility.',
  },
  {
    icon: FileText,
    title: 'Central Document Management',
    desc: 'Stores SOPs, calibration certificates, PDF lab results, and customer specs in one organized, searchable vault.',
  },
  {
    icon: Award,
    title: 'Supplier Quality Scorecards',
    desc: 'Ranks every vendor automatically based on incoming inspection pass rates, defect trends, and corrective response speed.',
  },
  {
    icon: History,
    title: 'Tamper-Proof Audit Trails',
    desc: 'Records who inspected what, when it happened, and every approval made—making customer and regulatory audits effortless.',
  },
  {
    icon: FileSpreadsheet,
    title: 'One-Click Quality Reports',
    desc: 'Generates clean, executive-ready quality summaries and customer compliance packets in seconds instead of hours.',
  },
];

const FAQS = [
  {
    q: 'Do our floor inspectors need technical training to use Wanteli?',
    a: 'Not at all. If an inspector can take a photo with a phone or tablet and tap a checklist, they can use Wanteli on day one. Everything is written in clear, everyday production language.',
  },
  {
    q: 'What happens to all our existing spreadsheets, PDFs, and email reports?',
    a: 'You can upload your historical inspection spreadsheets, PDF certificates, and floor photos straight into Wanteli. Our system organizes them automatically and immediately starts uncovering defect patterns across your past records.',
  },
  {
    q: 'How does the photo defect check work on real production lines?',
    a: 'Inspectors upload photos from a phone, tablet, or existing workstation camera. Wanteli highlights visual flaws—such as "Surface defect detected"—logs the exact batch and line, and alerts supervisors right away.',
  },
  {
    q: 'How do we join private testing?',
    a: 'Enter your work email in either early-access form on this page. Our team will reach out to set up a private pilot workspace tailored to your products, inspection checklists, and facilities.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Interactive Photo Inspector State
  const [selectedPhotoId, setSelectedPhotoId] = useState('metal');
  const [isScanningPhoto, setIsScanningPhoto] = useState(false);

  // Interactive 4,000-Inspection Trend Tracer State
  const [selectedTrendIndex, setSelectedTrendIndex] = useState(0);
  const [capaTriggered, setCapaTriggered] = useState(false);

  // Sector Tabs State
  const [activeSectorIndex, setActiveSectorIndex] = useState(0);

  // Role Perspective Switcher ('inspector' | 'director')
  const [perspective, setPerspective] = useState('director');

  // Cost of Poor Quality Calculator State
  const [monthlyUnits, setMonthlyUnits] = useState(45000);
  const [defectRatePercent, setDefectRatePercent] = useState(3.2);
  const [costPerDefect, setCostPerDefect] = useState(38);

  // FAQ State
  const [openFaq, setOpenFaq] = useState(0);

  // Early Access Form States
  const [heroEmail, setHeroEmail] = useState('');
  const [heroSubmitted, setHeroSubmitted] = useState(false);
  const [heroError, setHeroError] = useState('');

  const [pilotEmail, setPilotEmail] = useState('');
  const [pilotCompany, setPilotCompany] = useState('');
  const [pilotIndustry, setPilotIndustry] = useState('Manufacturing');
  const [pilotSubmitted, setPilotSubmitted] = useState(false);
  const [pilotError, setPilotError] = useState('');

  const currentPhoto =
    PHOTO_INSPECTIONS.find((p) => p.id === selectedPhotoId) || PHOTO_INSPECTIONS[0];
  const currentTrend = TREND_ALERTS[selectedTrendIndex];

  const handleSelectPhoto = (id) => {
    setIsScanningPhoto(true);
    setSelectedPhotoId(id);
    setTimeout(() => setIsScanningPhoto(false), 380);
  };

  const handleSelectTrend = (idx) => {
    setSelectedTrendIndex(idx);
    setCapaTriggered(false);
  };

  // Savings Calculations
  const annualDefectiveUnits = Math.round(monthlyUnits * 12 * (defectRatePercent / 100));
  const currentAnnualLoss = annualDefectiveUnits * costPerDefect;
  const projectedAnnualSavings = Math.round(currentAnnualLoss * 0.62);
  const preventedCustomerEscapes = Math.round(annualDefectiveUnits * 0.18);

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleHeroSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(heroEmail)) {
      setHeroError('Please enter a valid work email address.');
      return;
    }
    setHeroError('');
    setHeroSubmitted(true);
  };

  const handlePilotSubmit = (e) => {
    e.preventDefault();
    if (!isValidEmail(pilotEmail)) {
      setPilotError('Please enter a valid work email address.');
      return;
    }
    setPilotError('');
    setPilotSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-stone-50 text-zinc-900 font-sans">
      {/* =====================================================================
          STICKY TOP PRECISION HEADER
      ====================================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          {/* Brand Identity */}
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 text-emerald-400 flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl font-extrabold tracking-tight text-zinc-950">
                Wanteli
              </span>
              <span className="hidden sm:inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-900">
                Private Beta
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-zinc-600">
            <a href="#photo-scanner" className="hover:text-zinc-950 transition">
              Photo Defect Scanner
            </a>
            <a href="#trend-tracer" className="hover:text-zinc-950 transition">
              Defect Trend Radar
            </a>
            <a href="#sectors" className="hover:text-zinc-950 transition">
              Industries
            </a>
            <a href="#features" className="hover:text-zinc-950 transition">
              Capabilities
            </a>
            <a href="#savings" className="hover:text-zinc-950 transition">
              Scrap Calculator
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <a
              href="#early-access"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-bold shadow-sm transition"
            >
              Request Early Access
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-zinc-700 hover:bg-zinc-100"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-b border-zinc-200 px-4 pt-3 pb-6 space-y-3">
            <a
              href="#photo-scanner"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-zinc-700"
            >
              Live Photo Defect Scanner
            </a>
            <a
              href="#trend-tracer"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-zinc-700"
            >
              4,000-Inspection Trend Radar
            </a>
            <a
              href="#sectors"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-zinc-700"
            >
              Industries Served
            </a>
            <a
              href="#features"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-zinc-700"
            >
              All 10 Quality Features
            </a>
            <a
              href="#savings"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 font-semibold text-zinc-700"
            >
              Scrap & Recall Savings Calculator
            </a>
            <a
              href="#early-access"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 rounded-xl bg-emerald-700 text-white font-bold"
            >
              Join Private Testing
            </a>
          </div>
        )}
      </header>

      {/* =====================================================================
          SECTION 1: SPLIT HERO + LIVE INTERACTIVE PHOTO DEFECT SCANNER
      ====================================================================== */}
      <section
        id="photo-scanner"
        className="relative bg-white pt-12 pb-20 lg:pt-20 lg:pb-24 border-b border-zinc-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left 6 Cols: Bold Promise + Hero Email Capture */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs sm:text-sm font-bold">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Zero-Defect Quality Control Powered by Visual Inspection
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-zinc-950 leading-[1.08]">
                Catch Every Surface Flaw Before a Single Bad Unit Ships.
              </h1>

              <p className="text-lg sm:text-xl text-zinc-600 leading-relaxed">
                Stop burying critical quality records inside disconnected spreadsheets, emails,
                and PDF folders. Wanteli inspects uploaded floor photos automatically, flags
                hidden defects in seconds, and traces recurring problems back to the exact
                production line.
              </p>

              {/* Hero Email Capture */}
              <div className="pt-1 max-w-xl">
                {!heroSubmitted ? (
                  <form onSubmit={handleHeroSubmit} className="space-y-2.5">
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        type="email"
                        value={heroEmail}
                        onChange={(e) => setHeroEmail(e.target.value)}
                        placeholder="Enter your business email..."
                        required
                        className="flex-1 px-4 py-3.5 rounded-xl bg-stone-50 border border-zinc-300 text-zinc-950 placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-600 text-base"
                      />
                      <button
                        type="submit"
                        className="px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-base shadow-md transition flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                      >
                        Join Private Testing
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    {heroError && (
                      <p className="text-sm text-rose-600 font-semibold">{heroError}</p>
                    )}
                    <p className="text-xs text-zinc-500 flex flex-wrap items-center gap-x-4 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Works with any phone or
                        line camera
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-600" /> Imports existing Excel &
                        PDF logs
                      </span>
                    </p>
                  </form>
                ) : (
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3.5">
                    <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-extrabold text-emerald-950 text-base">
                        Private Pilot Request Confirmed!
                      </p>
                      <p className="text-sm text-emerald-800 mt-1">
                        Thank you! Our engineering and onboarding specialists will reach out to{' '}
                        <span className="font-bold">{heroEmail}</span> shortly to set up your
                        quality inspection workspace.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* High-Impact Numbers */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-zinc-200 max-w-lg">
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-zinc-950">0.4 sec</p>
                  <p className="text-xs sm:text-sm text-zinc-600 font-medium">
                    Photo defect scan speed
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-emerald-700">100%</p>
                  <p className="text-xs sm:text-sm text-zinc-600 font-medium">
                    Inspection records unified
                  </p>
                </div>
                <div>
                  <p className="text-2xl sm:text-3xl font-extrabold text-rose-600">-64%</p>
                  <p className="text-xs sm:text-sm text-zinc-600 font-medium">
                    Reduction in scrap & returns
                  </p>
                </div>
              </div>
            </div>

            {/* Right 6 Cols: Interactive Visual Inspection Viewport */}
            <div className="lg:col-span-6">
              <div className="bg-zinc-950 text-white rounded-3xl p-5 sm:p-7 shadow-2xl border border-zinc-800">
                <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
                  <div className="flex items-center gap-2">
                    <Camera className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-extrabold uppercase tracking-wider text-zinc-300">
                      Wanteli Visual Inspection Check
                    </span>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {currentPhoto.confidence}
                  </span>
                </div>

                {/* Product Sample Switcher */}
                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400 mb-2">
                    Select an Uploaded Floor Photo to Inspect:
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {PHOTO_INSPECTIONS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectPhoto(item.id)}
                        className={`text-left px-3 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                          selectedPhotoId === item.id
                            ? 'bg-emerald-600 text-white shadow'
                            : 'bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated Inspection Image Canvas with Defect Bounding Box */}
                <div className="mt-4 relative h-52 rounded-2xl bg-gradient-to-br from-zinc-800 via-zinc-900 to-zinc-950 border border-zinc-700 overflow-hidden flex items-center justify-center">
                  {/* Subtle Precision Grid Lines */}
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage:
                        'linear-gradient(to right, #34d399 1px, transparent 1px), linear-gradient(to bottom, #34d399 1px, transparent 1px)',
                      backgroundSize: '28px 28px',
                    }}
                  />

                  {/* Simulated Part Silhouette */}
                  <div className="relative w-4/5 h-32 rounded-xl border-2 border-zinc-600 bg-zinc-800/80 flex items-center justify-center shadow-inner">
                    <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                      {currentPhoto.batch}
                    </span>

                    {/* Highlighted Defect Reticle */}
                    <div
                      className={`absolute ${currentPhoto.boxPosition} rounded-lg border-2 border-rose-500 bg-rose-500/20 flex flex-col justify-between p-1.5 transition-all duration-300 ${
                        isScanningPhoto ? 'scale-95 opacity-40' : 'scale-100 opacity-100'
                      }`}
                    >
                      <span className="text-[10px] font-extrabold bg-rose-600 text-white px-1.5 py-0.5 rounded w-fit">
                        {currentPhoto.finding}
                      </span>
                      <span className="text-[9px] font-bold text-rose-200">
                        {currentPhoto.zoneLabel}
                      </span>
                    </div>
                  </div>

                  {/* Bottom Camera Metadata Bar */}
                  <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-zinc-400">
                    <span>Auto-Scan: Active</span>
                    <span className="text-emerald-400 font-semibold">Saved to Audit Log</span>
                  </div>
                </div>

                {/* Instant Diagnosis & Action Output */}
                <div
                  className={`mt-4 space-y-2.5 transition-opacity duration-200 ${
                    isScanningPhoto ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/35 flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-extrabold text-rose-200">
                        {currentPhoto.finding}
                      </p>
                      <p className="text-xs text-zinc-200 mt-0.5">{currentPhoto.detail}</p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                        Automatic Containment Triggered
                      </p>
                      <p className="text-xs sm:text-sm text-white mt-0.5">
                        {currentPhoto.action}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: FROM 5 SCATTERED FILES TO 1 QUALITY COMMAND CENTER
      ====================================================================== */}
      <section className="py-20 bg-stone-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              End Scattered Quality Blind Spots
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-950">
              Your Quality Truth Is No Longer Trapped in Five Different Places
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-600">
              When quality data lives in disconnected folders, nobody sees a crisis building until a
              customer rejects an entire truckload. Wanteli unifies every source automatically.
            </p>
          </div>

          {/* 5 Scattered Sources -> Unified Center */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            {[
              {
                icon: FileSpreadsheet,
                label: 'Spreadsheets',
                note: 'Shift logs & pass/fail sheets',
              },
              {
                icon: ClipboardCheck,
                label: 'Inspection Reports',
                note: 'Line checks & receiving forms',
              },
              {
                icon: Image,
                label: 'Floor Photographs',
                note: 'Defect snapshots & batch pics',
              },
              {
                icon: Mail,
                label: 'Supplier Emails',
                note: 'Vendor claims & lot updates',
              },
              {
                icon: FileText,
                label: 'PDF Certificates',
                note: 'Lab tests & compliance specs',
              },
            ].map((src) => {
              const Icon = src.icon;
              return (
                <div
                  key={src.label}
                  className="bg-white rounded-2xl p-5 border border-zinc-200 text-center shadow-sm"
                >
                  <div className="w-11 h-11 rounded-xl bg-zinc-100 text-zinc-800 flex items-center justify-center mx-auto mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-zinc-950 text-sm sm:text-base">
                    {src.label}
                  </h3>
                  <p className="text-xs text-zinc-500 mt-1">{src.note}</p>
                </div>
              );
            })}
          </div>

          {/* Unified Output Banner */}
          <div className="bg-emerald-950 text-white rounded-3xl p-7 sm:p-10 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                One Central Quality Workspace
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Every Photo, Lot Number, Supplier Certificate, and Fix Connected in Seconds
              </h3>
              <p className="text-emerald-100/80 text-sm sm:text-base">
                Search any part number or batch ID and see every inspection photo, root-cause
                note, and signed approval on a single screen.
              </p>
            </div>
            <a
              href="#early-access"
              className="px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-sm whitespace-nowrap transition inline-flex items-center gap-2 shrink-0"
            >
              Centralize Your Quality Data
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: INTERACTIVE 4,000-INSPECTION DEFECT TREND & LINE TRACER
      ====================================================================== */}
      <section id="trend-tracer" className="py-20 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600">
              Early-Warning Defect Radar
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-950">
              Spot a 37% Defect Spike Across 4,000 Inspections Before It Becomes a Recall
            </h2>
            <p className="mt-3 text-base sm:text-lg text-zinc-600">
              Human teams cannot manually compare 4,000 inspection logs every week. Wanteli reads
              every record continuously and points straight to the production line causing the
              drift.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left 5 Cols: Trend Alert Selector */}
            <div className="lg:col-span-5 space-y-4">
              {TREND_ALERTS.map((alert, idx) => {
                const isSelected = selectedTrendIndex === idx;
                return (
                  <button
                    key={alert.id}
                    type="button"
                    onClick={() => handleSelectTrend(idx)}
                    className={`w-full text-left p-5 rounded-2xl border transition cursor-pointer ${
                      isSelected
                        ? 'bg-zinc-950 text-white border-zinc-950 shadow-xl'
                        : 'bg-stone-50 text-zinc-900 border-zinc-200 hover:border-emerald-400'
                    }`}
                  >
                    <span
                      className={`text-xs font-extrabold uppercase tracking-wider ${
                        isSelected ? 'text-rose-400' : 'text-rose-600'
                      }`}
                    >
                      {alert.inspectionsScanned}
                    </span>
                    <h3 className="text-lg font-extrabold mt-1">{alert.title}</h3>
                    <p
                      className={`text-xs mt-2 font-semibold ${
                        isSelected ? 'text-emerald-300' : 'text-zinc-600'
                      }`}
                    >
                      Traced to: {alert.affectedLine}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right 7 Cols: Detailed Root-Cause & Corrective Action Card */}
            <div className="lg:col-span-7 bg-stone-50 rounded-3xl p-6 sm:p-9 border border-zinc-200 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-zinc-200">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                    Automatic Pattern Discovery
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-950 mt-1">
                    {currentTrend.title}
                  </h3>
                </div>
                <span className="px-3 py-1.5 rounded-full bg-rose-100 text-rose-800 text-xs font-extrabold">
                  Line Isolated Automatically
                </span>
              </div>

              {/* 5-Week Trend Escalation Bars */}
              <div className="mt-6 bg-white p-5 rounded-2xl border border-zinc-200">
                <div className="flex items-center justify-between text-xs font-bold text-zinc-500 mb-4">
                  <span>4-Week Defect Rate Escalation</span>
                  <span className="text-rose-600 font-extrabold">Spike Flagged Automatically</span>
                </div>
                <div className="grid grid-cols-5 gap-3 items-end h-32">
                  {currentTrend.weeklyBars.map((val, i) => (
                    <div key={i} className="flex flex-col items-center h-full justify-end">
                      <span className="text-xs font-extrabold text-zinc-800 mb-1">+{val}%</span>
                      <div
                        style={{ height: `${Math.min(val * 2.2, 100)}%` }}
                        className={`w-full rounded-t-lg ${
                          i === 4 ? 'bg-rose-600' : 'bg-emerald-700/80'
                        }`}
                      />
                      <span className="text-[11px] font-semibold text-zinc-500 mt-1.5">
                        Wk {i + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Root-Cause Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
                <div className="bg-white p-4 rounded-2xl border border-zinc-200">
                  <p className="text-xs font-extrabold uppercase text-zinc-500">
                    Affected Production Line
                  </p>
                  <p className="text-base font-extrabold text-zinc-950 mt-1">
                    {currentTrend.affectedLine}
                  </p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-zinc-200">
                  <p className="text-xs font-extrabold uppercase text-emerald-700">
                    Financial Impact Protected
                  </p>
                  <p className="text-base font-extrabold text-emerald-900 mt-1">
                    {currentTrend.savedImpact}
                  </p>
                </div>
                <div className="sm:col-span-2 bg-white p-4 rounded-2xl border border-zinc-200">
                  <p className="text-xs font-extrabold uppercase text-zinc-500">
                    Identified Root Cause
                  </p>
                  <p className="text-sm sm:text-base font-bold text-zinc-900 mt-1">
                    {currentTrend.rootCause}
                  </p>
                </div>
              </div>

              {/* 1-Click Corrective Action Trigger */}
              <div className="mt-6">
                {!capaTriggered ? (
                  <button
                    type="button"
                    onClick={() => setCapaTriggered(true)}
                    className="w-full py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-sm transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Launch Corrective-Action Workflow For This Line
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-300 flex items-center gap-3 text-emerald-950 text-sm font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    Corrective Action #CAPA-409 assigned to Line Supervisor with 24-hour verification check!
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: 5-SECTOR QUALITY EXCELLENCE TABS
      ====================================================================== */}
      <section id="sectors" className="py-20 bg-stone-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Built For High-Precision Industries
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-950">
              Tailored Quality Control For Your Production & Supply Chain
            </h2>
          </div>

          {/* Sector Tabs */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-8">
            {SECTORS.map((sector, idx) => {
              const Icon = sector.icon;
              return (
                <button
                  key={sector.name}
                  type="button"
                  onClick={() => setActiveSectorIndex(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                    activeSectorIndex === idx
                      ? 'bg-emerald-800 text-white shadow-md'
                      : 'bg-white text-zinc-700 border border-zinc-200 hover:bg-zinc-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {sector.name}
                </button>
              );
            })}
          </div>

          {/* Active Sector Card */}
          <div className="bg-white rounded-3xl p-7 sm:p-11 border border-zinc-200 shadow-lg grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-900">
                {SECTORS[activeSectorIndex].name} Quality Standard
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 leading-snug">
                {SECTORS[activeSectorIndex].headline}
              </h3>
              <ul className="space-y-2.5 text-zinc-700 text-sm sm:text-base pt-1">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{SECTORS[activeSectorIndex].bullet1}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{SECTORS[activeSectorIndex].bullet2}</span>
                </li>
              </ul>
            </div>
            <div className="lg:col-span-4 bg-emerald-950 text-white rounded-2xl p-6 text-center space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                Verified Floor Result
              </p>
              <p className="text-3xl font-extrabold text-white">
                {SECTORS[activeSectorIndex].stat}
              </p>
              <a
                href="#early-access"
                className="block w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-sm transition"
              >
                Request Industry Pilot
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: FLOOR INSPECTOR VS. QUALITY DIRECTOR DUAL PERSPECTIVE
      ====================================================================== */}
      <section className="py-20 bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Built For Everyone From Shop Floor to Boardroom
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-950">
              Simple Enough for a 10-Second Floor Check. Rigorous Enough for Any Auditor.
            </h2>

            <div className="mt-6 inline-flex p-1.5 rounded-2xl bg-stone-100 border border-zinc-200">
              <button
                type="button"
                onClick={() => setPerspective('director')}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  perspective === 'director'
                    ? 'bg-zinc-950 text-white shadow'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                Quality Director Dashboard
              </button>
              <button
                type="button"
                onClick={() => setPerspective('inspector')}
                className={`px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                  perspective === 'inspector'
                    ? 'bg-zinc-950 text-white shadow'
                    : 'text-zinc-700 hover:text-zinc-950'
                }`}
              >
                Floor Inspector Tablet Check
              </button>
            </div>
          </div>

          {perspective === 'director' ? (
            <div className="bg-zinc-950 text-white rounded-3xl p-7 sm:p-10 shadow-2xl border border-zinc-800 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300">
                  Executive & Audit Command View
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  Every Plant, Supplier, and Corrective Action Tracked Live
                </h3>
                <p className="text-zinc-300 text-base leading-relaxed">
                  Walk into any customer review or ISO audit with 100% confidence. Pull up
                  real-time defect rates, vendor scorecards, and signed corrective actions in
                  seconds.
                </p>
                <ul className="space-y-2.5 text-sm text-zinc-200">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    Instant alerts when any production line drifts above defect thresholds
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    Side-by-side supplier quality rankings across every incoming material
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    One-click compliance export with full photo evidence and timestamps
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6 bg-zinc-900 rounded-2xl p-6 border border-zinc-800 space-y-4">
                <div className="flex items-center justify-between text-xs text-zinc-400 pb-3 border-b border-zinc-800">
                  <span className="font-bold text-white">Plant Quality Scorecard • Live</span>
                  <span className="text-emerald-400 font-bold">● 99.2% First-Pass Yield</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                    <p className="text-xs text-zinc-400">Open Corrective Actions</p>
                    <p className="text-2xl font-extrabold text-white mt-1">3 Active</p>
                    <p className="text-xs text-emerald-400 mt-0.5">100% On Schedule</p>
                  </div>
                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                    <p className="text-xs text-zinc-400">Top Vendor Quality</p>
                    <p className="text-2xl font-extrabold text-white mt-1">99.8%</p>
                    <p className="text-xs text-zinc-400 mt-0.5">Apex Alloys Corp</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30">
                  <p className="text-xs font-extrabold text-rose-300">
                    EARLY WARNING • LINE #3 EVENING SHIFT
                  </p>
                  <p className="text-sm text-white font-semibold mt-1">
                    Surface scratch trend (+37%) contained — roller replacement scheduled
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-emerald-950 text-white rounded-3xl p-7 sm:p-10 shadow-2xl border border-emerald-900 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-block text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-white/15 text-emerald-200">
                  Shop-Floor Inspector Experience
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">
                  Snap a Photo, Log a Batch, and Flag Defects in Under 10 Seconds
                </h3>
                <p className="text-emerald-100/85 text-base leading-relaxed">
                  No more scribbling notes on clipboards or typing long emails at the end of a
                  shift. Inspectors snap a picture right at the line, and Wanteli handles the
                  defect check and supervisor alert automatically.
                </p>
                <ul className="space-y-2.5 text-sm text-emerald-100">
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    Simple pass/fail tap checks tailored to each workstation
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    Instant photo defect detection with clear visual highlights
                  </li>
                  <li className="flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    Automatic batch quarantine when critical flaws appear
                  </li>
                </ul>
              </div>
              <div className="lg:col-span-6 max-w-sm mx-auto w-full bg-white text-zinc-900 rounded-3xl p-6 shadow-xl border-4 border-zinc-800">
                <div className="flex items-center justify-between text-xs font-extrabold text-emerald-800 pb-3 border-b border-zinc-200">
                  <span>WANTELI FLOOR CHECK</span>
                  <span>LINE #3 • STATION 2</span>
                </div>
                <div className="mt-4 space-y-3">
                  <h4 className="text-lg font-extrabold text-zinc-950">
                    Batch #A-4920 — Final Surface Check
                  </h4>
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs font-bold text-rose-900 flex items-center gap-2">
                    <Eye className="w-4 h-4 text-rose-600 shrink-0" />
                    Photo Scan: Surface defect detected on upper edge
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 border border-zinc-200 text-xs space-y-1">
                    <p className="font-bold text-zinc-900">Automatic Actions Taken:</p>
                    <p className="text-zinc-600">• 18 units placed on quality hold</p>
                    <p className="text-zinc-600">• Line supervisor notified immediately</p>
                  </div>
                  <div className="py-2.5 rounded-xl bg-emerald-700 text-white text-center text-xs font-extrabold">
                    Inspection Logged & Timestamped
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          SECTION 6: ALL 10 CORE QUALITY MANAGEMENT CAPABILITIES
      ====================================================================== */}
      <section id="features" className="py-20 bg-stone-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Complete Quality Operating System
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-950">
              Every Quality Tool Your Team Needs—Working Together Seamlessly
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              return (
                <div
                  key={cap.title}
                  className="bg-white rounded-2xl p-5 border border-zinc-200/90 shadow-sm hover:border-emerald-400 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-extrabold text-zinc-950 mb-1.5">{cap.title}</h3>
                    <p className="text-xs sm:text-sm text-zinc-600 leading-relaxed">{cap.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 7: INTERACTIVE SCRAP, REWORK & RECALL SAVINGS CALCULATOR
      ====================================================================== */}
      <section id="savings" className="py-20 bg-white border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-zinc-950 text-white rounded-3xl p-7 sm:p-12 shadow-2xl border border-zinc-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold uppercase tracking-wider">
                  <Sliders className="w-4 h-4" />
                  Cost-of-Poor-Quality Estimator
                </div>
                <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                  See How Much Scrap, Rework & Return Cost You Prevent
                </h2>
                <p className="text-zinc-300 text-base">
                  Adjust your monthly production volume and current defect rate to estimate your
                  annual savings.
                </p>

                {/* Slider 1 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-zinc-300">Monthly Units Produced / Shipped</span>
                    <span className="text-emerald-400 text-lg">
                      {monthlyUnits.toLocaleString()} units
                    </span>
                  </div>
                  <input
                    type="range"
                    min="5000"
                    max="250000"
                    step="5000"
                    value={monthlyUnits}
                    onChange={(e) => setMonthlyUnits(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                {/* Slider 2 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-zinc-300">Current Defect / Rework Rate</span>
                    <span className="text-emerald-400 text-lg">{defectRatePercent}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="10"
                    step="0.1"
                    value={defectRatePercent}
                    onChange={(e) => setDefectRatePercent(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>

                {/* Slider 3 */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-bold">
                    <span className="text-zinc-300">Average Cost Per Defective Unit</span>
                    <span className="text-emerald-400 text-lg">${costPerDefect}</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="250"
                    step="5"
                    value={costPerDefect}
                    onChange={(e) => setCostPerDefect(Number(e.target.value))}
                    className="w-full accent-emerald-500 cursor-pointer"
                  />
                </div>
              </div>

              {/* Calculated Output */}
              <div className="lg:col-span-6 bg-zinc-900 rounded-2xl p-6 sm:p-8 border border-zinc-800 space-y-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Estimated Annual Quality Savings
                  </p>
                  <p className="text-4xl sm:text-5xl font-extrabold text-emerald-400 mt-1">
                    ${projectedAnnualSavings.toLocaleString()}
                    <span className="text-base font-medium text-zinc-400"> / year</span>
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-zinc-800">
                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                    <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase">
                      <Package className="w-4 h-4" />
                      Customer Escapes Blocked
                    </div>
                    <p className="text-2xl font-extrabold text-white mt-1">
                      {preventedCustomerEscapes.toLocaleString()} units
                    </p>
                    <p className="text-xs text-zinc-400 mt-1">
                      Caught on the line before leaving your dock
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-950 border border-zinc-800">
                    <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase">
                      <Lock className="w-4 h-4" />
                      Audit Prep Time
                    </div>
                    <p className="text-2xl font-extrabold text-white mt-1">-85%</p>
                    <p className="text-xs text-zinc-400 mt-1">
                      Instant reports replace manual binder hunts
                    </p>
                  </div>
                </div>

                <a
                  href="#early-access"
                  className="block w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-center transition"
                >
                  Start Your Private Quality Pilot
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 8: 4-STEP AUDIT-READY CLOSED-LOOP QUALITY PROCESS
      ====================================================================== */}
      <section className="py-20 bg-stone-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
              Closed-Loop Quality Assurance
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-zinc-950">
              From First Floor Photo to Verified Root-Cause Fix in 4 Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Capture & Centralize',
                desc: 'Upload inspection checklists, floor photos, supplier PDFs, and spreadsheets into one organized batch record.',
              },
              {
                step: '02',
                title: 'Spot Defects Instantly',
                desc: 'Wanteli checks uploaded photos for surface flaws and scans thousands of logs for emerging defect spikes.',
              },
              {
                step: '03',
                title: 'Pinpoint Line & Supplier',
                desc: 'Trace every defect surge straight to the exact production line, shift, machine, or raw material lot.',
              },
              {
                step: '04',
                title: 'Verify & Export Audit Proof',
                desc: 'Close corrective actions with photo proof and generate timestamped quality reports in one click.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-3xl p-7 border border-zinc-200 shadow-sm"
              >
                <span className="text-3xl font-extrabold text-emerald-600/35">{item.step}</span>
                <h3 className="text-xl font-extrabold text-zinc-950 mt-3 mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 9: PRIVATE TESTING REGISTRATION HUB + FAQ + FOOTER
      ====================================================================== */}
      <section id="early-access" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 6 Cols: Early Access Registration Form */}
            <div className="lg:col-span-6 bg-emerald-950 text-white rounded-3xl p-8 sm:p-10 shadow-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold uppercase tracking-wider mb-4">
                <Building2 className="w-4 h-4" />
                Private Testing Enrollment
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">
                Request Early Access For Your Quality Team
              </h2>
              <p className="mt-3 text-emerald-100/80 text-base leading-relaxed">
                Submit your work email below to join our private testing cohort. We will configure
                a dedicated Wanteli environment tailored to your inspection workflows and product
                lines.
              </p>

              <div className="mt-7">
                {!pilotSubmitted ? (
                  <form onSubmit={handlePilotSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-emerald-200 mb-1.5">
                        Company / Plant Name
                      </label>
                      <input
                        type="text"
                        value={pilotCompany}
                        onChange={(e) => setPilotCompany(e.target.value)}
                        placeholder="e.g. Precision Components Mfg."
                        className="w-full px-4 py-3.5 rounded-xl bg-emerald-900/60 border border-emerald-800 text-white placeholder-emerald-300/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-emerald-200 mb-1.5">
                          Work Email Address *
                        </label>
                        <input
                          type="email"
                          value={pilotEmail}
                          onChange={(e) => setPilotEmail(e.target.value)}
                          placeholder="you@company.com"
                          required
                          className="w-full px-4 py-3.5 rounded-xl bg-emerald-900/60 border border-emerald-800 text-white placeholder-emerald-300/50 focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-emerald-200 mb-1.5">
                          Primary Industry
                        </label>
                        <select
                          value={pilotIndustry}
                          onChange={(e) => setPilotIndustry(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl bg-emerald-900/60 border border-emerald-800 text-white focus:outline-none focus:ring-2 focus:ring-emerald-400"
                        >
                          <option value="Manufacturing">Manufacturing</option>
                          <option value="Food Production">Food Production</option>
                          <option value="Electronics">Electronics</option>
                          <option value="Automotive Suppliers">Automotive Suppliers</option>
                          <option value="Logistics & Warehousing">Logistics & Warehousing</option>
                        </select>
                      </div>
                    </div>

                    {pilotError && (
                      <p className="text-sm text-rose-300 font-semibold">{pilotError}</p>
                    )}

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-extrabold text-base shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      Join Private Testing
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </form>
                ) : (
                  <div className="p-6 rounded-2xl bg-emerald-500/15 border border-emerald-400/40 flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-emerald-300 shrink-0 mt-0.5" />
                    <div>
                      <h3 className="text-lg font-extrabold text-white">
                        Application Received!
                      </h3>
                      <p className="text-sm sm:text-base text-emerald-100 mt-1">
                        Thank you{pilotCompany ? `, ${pilotCompany}` : ''}! Our product rollout
                        specialists will connect with{' '}
                        <span className="font-bold underline">{pilotEmail}</span> very soon to set
                        up your custom plant inspection workspace.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right 6 Cols: Plain-Language FAQ */}
            <div className="lg:col-span-6 space-y-4">
              <div className="mb-4">
                <p className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                  Straightforward Answers
                </p>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-950 mt-1">
                  Questions From Plant & Quality Leaders
                </h3>
              </div>

              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-2xl border border-zinc-200 bg-stone-50 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-zinc-950 text-base hover:bg-stone-100 transition cursor-pointer"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`w-5 h-5 text-zinc-500 shrink-0 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 pt-2 text-sm sm:text-base text-zinc-600 leading-relaxed border-t border-zinc-200/70">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Clean Footer */}
          <footer className="mt-20 pt-8 border-t border-zinc-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-950 text-emerald-400 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="font-extrabold text-zinc-950 text-base">Wanteli</span>
              <span>— Quality Management & Visual Inspection</span>
            </div>
            <p>© {new Date().getFullYear()} Wanteli Inc. (wanteli.com). All rights reserved.</p>
          </footer>
        </div>
      </section>
    </div>
  );
}