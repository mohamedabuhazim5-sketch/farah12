import { useEffect, useMemo, useState } from "react";
import "./App.css";

const SITE_PASSWORD = "يافر";

function TypingText({ text, speed = 35, className = "" }) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let index = 0;
    setDisplayed("");

    const interval = setInterval(() => {
      index += 1;
      setDisplayed(text.slice(0, index));
      if (index >= text.length) clearInterval(interval);
    }, speed);

    return () => clearInterval(interval);
  }, [text, speed]);

  return <p className={className}>{displayed}</p>;
}

export default function App() {
  const [enteredPassword, setEnteredPassword] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedCard, setSelectedCard] = useState(null);
  const [showLoader, setShowLoader] = useState(true);
  const [counter, setCounter] = useState({
    days: "00",
    hours: "00",
    minutes: "00",
    seconds: "00",
  });

  const content = useMemo(
    () => ({
      heroName: "فرح",
      heroSub: "فروحه لياسو وياسو لفروحه ♥️🥺",
      heroText:
        "يا فرح... إنتي أجمل نعمة دخلت حياتي، وأحن قلب، وأجمل روح، ومعاكي بقيت بحس إن الدنيا أهدى وأحلى وأطمن ❤️",
      meetTitle: "تاريخنا المميز ❤️",
      meetDate: "20/3/2024",
      timerTitle: "من يوم 20/3/2024 ❤️",
      timerText:
        "من اليوم ده والدنيا بقت أحلى، وكل لحظة بتعدي بتثبتلي إنك أجمل قدر وأغلى حب في قلبي ♥️",
      longMessage:
        "فرح... إنتي مش مجرد حبيبة، إنتي راحتي وسندي ونور أيامي. وجودك في حياتي غيّر كل حاجة للأجمل، وبقيت أستنى صوتك وكلامك وضحكتك كأنهم أجمل رزق في الدنيا. كل يوم معاكي بيعدي، بحمد ربنا إنك من نصيبي، وبحس إن قلبي اختارك من وسط الدنيا كلها عشان إنتي المكان اللي بيرتاح فيه، والروح اللي من غيرها مايبقاش في طعم للحياة ❤️",
      cuteText:
        "الموقع ده معمول مخصوص لفرح وبس... لِأجمل بنت وأغلى حد في قلب ياسو 💖",
      footerText: "ياسو بيحب فروحه... وفروحه بتحب ياسو ♥️🥺",
      prayerText:
        "اللهم احفظ لي شخصًا أصبح سر سعادتي وأقرب لي من حبل الوريد، واجعلنا نصيب بعض، وادم بيننا المودة والرحمة والحب يا رب العالمين ♥️🥺",
      ringText:
        "Y💍F ♥️ | يـــافـــر YF ♥️💍",
      dateLine:
        "♥️ {20/3/2024} ♥️ ♥️ {13/7/2007} ♥️ ♥️ {5/4/2007} ♥️",
    }),
    []
  );

  const memoryCards = useMemo(
    () => [
      {
        id: 1,
        title: "أول نظرة",
        image: "/1.jpg",
        date: "20/3/2024",
        text: "من أول لحظة شوفتك فيها، قلبي عرف إنك مختلفة وإن ليكي مكان خاص جدًا جواه 💖",
      },
      {
        id: 2,
        title: "فروحه الجميلة",
        image: "/2.jpg",
        date: "ذكرى حلوة",
        text: "يا فرح، إنتي أجمل اسم وأحن قلب وأرق روح ممكن حد يقابلها في حياته 🌷",
      },
      {
        id: 3,
        title: "ضحكتك حياة",
        image: "/3.jpg",
        date: "أجمل لحظة",
        text: "ضحكتك بالنسبالي راحة، وكل مرة بتضحكي فيها بحس إن الدنيا لسه فيها خير كتير ❤️",
      },
      {
        id: 4,
        title: "ياسو وفروحه",
        image: "/4.jpg",
        date: "حبنا",
        text: "فروحه لياسو وياسو لفروحه... جملة صغيرة لكنها عندي عمر كامل من الحب والأمان ♥️🥺",
      },
      {
        id: 5,
        title: "نبض القلب",
        image: "/5.jpg",
        date: "ذكرى خاصة",
        text: "إنتي النبض اللي بيخليني أحس، والفرحة اللي بتخليني أكمل وأنا مطمن 🫀",
      },
      {
        id: 6,
        title: "فرحت ياسين",
        image: "/6.jpg",
        date: "أغلى فرحة",
        text: "فرحت ياسين ♥️🥺... اسمك لوحده كفاية يزرع جوايا طمأنينة وسعادة مالهاش آخر.",
      },
      {
        id: 7,
        title: "أجمل رزق",
        image: "/7.jpg",
        date: "دعوة من القلب",
        text: "يارب اجعلنا نصيب بعض، وارزقنا قرب يدوم وحب يكبر كل يوم أكتر وأكتر ♥️",
      },
      {
        id: 8,
        title: "بحبك جدًا",
        image: "/8.jpg",
        date: "كل يوم",
        text: "ياسو بيحب فروحه، وفروحه بتحب ياسو... وده أجمل اتفاق في الدنيا كلها ♥️🥺",
      },
      {
        id: 9,
        title: "أقرب من قلبي",
        image: "/9.jpg",
        date: "دعاء",
        text: "اللهم احفظ لي شخصًا أصبح سر سعادتي، وأقرب لي من حبل الوريد ♥️🫧",
      },
      {
        id: 10,
        title: "عيونك وطن",
        image: "/10.jpg",
        date: "لحظة عشق",
        text: "في عيونك فيه سلام، وفي وجودك فيه بيت، وفي حبك فيه عمر نفسي أعيشه كله معاكي 🌎",
      },
      {
        id: 11,
        title: "أنقى قلب",
        image: "/11.jpg",
        date: "من قلبي ليكي",
        text: "إنتي ألطف وأحن وأجمل واحدة، والقلب من يوم ما عرفك وهو مش عايز غيرك 💞",
      },
      {
        id: 12,
        title: "دعوة كل مرة",
        image: "/12.jpg",
        date: "آمين",
        text: "كل لما تشوفيها قولي آمين... يا رب يديمك نعمة في حياتي ويحفظك من كل شر ♥️🥺",
      },
      {
        id: 13,
        title: "قصة عمر",
        image: "/13.jpg",
        date: "وعد حب",
        text: "مش عايز من الدنيا غيرك، ولا من الأيام غير قربك، ولا من العمر غير إنك تكوني فيه ❤️",
      },
      {
        id: 14,
        title: "أجمل نصيب",
        image: "/14.jpg",
        date: "قلبي اختارك",
        text: "من بين كل الناس، قلبي اختارك إنتي... وكأن ربنا كتبك ليا راحة وحب ونور 🌷",
      },
      {
        id: 15,
        title: "إنتي الحكاية",
        image: "/15.jpg",
        date: "إلى الأبد",
        text: "يا فرح، إنتي البداية الحلوة، والحكاية الأجمل، والحلم اللي نفسي يفضل حقيقة طول العمر ♥️💍",
      },
    ],
    []
  );

  const timelineItems = useMemo(
    () => [
      {
        title: "بداية أجمل حكاية",
        date: "20/3/2024",
        text: "اليوم اللي قلبي بدأ يحفظ اسم فرح بطريقة مختلفة جدًا.",
      },
      {
        title: "أول قرب حقيقي",
        date: "بعدها بأيام",
        text: "ومن هنا بدأت المشاعر تكبر ويبقى لوجودك معنى تاني في حياتي.",
      },
      {
        title: "ياسو وفروحه",
        date: "أحلى مرحلة",
        text: "حب، ضحك، أمان، وكلام من القلب للقلب بدون أي تكلف.",
      },
      {
        title: "وعد من القلب",
        date: "كل يوم",
        text: "يارب اجعلنا نصيب بعض، وادم حبنا وخلينا لبعض دايمًا.",
      },
    ],
    []
  );

  const cuteFacts = useMemo(
    () => [
      { title: "أجمل اسم", value: "فرح" },
      { title: "مستوى الحب", value: "∞" },
      { title: "الأمان", value: "معاكي" },
      { title: "أقرب حد", value: "فروحه" },
    ],
    []
  );

  const reasons = useMemo(
    () => [
      "ضحكتك",
      "عيونك",
      "طيبتك",
      "حنانك",
      "قلبك",
      "صوتك",
      "اهتمامك",
      "وجودك",
    ],
    []
  );

  const peopleNames = useMemo(
    () => ["يزن", "زين", "ريان", "رزان", "كيان", "عيون", "عهد"],
    []
  );

  useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), 2200);
    return () => clearTimeout(timeout);
  }, []);

  useEffect(() => {
    const startDate = new Date("2024-03-20T00:00:00");

    const updateCounter = () => {
      const now = new Date().getTime();
      const start = startDate.getTime();
      const difference = now - start;

      if (difference <= 0) {
        setCounter({
          days: "00",
          hours: "00",
          minutes: "00",
          seconds: "00",
        });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) / (1000 * 60)
      );
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setCounter({
        days: String(days).padStart(2, "0"),
        hours: String(hours).padStart(2, "0"),
        minutes: String(minutes).padStart(2, "0"),
        seconds: String(seconds).padStart(2, "0"),
      });
    };

    updateCounter();
    const interval = setInterval(updateCounter, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!isUnlocked) return;

    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    const playAudio = async () => {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    };

    playAudio();
  }, [isUnlocked]);

  const handleUnlock = async (e) => {
    e.preventDefault();

    if (enteredPassword === SITE_PASSWORD) {
      setIsUnlocked(true);
      setError("");

      setTimeout(async () => {
        const audio = document.getElementById("loveAudio");
        if (!audio) return;
        try {
          await audio.play();
          setIsPlaying(true);
        } catch {
          setIsPlaying(false);
        }
      }, 250);
    } else {
      setError("الباسورد غلط يا فروحه ♥️");
    }
  };

  const toggleMusic = async () => {
    const audio = document.getElementById("loveAudio");
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  if (showLoader) {
    return (
      <div className="loader-page" dir="rtl">
        <div className="loader-hearts">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>
        <div className="loader-circle"></div>
        <h1>جارِ تجهيز أجمل مفاجأة لفرح 💖</h1>
      </div>
    );
  }

  if (!isUnlocked) {
    return (
      <div className="password-page" dir="rtl">
        <audio id="loveAudio" loop preload="auto">
          <source src="/love.mp3" type="audio/mpeg" />
        </audio>

        <div className="bg-orb orb-1"></div>
        <div className="bg-orb orb-2"></div>
        <div className="bg-orb orb-3"></div>

        <div className="floating-hearts" aria-hidden="true">
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
          <span>❤</span>
        </div>

        <div className="password-card glass">
          <div className="password-top-image">
            <img src="/profile.jpg" alt="فرح" />
            <div className="password-image-overlay"></div>
          </div>

          <div className="lock-icon">🔐</div>
          <div className="cute-badge">💖 خاص بفرح</div>

          <h1>اكتبي كلمة السر يا أجمل فروحه</h1>

          <p className="password-subtext">
            الموقع ده معمول مخصوص ليكي يا فرح... ومش هيفتح غير بكلمة السر ♥️
          </p>

          <form onSubmit={handleUnlock} className="password-form">
            <input
              type="password"
              placeholder="اكتبي كلمة السر هنا"
              value={enteredPassword}
              onChange={(e) => setEnteredPassword(e.target.value)}
            />
            <button type="submit">دخول الموقع يا فروحه ❤️</button>
          </form>

          {error && <div className="error-text">{error}</div>}
        </div>
      </div>
    );
  }

  return (
    <div className="page" dir="rtl">
      <audio id="loveAudio" loop preload="auto">
        <source src="/love.mp3" type="audio/mpeg" />
      </audio>

      <div className="bg-orb orb-1"></div>
      <div className="bg-orb orb-2"></div>
      <div className="bg-orb orb-3"></div>

      <div className="floating-hearts" aria-hidden="true">
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
        <span>❤</span>
      </div>

      <main className="container">
        <section className="hero-banner glass">
          <div className="hero-banner-text">
            <span className="small-badge">✨ نسخة مخصوص لفرح</span>
            <h1>
              {content.heroName}
              <span>{content.heroSub}</span>
            </h1>

            <TypingText text={content.cuteText} className="typing-line" />

            <p>{content.heroText}</p>

            <div className="top-actions">
              <button className="btn btn-primary" onClick={toggleMusic}>
                {isPlaying ? "إيقاف الأغنية" : "تشغيل الأغنية"}
              </button>

              <button
                className="btn btn-secondary"
                onClick={() =>
                  document
                    .getElementById("counterSection")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                انزلي تحت
              </button>
            </div>
          </div>

          <div className="hero-banner-image">
            <img src="/profile.jpg" alt="فرح" />
            <div className="hero-banner-overlay"></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card glass">
            <strong>{counter.days}</strong>
            <span>يوم حب</span>
          </div>
          <div className="stat-card glass cute-counter-card">
            <div className="pulse-ring"></div>
            <strong>{counter.hours}</strong>
            <span>ساعة قرب</span>
          </div>
          <div className="stat-card glass">
            <strong>{memoryCards.length}</strong>
            <span>صورة وذكرى</span>
          </div>
          <div className="stat-card glass">
            <strong>∞</strong>
            <span>حب</span>
          </div>
        </section>

        <section className="cute-facts-grid">
          {cuteFacts.map((item, index) => (
            <div className="cute-fact-card glass" key={index}>
              <h4>{item.title}</h4>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <section className="full-cover-section glass">
          <div className="full-cover-image">
            <img src="/profile.jpg" alt="فرح" />
            <div className="full-cover-overlay"></div>
          </div>

          <div className="full-cover-content">
            <div className="scene-pill">{content.meetTitle}</div>
            <div className="scene-date">{content.meetDate}</div>
            <h2>{content.heroName}</h2>
            <h3>{content.heroSub}</h3>
            <p>{content.heroText}</p>
          </div>
        </section>

        <section className="huge-counter-section glass" id="counterSection">
          <span className="small-badge">⏳ عداد الحب</span>
          <h2>{content.timerTitle}</h2>
          <p>{content.timerText}</p>

          <div className="huge-counter-grid">
            <div className="huge-counter-box animated-counter">
              <strong>{counter.days}</strong>
              <span>يوم</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.hours}</strong>
              <span>ساعة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.minutes}</strong>
              <span>دقيقة</span>
            </div>
            <div className="huge-counter-box animated-counter">
              <strong>{counter.seconds}</strong>
              <span>ثانية</span>
            </div>
          </div>

          <div className="music-mini-bar giant-music-bar">
            <div className="music-mini-left">
              <div className={`disc ${isPlaying ? "spin" : ""}`}>🎵</div>
              <div>
                <strong>أغنيتنا</strong>
                <small>هتشتغل لو المتصفح سمح</small>
              </div>
            </div>

            <button className="mini-play-btn" onClick={toggleMusic}>
              {isPlaying ? "Pause" : "Play"}
            </button>
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">💌 رسالة من ياسو لفروحه</span>
          <h2>كل الكلام ده ليكي يا فرح</h2>
          <p>{content.longMessage}</p>
        </section>

        <section className="love-columns">
          <div className="love-column-card glass">
            <h3>حاجات بحبها في فرح</h3>
            <ul>
              {reasons.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="love-column-card glass">
            <h3>أنا لما بكون معاكي</h3>
            <ul>
              <li>مرتاح</li>
              <li>مبسوط</li>
              <li>مطمّن</li>
              <li>بحب الدنيا</li>
              <li>بضحك من قلبي</li>
              <li>حاسس بالأمان</li>
              <li>نفسي الوقت ما يخلصش</li>
              <li>قلبي بيهدى</li>
            </ul>
          </div>
        </section>

        <section className="timeline-section glass">
          <div className="section-head">
            <h3>Timeline الحكاية</h3>
            <p>حكاية ياسو وفروحه من أول يوم لحد دلوقتي</p>
          </div>

          <div className="timeline-list">
            {timelineItems.map((item, index) => (
              <div className="timeline-item" key={index}>
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                  <small>{item.date}</small>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">🫀 دعوة من القلب</span>
          <h2>آمين يا رب</h2>
          <p>{content.prayerText}</p>
          <p style={{ marginTop: "12px" }}>
            كل لما تشوفيها قولي آمييين ♥️🥺
          </p>
          <p style={{ marginTop: "12px" }}>{content.dateLine}</p>
          <p style={{ marginTop: "12px" }}>{content.ringText}</p>
        </section>

        <section className="wide-message glass">
          <span className="small-badge">👨‍👩‍👧‍👦 أسماء حلوة</span>
          <h2>يزن وزين وريان ورزان وكيان وعيون وعهد ♥️🫀🌎</h2>
          <p>
            {peopleNames.join(" ♥️ ")}
          </p>
        </section>

        <section className="reels-section glass">
          <div className="section-head slider-head">
            <div>
              <h3>ألبوم فرح</h3>
              <p>15 صورة وذكرى وكلام من القلب لفرح</p>
            </div>

            <div className="slider-buttons">
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: 360, behavior: "smooth" });
                }}
              >
                ←
              </button>
              <button
                className="slider-btn"
                onClick={() => {
                  const slider = document.getElementById("cardsSlider");
                  slider?.scrollBy({ left: -360, behavior: "smooth" });
                }}
              >
                →
              </button>
            </div>
          </div>

          <div className="cards-slider" id="cardsSlider">
            {memoryCards.map((card, index) => (
              <button
                key={card.id}
                className="animated-text-card slider-card"
                onClick={() => setSelectedCard(card)}
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <div className="animated-card-image">
                  <img src={card.image} alt={card.title} />
                </div>

                <div className="animated-card-body">
                  <small>{card.date}</small>
                  <h4>{card.title}</h4>
                  <p>{card.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="big-quotes-section glass">
          <div className="quote-box">
            “فرحت ياسين ♥️🥺”
          </div>
          <div className="quote-box">
            “فروحه لياسو وياسو لفروحه ♥️🥺”
          </div>
          <div className="quote-box">
            “يارب اجعلنا نصيب بعض ♥️🥺”
          </div>
        </section>

        <section className="gallery-grid-section glass">
          <div className="section-head">
            <h3>جاليري فرح</h3>
            <p>صور أكتر بشكل أنضف وأوسع وأجمل</p>
          </div>

          <div className="big-gallery-grid">
            {memoryCards.map((item) => (
              <button
                key={item.id}
                className="big-gallery-card"
                onClick={() => setSelectedCard(item)}
              >
                <img src={item.image} alt={item.title} />
                <div className="big-gallery-overlay">
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="extra-love-section glass">
          <div className="extra-love-card glass">
            <h3>وجودك فرق</h3>
            <p>وجودك في حياتي خلى كل حاجة أخف وأحلى وأهدى ❤️</p>
          </div>
          <div className="extra-love-card glass">
            <h3>قلبي مطمّن</h3>
            <p>لأنك ساكنة فيه ومفيش مكان فيه لحد غيرك 💖</p>
          </div>
          <div className="extra-love-card glass">
            <h3>أجمل قدر</h3>
            <p>إنتي أحلى صدفة، وأغلى نصيب، وأجمل هدية من ربنا 🌷</p>
          </div>
        </section>

        <section className="final-cute-section glass">
          <h2>وفي الآخر…</h2>
          <p>
            يا فرح، إنتي أجمل حاجة حصلتلي، وأحن قلب عرفته، وأطيب روح قربت مني،
            وربنا يديمك نعمة في عمري وما يحرمنيش منك أبدًا ♥️
          </p>
          <p style={{ marginTop: "12px" }}>{content.footerText}</p>
        </section>

        <button
          className="back-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          ↑
        </button>
      </main>

      {selectedCard && (
        <div className="modal" onClick={() => setSelectedCard(null)}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={() => setSelectedCard(null)}>
              ×
            </button>

            <div className="modal-image">
              <img src={selectedCard.image} alt={selectedCard.title} />
            </div>

            <div className="modal-content">
              <span className="modal-chip">💌 ذكرى مختارة</span>
              <small>{selectedCard.date || "ذكرى جميلة"}</small>
              <h3>{selectedCard.title}</h3>
              <p>{selectedCard.text}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}