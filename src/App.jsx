import { useState, useEffect, useRef } from "react";
import {
  Mail,
  MapPin,
  Image as ImageIcon,
  Calendar,
  Gift,
  Pause,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  Check,
  Share2,
  Copy,
  CalendarPlus,
} from "lucide-react";
import "./App.css";

// Edit this single object with real wedding details
const WEDDING = {
  titleKh: "សិរីមង្គលអាពាហ៍ពិពាហ៍",
  subTitleKh: "សូមគោរពអញ្ជើញ",
  monogram: "ដ&ស",
  groomKh: "សុខ ដារ៉ា",
  brideKh: "ច័ន្ទ សុខា",
  groomEn: "Dara Sok",
  brideEn: "Sokha Chan",
  groomFather: "សុខ វិបុល",
  groomMother: "ហេង ម៉ាលី",
  brideFather: "ច័ន្ទ រតនា",
  brideMother: "គឹម ស្រីមុំ",
  dateIso: "2027-12-27T17:00:00+07:00",
  endDateIso: "2027-12-27T21:30:00+07:00",
  monthKh: "ធ្នូ",
  dayKh: "២៧",
  yearKh: "២០២៧",
  dayOfWeekKh: "ថ្ងៃអាទិត្យ",
  timeEveningKh: "០៥:០០ ល្ងាច",
  dateFullKh: "ថ្ងៃអាទិត្យ ទី២៧ ខែធ្នូ ឆ្នាំ២០២៧",
  venueName: "Diamond Island Convention Center (Koh Pich)",
  venueTextKh: "សាលសន្និបាតកោះពេជ្រ អគារ G រាជធានីភ្នំពេញ",
  mapUrl: "https://maps.google.com/?q=Diamond+Island+Convention+Center+Phnom+Penh",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3909.0139082838576!2d104.93909131480786!3d11.550865091798842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109512d66549a6d%3A0x8c2c52b9694f3d16!2sDiamond%20Island%20Convention%20%26%20Exhibition%20Center!5e0!3m2!1sen!2skh!4v1700000000000",
  musicUrl: "/audio/music.mp3",
  videoUrl: "", // Set to "/video/wedding.mp4" if you add a video in public/video/
  coverImage: "/images/cover.jpg",
  khqrImage: "/images/khqr.png",
  khqrAccountName: "SOK DARA & CHAN SOKHA",
  khqrBank: "ABA Bank",
  khqrAccountNo: "000 123 456",
  schedule: {
    day1: {
      dateKh: "ថ្ងៃទី១៖ ថ្ងៃចូលរោង និងសូត្រមន្ត",
      items: [
        { time: "០២:០០ រសៀល", title: "ជួបជុំភ្ញៀវកិត្តិយស និងរៀបចំរោងជ័យ" },
        { time: "០២:៣០ រសៀល", title: "ពិធីចូលរោង (ដង្ហែកូនប្រុសចូលរោងជ័យ)" },
        { time: "០៣:០០ រសៀល", title: "ពិធីសែនក្រុងពាលី (សុំម្ចាស់ទឹកម្ចាស់ដី)" },
        { time: "០៣:៣០ រសៀល", title: "ពិធីសូត្រមន្តចម្រើនព្រះបរិត្ត (និមន្តព្រះសង្ឃ)" },
        { time: "០៤:៣០ រសៀល", title: "ពិធីបំបួសនាគ ឬ ពិធីកាន់ខាន់ស្លា (តាមតំបន់)" },
        { time: "០៥:០០ ល្ងាច", title: "ពិធីសែនជំនាងផ្ទះ និងជួបជុំពិសាភោជនីយអាហារ" },
      ],
    },
    day2: {
      dateKh: "ថ្ងៃទី២៖ ថ្ងៃមង្គលការធំ (ពិធីពេញមួយថ្ងៃ)",
      items: [
        { time: "០៥:៣០ ព្រឹក", title: "ពិធីសែនក្រុងពាលី និងរៀបចំកំណត់ជំនូន" },
        { time: "០៦:៣០ ព្រឹក", title: "ជួបជុំភ្ញៀវកិត្តិយស រៀបចំក្បួនហែជំនូន" },
        { time: "០៧:០០ ព្រឹក", title: "ពិធីហែជំនូនចូលរោងជ័យ (ហែកូនកំលោះ)" },
        { time: "០៧:៣០ ព្រឹក", title: "ពិធីនិយាយជើងការ និងរាប់ផ្លែឈើ" },
        { time: "០៨:០០ ព្រឹក", title: "ពិធីស៊ីស្លា និងបំពាក់ចិញ្ចៀន" },
        { time: "០៨:៣០ ព្រឹក", title: "អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានអាហារពេលព្រឹក" },
        { time: "០៩:០០ ព្រឹក", title: "ពិធីសែនដូនតា (សែនមេបា និងជូនដំណឹងដល់ដូនតា)" },
        { time: "០៩:៣០ ព្រឹក", title: "ពិធីកាត់សក់បង្កក់សិរី (សម្អាតចង្រៃ ចូលជីវិតថ្មី)" },
        { time: "១០:១៥ ព្រឹក", title: "ពិធីបាំងឆត្រជូនមាតាបិតា (តបស្នងសងគុណ)" },
        { time: "១០:៣០ ព្រឹក", title: "ពិធីលាងជើងកូនប្រុស និងសំពះផ្កាស្លា" },
        { time: "១០:៤៥ ព្រឹក", title: "ពិធីរាំបើកវាំងនន (អញ្ជើញកូនក្រមុំចេញមកផ្ទឹម)" },
        { time: "១១:០០ ថ្ងៃត្រង់", title: "ពិធីសំពះផ្ទឹម បង្វិលពពិល និងចងដៃ" },
        { time: "១១:៣០ ថ្ងៃត្រង់", title: "ពិធីបាចផ្កាស្លា និងកូនប្រុសតោងស្បៃចូលបន្ទប់" },
        { time: "១២:០០ ថ្ងៃត្រង់", title: "អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានអាហារពេលថ្ងៃត្រង់" },
        { time: "០៥:០០ ល្ងាច", title: "អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានភោជនីយអាហារ និងរាំវង់កម្សាន្ត" },
      ],
    },
  },
  dressCode: [
    { label: "ព្រឹក: ពណ៌មាស", gradient: "linear-gradient(135deg, #c9a86a, #f3e2b3, #8f6e33)" },
    { label: "យប់: ពណ៌អូលីវ", gradient: "linear-gradient(135deg, #3f4d26, #6b7d42, #283316)" },
  ],
  gallery: [
    "/images/photo1.jpg",
    "/images/photo2.jpg",
    "/images/photo3.jpg",
    "/images/photo4.jpg",
    "/images/photo5.jpg",
    "/images/photo6.jpg",
  ],
};

function getTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function buildGoogleCalendarUrl() {
  const fmt = (iso) =>
    new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${WEDDING.groomEn} & ${WEDDING.brideEn} Wedding`,
    dates: `${fmt(WEDDING.dateIso)}/${fmt(WEDDING.endDateIso)}`,
    details: `${WEDDING.titleKh} — ${WEDDING.venueTextKh}`,
    location: WEDDING.venueName,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

const pad2 = (n) => String(n).padStart(2, "0");

function LotusIcon() {
  return (
    <svg width="40" height="26" viewBox="0 0 64 40" fill="none" aria-hidden="true">
      <path
        d="M32 4C28 14 28 24 32 32C36 24 36 14 32 4Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M32 32C24 26 20 17 18 9C24 13 29 21 32 32Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M32 32C40 26 44 17 46 9C40 13 35 21 32 32Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M32 33C21 31 13 25 8 18C16 20 25 25 32 33Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M32 33C43 31 51 25 56 18C48 20 39 25 32 33Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M18 36H46" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}

function GoldDivider() {
  return (
    <div className="gold-divider" aria-hidden="true">
      <span>✦</span>
    </div>
  );
}

export default function App() {
  const [doorState, setDoorState] = useState("closed"); // closed | opening | opened
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeDay, setActiveDay] = useState("day1");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showGift, setShowGift] = useState(false);
  const [guestName, setGuestName] = useState("ភ្ញៀវកិត្តិយស");
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(WEDDING.dateIso));
  const [rsvp, setRsvp] = useState(() => localStorage.getItem("wedding_rsvp") || "");
  const [copiedKey, setCopiedKey] = useState("");
  const audioRef = useRef(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const guest = params.get("guest");
    if (guest && guest.trim()) setGuestName(guest.trim());
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(getTimeLeft(WEDDING.dateIso)), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleOpenDoors = async () => {
    setDoorState("opening");
    if (audioRef.current) {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
    setTimeout(() => setDoorState("opened"), 1400);
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  const handleRsvp = (status) => {
    setRsvp(status);
    localStorage.setItem("wedding_rsvp", status);
  };

  const copyText = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(""), 2000);
    } catch {
      setCopiedKey("");
    }
  };

  const shareInvite = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${WEDDING.groomEn} & ${WEDDING.brideEn}`,
          text: WEDDING.titleKh,
          url,
        });
        return;
      } catch {
        // user cancelled share sheet
      }
    }
    copyText(url, "link");
  };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const currentSchedule = WEDDING.schedule[activeDay];

  return (
    <>
      <audio ref={audioRef} src={WEDDING.musicUrl} loop preload="auto" />

      {/* DOUBLE-DOOR OLIVE COVER */}
      {doorState !== "opened" && (
        <div className={`door-stage ${doorState === "opening" ? "is-opening" : ""}`}>
          <div className="door door-left" />
          <div className="door door-right" />

          <div className={`door-content ${doorState === "opening" ? "fade-out" : ""}`}>
            <div className="crest">
              <span>{WEDDING.monogram}</span>
            </div>
            <p className="cover-title">{WEDDING.titleKh}</p>
            <p className="cover-sub">{WEDDING.subTitleKh}</p>

            <div className="guest-ribbon">
              <span>{guestName}</span>
            </div>

            <button className="open-btn" onClick={handleOpenDoors} aria-label="Open Invitation">
              <Play size={22} fill="currentColor" style={{ marginLeft: 3 }} />
            </button>
            <p className="open-hint">បើកសំបុត្រ</p>
          </div>
        </div>
      )}

      {/* MAIN INVITATION */}
      <div className={`site-wrap ${doorState === "opened" ? "visible" : ""}`}>
        <button
          className="sound-btn"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause Music" : "Play Music"}
          title={isPlaying ? "Pause Music" : "Play Music"}
        >
          {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          <span>{isPlaying ? "ផ្អាកតន្ត្រី" : "បើកតន្ត្រី"}</span>
        </button>

        <div className="gold-frame" aria-hidden="true" />

        {/* 1. FULL-BLEED HERO BANNER WITH FLOATING CARD */}
        <section
          id="sec-home"
          className="hero-banner"
          style={{
            backgroundImage: WEDDING.coverImage ? `url(${WEDDING.coverImage})` : undefined,
          }}
        >
          <div className="hero-card">
            <div className="lotus-ornament">
              <LotusIcon />
            </div>
            <p className="hero-eyebrow">THE WEDDING CEREMONY</p>
            <p className="hero-sub">{WEDDING.subTitleKh}</p>
            <h1 className="hero-names">{WEDDING.groomKh}</h1>
            <p className="hero-heart">♥</p>
            <h1 className="hero-names">{WEDDING.brideKh}</h1>
            <GoldDivider />
            <p className="hero-meta">{WEDDING.dateFullKh}</p>
            <p className="hero-meta">វេលាម៉ោង {WEDDING.timeEveningKh}</p>
            <button className="scroll-hint" onClick={() => scrollTo("sec-invite")}>
              អូសចុះក្រោម ↓
            </button>
          </div>
        </section>

        <main className="content">
          {WEDDING.videoUrl && (
            <section className="section">
              <video
                className="intro-video"
                src={WEDDING.videoUrl}
                poster={WEDDING.coverImage}
                controls
                playsInline
                preload="metadata"
              />
            </section>
          )}

          {/* 2. FORMAL INVITATION ARCH CARD */}
          <section id="sec-invite" className="section card-arch">
            <div className="lotus-ornament">
              <LotusIcon />
            </div>
            <p className="moul-gold">{WEDDING.titleKh}</p>

            <div className="parents-block">
              <p className="parent-row">
                <span>លោក</span> <strong>{WEDDING.groomFather}</strong>{" "}
                <span>និងលោកស្រី</span> <strong>{WEDDING.groomMother}</strong>
              </p>
              <p className="parents-and">ព្រមទាំង</p>
              <p className="parent-row">
                <span>លោក</span> <strong>{WEDDING.brideFather}</strong>{" "}
                <span>និងលោកស្រី</span> <strong>{WEDDING.brideMother}</strong>
              </p>
            </div>

            <p className="invite-heading">
              មានកិត្តិយស សូមគោរពអញ្ជើញលោក-លោកស្រី
              <br />
              ចូលរួមក្នុងពិធីមង្គលការ
            </p>

            <div className="couple-trio">
              <div>
                <p className="couple-label">កូនប្រុសនាម</p>
                <p className="couple-name">{WEDDING.groomKh}</p>
              </div>
              <span className="couple-join">ជាគូនឹង</span>
              <div>
                <p className="couple-label">កូនស្រីនាម</p>
                <p className="couple-name">{WEDDING.brideKh}</p>
              </div>
            </div>

            <p className="invite-body">
              សម្តេច ឯកឧត្តម លោកជំទាវ លោកឧកញ៉ា អ្នកឧកញ៉ា លោក លោកស្រី អ្នកនាង កញ្ញា
              និងប្រិយមិត្តទាំងអស់ អញ្ជើញចូលរួមជាអធិបតី និងជាភ្ញៀវកិត្តិយស
              ដើម្បីប្រសិទ្ធពរជ័យសិរីសួស្តីជ័យមង្គលក្នុងពិធីសិរីមង្គលអាពាហ៍ពិពាហ៍
              កូនប្រុស-កូនស្រីរបស់យើងខ្ញុំ។
            </p>

            <div className="date-badge">
              <span>{WEDDING.dayOfWeekKh}</span>
              <div className="date-center">
                <small>ខែ{WEDDING.monthKh}</small>
                <strong>{WEDDING.dayKh}</strong>
                <small>{WEDDING.yearKh}</small>
              </div>
              <span>{WEDDING.timeEveningKh}</span>
            </div>

            <p className="venue-caption">{WEDDING.venueTextKh}</p>

            <div className="action-row">
              <a
                className="gold-pill-btn"
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noreferrer"
              >
                <CalendarPlus size={16} /> រក្សាទុកក្នុងប្រតិទិន
              </a>
              <button className="outline-pill-btn" onClick={shareInvite}>
                {copiedKey === "link" ? <Check size={16} /> : <Share2 size={16} />}
                {copiedKey === "link" ? "បានចម្លងតំណ!" : "ចែករំលែក"}
              </button>
            </div>
            <div className="three-stars" aria-hidden="true">✦✦✦</div>
          </section>

          {/* 3. THANK YOU SECTION */}
          <section className="section card-paper">
            <h2 className="section-heading">សេចក្តីថ្លែងអំណរគុណ និង សូមអភ័យទោស</h2>
            <GoldDivider />
            <p className="invite-body">
              យើងខ្ញុំសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះការអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស
              ក្នុងពិធីអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ និងសូមខន្តីអភ័យទោស
              ដោយពុំបានអញ្ជើញដោយផ្ទាល់ និងការសរសេរឈ្មោះរបស់ភ្ញៀវកិត្តិយសមិនបានត្រឹមត្រូវ។
            </p>
            <p className="invite-body" style={{ marginTop: 10 }}>
              សូមជូនពរភ្ញៀវកិត្តិយសទាំងអស់មានសុខភាពល្អ និងទទួលបានជោគជ័យគ្រប់ភារកិច្ច។
            </p>
            <p className="venue-caption" style={{ marginTop: 14 }}>
              {WEDDING.groomEn} ♥ {WEDDING.brideEn}
            </p>
          </section>

          {/* 4. LOCATION & GOOGLE MAP */}
          <section id="sec-map" className="section card-paper">
            <div className="section-icon"><MapPin size={24} /></div>
            <h2 className="section-heading">ទីតាំងកម្មវិធី</h2>
            <p className="venue-caption">{WEDDING.venueTextKh}</p>
            <div className="map-box">
              <iframe
                title="Wedding Map"
                src={WEDDING.mapEmbedUrl}
                width="100%"
                height="240"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a className="gold-pill-btn" href={WEDDING.mapUrl} target="_blank" rel="noreferrer">
              <MapPin size={16} /> មើលទីតាំង
            </a>
          </section>

          {/* 5. 2-DAY TIMELINE SCHEDULE */}
          <section id="sec-schedule" className="section card-paper">
            <div className="section-icon"><Calendar size={24} /></div>
            <h2 className="section-heading">របៀបវារៈកម្មវិធី</h2>

            <div className="day-tabs">
              <button
                className={activeDay === "day1" ? "active" : ""}
                onClick={() => setActiveDay("day1")}
              >
                ថ្ងៃទី១
              </button>
              <button
                className={activeDay === "day2" ? "active" : ""}
                onClick={() => setActiveDay("day2")}
              >
                ថ្ងៃទី២
              </button>
            </div>

            <p className="schedule-date">{currentSchedule.dateKh}</p>

            <div className="timeline">
              {currentSchedule.items.map((item, idx) => (
                <div className="timeline-row" key={idx}>
                  <div className="timeline-dot" />
                  <div className="timeline-text">
                    <strong>{item.time}</strong>
                    <p>{item.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 6. DRESS CODE */}
          <section id="sec-dress" className="section card-paper">
            <h2 className="section-heading">ពណ៌សម្លៀកបំពាក់</h2>
            <div className="dress-grid">
              {WEDDING.dressCode.map((d) => (
                <div className="dress-item" key={d.label}>
                  <div className="dress-swatch" style={{ background: d.gradient }} />
                  <p>{d.label}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. GALLERY + LIGHTBOX */}
          {WEDDING.gallery?.length > 0 && (
            <section id="sec-gallery" className="section card-paper">
              <p className="eyebrow">OUR MOMENTS</p>
              <h2 className="section-heading">កម្រងរូបភាពគូស្នេហ៍</h2>
              <div className="gallery-grid">
                {WEDDING.gallery.map((src, idx) => (
                  <button
                    key={src}
                    className="gallery-tile"
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <img
                      src={src}
                      alt={`Wedding ${idx + 1}`}
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.closest("button").style.display = "none";
                      }}
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 8. RSVP */}
          <section className="section card-paper">
            <h2 className="section-heading">បញ្ជាក់ការចូលរួម · RSVP</h2>
            <p className="venue-caption" style={{ marginBottom: 14 }}>
              តើលោកអ្នកអាចអញ្ជើញចូលរួមបានដែរឬទេ?
            </p>
            <div className="rsvp-row">
              <button
                className={`rsvp-btn ${rsvp === "yes" ? "active" : ""}`}
                onClick={() => handleRsvp("yes")}
              >
                {rsvp === "yes" && <Check size={16} />} ចូលរួម · Attending
              </button>
              <button
                className={`rsvp-btn ${rsvp === "no" ? "active" : ""}`}
                onClick={() => handleRsvp("no")}
              >
                {rsvp === "no" && <Check size={16} />} អធ្យាស្រ័យ · Decline
              </button>
            </div>
            {rsvp && (
              <p className="rsvp-saved">
                {rsvp === "yes"
                  ? "អរគុណច្រើន! យើងខ្ញុំរង់ចាំទទួលស្វាគមន៍លោកអ្នក។"
                  : "អរគុណសម្រាប់ការជូនពររបស់លោកអ្នក។"}
              </p>
            )}
          </section>

          {/* 9. COUNTDOWN */}
          <section className="section card-paper">
            <p className="eyebrow">SAVE THE DATE</p>
            <h2 className="moul-gold">រាប់ថយក្រោយដល់ថ្ងៃពិសេស</h2>
            <p className="venue-caption" style={{ marginBottom: 16 }}>{WEDDING.dateFullKh}</p>

            <div className="cd-days">
              <strong>{pad2(timeLeft.days)}</strong>
              <span>ថ្ងៃ</span>
            </div>
            <div className="cd-row">
              <div>
                <strong>{pad2(timeLeft.hours)}</strong>
                <span>ម៉ោង</span>
              </div>
              <div>
                <strong>{pad2(timeLeft.minutes)}</strong>
                <span>នាទី</span>
              </div>
              <div>
                <strong>{pad2(timeLeft.seconds)}</strong>
                <span>វិនាទី</span>
              </div>
            </div>
          </section>
        </main>

        {/* FLOATING BOTTOM NAV BAR */}
        <nav className="bottom-nav">
          <button onClick={() => scrollTo("sec-invite")} title="Invitation"><Mail size={19} /></button>
          <button onClick={() => scrollTo("sec-map")} title="Location"><MapPin size={19} /></button>
          <button onClick={() => scrollTo("sec-gallery")} title="Gallery"><ImageIcon size={19} /></button>
          <button onClick={() => scrollTo("sec-schedule")} title="Schedule"><Calendar size={19} /></button>
          <button onClick={() => setShowGift(true)} title="Wedding Gift (KHQR)"><Gift size={19} /></button>
        </nav>

        {/* LIGHTBOX MODAL */}
        {lightboxIndex !== null && (
          <div className="lightbox" onClick={() => setLightboxIndex(null)}>
            <button className="lb-close" onClick={() => setLightboxIndex(null)} aria-label="Close">
              <X size={20} />
            </button>
            <button
              className="lb-arrow lb-prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + WEDDING.gallery.length) % WEDDING.gallery.length);
              }}
              aria-label="Previous"
            >
              <ChevronLeft size={24} />
            </button>
            <img
              src={WEDDING.gallery[lightboxIndex]}
              alt="Preview"
              className="lb-img"
              onClick={(e) => e.stopPropagation()}
            />
            <button
              className="lb-arrow lb-next"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % WEDDING.gallery.length);
              }}
              aria-label="Next"
            >
              <ChevronRight size={24} />
            </button>
            <div className="lb-counter">
              {pad2(lightboxIndex + 1)} / {pad2(WEDDING.gallery.length)}
            </div>
          </div>
        )}

        {/* KHQR GIFT MODAL */}
        {showGift && (
          <div className="modal-backdrop" onClick={() => setShowGift(false)}>
            <div className="modal-card" onClick={(e) => e.stopPropagation()}>
              <h3 className="moul-gold">ចងដៃ · KHQR</h3>
              {WEDDING.khqrImage && (
                <img
                  src={WEDDING.khqrImage}
                  alt="KHQR"
                  className="qr-img"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              )}
              <p className="qr-bank">{WEDDING.khqrBank}</p>
              <p className="qr-name">{WEDDING.khqrAccountName}</p>
              {WEDDING.khqrAccountNo && (
                <button
                  className="copy-acc-btn"
                  onClick={() => copyText(WEDDING.khqrAccountNo, "acc")}
                >
                  {copiedKey === "acc" ? <Check size={15} /> : <Copy size={15} />}
                  <span>{copiedKey === "acc" ? "Copied!" : WEDDING.khqrAccountNo}</span>
                </button>
              )}
              <button className="gold-pill-btn" onClick={() => setShowGift(false)}>
                បិទ · Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}