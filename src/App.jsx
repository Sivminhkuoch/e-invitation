import { useState, useEffect, useRef } from "react";
import "./App.css";

const WEDDING = {
  titleKh: "សិរីមង្គលអាពាហ៍ពិពាហ៍",
  subTitleKh: "សូមគោរពអញ្ជើញ",
  monogram: "ដ&ស",
  groomKh: "សុខ ដារ៉ា",
  brideKh: "ច័ន្ទ សុខា",
  groomEn: "Dara Sok",
  brideEn: "Sokha Chan",
  parentsGroom: "លោក សុខ វិបុល និង លោកស្រី ហេង ម៉ាលី",
  parentsBride: "លោក ច័ន្ទ រតនា និង លោកស្រី គឹម ស្រីមុំ",
  dateIso: "2026-12-27T17:00:00+07:00",
  monthKh: "ធ្នូ",
  dayKh: "២៧",
  yearKh: "២០២៦",
  dayOfWeekKh: "ថ្ងៃអាទិត្យ",
  timeEveningKh: "០៥:០០ ល្ងាច",
  dateFullKh: "ថ្ងៃអាទិត្យ ទី២៧ ខែធ្នូ ឆ្នាំ២០២៦",
  venueTextKh: "ភូមិព្រែកតាព្រហ្ម ស្រុកពញាឮ ខេត្តកណ្តាល",
  mapUrl: "https://maps.google.com/?q=Phnom+Penh+Cambodia",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125088.62238211264!2d104.819069!3d11.556374!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3109513dc76a6be3%3A0x9c010ee85ab525bb!2sPhnom%20Penh!5e0!3m2!1sen!2skh!4v1700000000000",
  musicUrl: "/music.mp3",
  videoUrl: "/wedding.mp4",
  coverImage: "/cover.jpg",
  khqrImage: "",
  khqrAccountName: "SOK DARA & CHAN SOKHA",
  schedule: {
    day1: {
      dateKh: "ថ្ងៃសៅរ៍ ទី២៦ ខែធ្នូ ឆ្នាំ២០២៦",
      items: [
        { time: "០១:៣០ រសៀល", title: "ជួបជុំភ្ញៀវកិត្តិយស", icon: "🏛️" },
        { time: "០២:០០ រសៀល", title: "ពិធីកាត់ផ្កាស្លា", icon: "💐" },
        { time: "០២:៣០ រសៀល", title: "ពិធីដង្ហែផ្កាស្លាចូលរោងជ័យ", icon: "👑" },
        { time: "០៣:០០ រសៀល", title: "ពិធីបើករបងជ័យ ចងមាស ចងដៃ", icon: "💍" },
        { time: "០៣:៣០ រសៀល", title: "ពិធីសែនក្រុងពាលី", icon: "🙏" },
      ],
    },
    day2: {
      dateKh: "ថ្ងៃអាទិត្យ ទី២៧ ខែធ្នូ ឆ្នាំ២០២៦",
      items: [
        { time: "០៦:៣០ ព្រឹក", title: "ជួបជុំភ្ញៀវកិត្តិយស រៀបចំហែជំនូន", icon: "🎁" },
        { time: "០៧:០០ ព្រឹក", title: "ពិធីហែជំនូនចូលរោងជ័យ", icon: "🎊" },
        { time: "០៧:៣០ ព្រឹក", title: "ពិធីនិយាយជើងការ និងរាប់ផ្លែឈើ", icon: "🍇" },
        { time: "០៨:០០ ព្រឹក", title: "ពិធីបំពាក់ចិញ្ចៀន និងអញ្ជើញទទួលទានអាហារពេលព្រឹក", icon: "💍" },
        { time: "០៩:៣០ ព្រឹក", title: "ពិធីកាត់សក់បង្កក់សិរី", icon: "✂️" },
        { time: "១០:៤៥ ព្រឹក", title: "ពិធីសំពះផ្ទឹម ចងដៃ", icon: "🕯️" },
        { time: "១១:៣០ ថ្ងៃត្រង់", title: "អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានអាហារពេលថ្ងៃត្រង់", icon: "🍽️" },
        { time: "០៥:០០ ល្ងាច", title: "អញ្ជើញភ្ញៀវកិត្តិយសទទួលទានភោជនីយអាហារ", icon: "🥂" },
      ],
    },
  },
  dressCode: [
    { label: "ព្រឹក: ពណ៌មាស", gradient: "linear-gradient(135deg, #c9a86a, #f3e2b3, #8f6e33)" },
    { label: "យប់: ពណ៌ក្រហម", gradient: "linear-gradient(135deg, #4b0c12, #8c1922, #38070b)" },
  ],
  gallery: [
    "/photo1.jpg",
    "/photo2.jpg",
    "/photo3.jpg",
    "/photo4.jpg",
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

const pad2 = (n) => String(n).padStart(2, "0");

export default function App() {
  const [doorState, setDoorState] = useState("closed"); // closed | opening | opened
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeDay, setActiveDay] = useState("day1");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [showGift, setShowGift] = useState(false);
  const [guestName, setGuestName] = useState("ភ្ញៀវកិត្តិយស");
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(WEDDING.dateIso));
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

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const currentSchedule = WEDDING.schedule[activeDay];

  return (
    <>
      <audio ref={audioRef} src={WEDDING.musicUrl} loop preload="auto" />

      {/* DOUBLE-DOOR MAROON COVER */}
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
              <span className="play-triangle">▶</span>
            </button>
            <p className="open-hint">បើកសំបុត្រ</p>
          </div>
        </div>
      )}

      {/* MAIN INVITATION CONTENT */}
      <div className={`site-wrap ${doorState === "opened" ? "visible" : ""}`}>
        {/* Top-right floating mute toggle */}
        <button className={`sound-btn ${isPlaying ? "playing" : ""}`} onClick={toggleMusic} aria-label="Toggle Music">
          {isPlaying ? "🔊" : "🔇"}
        </button>

        {/* Gold outer frame */}
        <div className="gold-frame" aria-hidden="true" />

        <main className="content">
          {/* 1. VIDEO / INTRO SECTION */}
          {WEDDING.videoUrl && (
            <section id="sec-home" className="section video-section">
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

          {/* 2. FORMAL INVITATION CARD */}
          <section id="sec-invite" className="section card-paper">
            <p className="moul-gold">{WEDDING.titleKh}</p>
            <div className="parents-grid">
              <div>
                <p>កូនប្រុសនាម</p>
                <p className="moul-dark">{WEDDING.groomKh}</p>
              </div>
              <div>
                <p>កូនស្រីនាម</p>
                <p className="moul-dark">{WEDDING.brideKh}</p>
              </div>
            </div>
            <p className="parents-line">{WEDDING.parentsGroom}</p>
            <p className="parents-line">{WEDDING.parentsBride}</p>

            <p className="invite-heading">មានកិត្តិយសសូមគោរពអញ្ជើញ</p>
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
          </section>

          {/* 3. THANK YOU SECTION */}
          <section className="section card-paper">
            <h2 className="section-heading">សេចក្តីថ្លែងអំណរគុណ និង សូមអភ័យទោស</h2>
            <p className="invite-body">
              យើងខ្ញុំសូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅចំពោះការអញ្ជើញចូលរួមជាភ្ញៀវកិត្តិយស
              ក្នុងពិធីអាពាហ៍ពិពាហ៍របស់យើងខ្ញុំ និងសូមខន្តីអភ័យទោស
              ដោយពុំបានអញ្ជើញដោយផ្ទាល់ និងការសរសេរឈ្មោះរបស់ភ្ញៀវកិត្តិយសមិនបានត្រឹមត្រូវ។
            </p>
            <p className="invite-body" style={{ marginTop: 10 }}>
              សូមជូនពរភ្ញៀវកិត្តិយសទាំងអស់មានសុខភាពល្អ និងទទួលបានជោគជ័យគ្រប់ភារកិច្ច។
            </p>
          </section>

          {/* 4. LOCATION & GOOGLE MAP */}
          <section id="sec-map" className="section card-paper">
            <div className="section-icon">📍</div>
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
              📍 មើលទីតាំង
            </a>
          </section>

          {/* 5. 2-DAY TIMELINE SCHEDULE */}
          <section id="sec-schedule" className="section card-paper">
            <div className="section-icon">📅</div>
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
                  <span className="timeline-icon">{item.icon}</span>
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
              <div className="section-icon">🖼️</div>
              <h2 className="section-heading">វិចិត្រសាល</h2>
              <div className="gallery-grid">
                {WEDDING.gallery.map((src, idx) => (
                  <button
                    key={src}
                    className={`gallery-tile ${idx === 0 ? "wide" : ""}`}
                    onClick={() => setLightboxIndex(idx)}
                  >
                    <img src={src} alt={`Wedding ${idx + 1}`} loading="lazy" />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* 8. COUNTDOWN */}
          <section className="section card-paper">
            <div className="section-icon">🗓️</div>
            <h2 className="moul-gold">សូមរាប់ថយក្រោយ</h2>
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
          <button onClick={() => scrollTo("sec-invite")} title="Invitation">💌</button>
          <button onClick={() => scrollTo("sec-map")} title="Location">📍</button>
          <button onClick={() => scrollTo("sec-gallery")} title="Gallery">🖼️</button>
          <button onClick={() => scrollTo("sec-schedule")} title="Schedule">📅</button>
          <button onClick={() => setShowGift(true)} title="Wedding Gift (KHQR)">🎁</button>
        </nav>

        {/* LIGHTBOX MODAL */}
        {lightboxIndex !== null && (
          <div className="lightbox" onClick={() => setLightboxIndex(null)}>
            <button className="lb-close" onClick={() => setLightboxIndex(null)}>✕</button>
            <button
              className="lb-arrow lb-prev"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex - 1 + WEDDING.gallery.length) % WEDDING.gallery.length);
              }}
            >
              ‹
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
            >
              ›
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
              {WEDDING.khqrImage ? (
                <img src={WEDDING.khqrImage} alt="KHQR" className="qr-img" />
              ) : (
                <div className="qr-placeholder">Add your KHQR image in public/ and set khqrImage</div>
              )}
              <p className="qr-name">{WEDDING.khqrAccountName}</p>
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