import { useEffect, useState, type ReactNode } from "react";
import {
  Clock, Users, MessageSquareOff, ShieldAlert, TrendingUp, Check, X, PlayCircle, ListChecks,
  NotebookPen, Copy, LayoutTemplate, Send, CalendarClock, MessagesSquare, ChevronDown, ArrowRight,
} from "lucide-react";
import { BOT_LINK, EARLY_END, LAUNCH, countdown, getPhase, payLink, type Phase } from "@/lib/phase";
import { GalleryCarousel, type GalleryPhoto } from "@/components/gallery-carousel";

const heroPhoto = "/img/01-pershyi-ekran.jpg";
const authorPhoto = "/img/02-pro-avtorku.jpg";

const galleryPhotos: GalleryPhoto[] = [
  { src: "/img/galereya-1.jpg", width: 422, height: 548, alt: "Астрологічний допис про рідкісну конфігурацію на небі із зображенням Урана" },
  { src: "/img/galereya-2.jpg", width: 420, height: 560, alt: "Допис «Знайдіть свій рік народження» з портретом Юлії Полінчик" },
  { src: "/img/galereya-3.jpg", width: 408, height: 500, alt: "Допис про натальну карту та ChatGPT з портретом Юлії Полінчик" },
  { src: "/img/galereya-4.jpg", width: 426, height: 495, alt: "Астрологічний допис зі схемою фаз Місяця навколо Сонця" },
  { src: "/img/galereya-5.jpg", width: 1000, height: 1419, alt: "Приклад астрологічної гри «Зайва доля» із завданням про чотири натальні карти" },
  { src: "/img/galereya-6.jpg", width: 1000, height: 1504, alt: "Екран астрологічної гри з натальною картою С та секретним конвертом" },
];

function Heading({ text, hero, as: Tag = "h2" }: { text: string; hero?: boolean; as?: "h1" | "h2" }) {
  const parts = text.split("*");
  return (
    <Tag className={`h-display ${hero ? "h-hero" : ""}`}>
      {parts.map((p, i) => (i % 2 ? <em key={i}>{p}</em> : <span key={i}>{p}</span>))}
    </Tag>
  );
}

function Buttons({ phase, label, center }: { phase: Phase; label: string; center?: boolean }) {
  return (
    <div className={`btn-row ${center ? "sm:justify-center" : ""}`}>
      <a className="btn btn-primary" href={payLink(phase)} target="_blank" rel="noopener noreferrer">
        {phase === "A" ? "Отримати безкоштовні уроки" : label}
      </a>
      {phase !== "A" && label !== "__none" && (
        <a className="btn btn-secondary" href={BOT_LINK} target="_blank" rel="noopener noreferrer">Безкоштовні уроки</a>
      )}
    </div>
  );
}
function PrimaryOnly({ phase, label }: { phase: Phase; label: string }) {
  return (
    <div className="btn-row">
      <a className="btn btn-primary" href={payLink(phase)} target="_blank" rel="noopener noreferrer">
        {phase === "A" ? "Отримати безкоштовні уроки" : label}
      </a>
    </div>
  );
}

function R({ children, i = 0, className = "" }: { children: ReactNode; i?: number; className?: string }) {
  return <div className={`reveal ${className}`} style={{ ["--d" as string]: `${i * 120}ms` }}>{children}</div>;
}

function Head({ kicker, text, center }: { kicker?: string; text: string; center?: boolean }) {
  return (
    <R className={`mb-12 md:mb-16 ${center ? "mx-auto text-center flex flex-col items-center" : ""} txt`}>
      {kicker && <p className="kicker mb-5">{kicker}</p>}
      <Heading text={text} />
      <div className="gold-line" />
    </R>
  );
}

export function Index() {
  const [now, setNow] = useState(() => Date.now());
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    const onScroll = () => setSticky(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => { clearInterval(t); window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);
  const phase = getPhase(now);

  return (
    <main className="pb-24 md:pb-0">
      {/* 1 HERO */}
      <section className="sec sec-dark md:min-h-[92vh] flex items-center">
        <div className="wrap w-full grid gap-12 md:grid-cols-[1.35fr_1fr] md:items-center lg:gap-20">
          <div>
            <R><p className="kicker mb-6">Міні-курс від школи «Ураніанець»</p></R>
            <R i={1}><Heading as="h1" hero text="Штучний інтелект працює на мене. Навчу, щоб працював і *на вас*" /></R>
            <R i={2}>
              <p className="mt-6 md:mt-8 txt muted">Тексти вашим голосом, дизайн, фотосесії й контент-план зі ШІ. Без технічного досвіду.</p>
            </R>
            <R i={3}>
              <ul className="mt-6 md:mt-8 flex flex-wrap gap-2.5">
                {["Claude і ChatGPT", "6 місяців доступу", "Чат підтримки"].map((c) => (
                  <li key={c} className="card-d px-4 py-2 text-[15px] !rounded-full">{c}</li>
                ))}
              </ul>
            </R>
            <R i={4}>
              <div className="mt-6 md:mt-8">
                {phase === "C" ? (
                  <b className="num text-primary text-3xl">45 €</b>
                ) : (
                  <>
                    <PriceGroup size="text-2xl" />
                    <p className="mt-2 text-[14px] muted">{phase === "A" ? "старт продажів 7 грудня о 19:00" : "знижка діє до 10 грудня 23:00"}</p>
                  </>
                )}
              </div>
              <div className="mt-6"><Buttons phase={phase} label="Хочу на курс" /></div>
            </R>
          </div>
          <R i={2} className="w-full max-w-[360px] mx-auto md:max-w-none">
            <div className="gborder"><div className="ph aspect-[4/5]">
              <img src={heroPhoto} alt="Юлія Полінчик в окулярах і білому костюмі тримає відкритий ноутбук" width={1400} height={1750} fetchPriority="high" className="object-top" />
            </div></div>
          </R>
        </div>
      </section>

      {/* 2 TRUST */}
      <section className="sec sec-light">
        <div className="wrap grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {[["11 800", "", "підписників у блозі"], ["7", "", "потоків школи «Ураніанець»"], ["6", " років", "викладаю"], ["500+", "", "випускників"]].map(([n, u, l], i) => (
            <R key={l} i={i} className="text-center lg:border-l lg:first:border-l-0 border-line px-2">
              <div className="num text-[clamp(2.4rem,7vw,3.6rem)] text-on-light">{n}{u && <em className="text-teal">{u}</em>}</div>
              <div className="mt-3 text-on-light-muted text-[15px] md:text-[16px]">— {l}</div>
            </R>
          ))}
        </div>
      </section>

      {/* 3 PAIN */}
      <section className="sec sec-dark">
        <div className="wrap">
          <Head text="Чи *впізнаєте* себе?" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {[
              [Clock, "Один пост забирає години, а потім ще стільки ж іде на оформлення."],
              [Users, "Ви не любите вести соцмережі, але без них немає клієнтів."],
              [MessageSquareOff, "Пробували ChatGPT, але тексти виходять «не ваші»: безликі, як у всіх."],
              [ShieldAlert, "Боїтеся, що ШІ наплутає позиції планет або вигадає факти."],
              [TrendingUp, "Відчуваєте, що світ біжить уперед, а ви трохи відстаєте."],
            ].map(([Icon, t], i) => {
              const I = Icon as typeof Clock;
              return (
                <R key={i} i={i % 3}>
                  <div className="card-d h-full p-7">
                    <I strokeWidth={1.5} className="size-7 text-primary" aria-hidden />
                    <p className="mt-5">{t as string}</p>
                  </div>
                </R>
              );
            })}
          </div>
          <R><p className="mt-14 txt text-[clamp(1.15rem,2.4vw,1.4rem)]"><span className="hl-dark">Якщо хоч один пункт про вас, цей курс створений саме для вас.</span></p></R>
        </div>
      </section>

      {/* 4 BEFORE/AFTER */}
      <section className="sec sec-light sec-mint">
        <div className="wrap">
          <Head text="Було / *стало*" />
          {(() => {
            const rows = [
              ["Один пост з оформленням", "2–3 години", "15–20 хвилин"],
              ["Контент-план на місяць", "кілька вечорів", "20 хвилин"],
              ["Анкета для клієнта", "година в Canva", "кілька хвилин"],
              ["Сайт для послуг", "сотні євро дизайнеру", "20 хвилин самостійно"],
              ["Рутина з поштою і календарем", "щодня вручну", "налаштували один раз"],
            ];
            return (
              <>
                <R className="hidden md:block">
                  <div className="grid grid-cols-[1.2fr_1fr_1fr] gap-4">
                    <div className="pt-[4.1rem]">{rows.map((r) => <div key={r[0]} className="h-20 flex items-center border-t border-line pr-4 text-[18px]">{r[0]}</div>)}</div>
                    <div className="card-l p-0 overflow-hidden">
                      <div className="kicker !text-on-light-muted px-7 h-16 flex items-center">було</div>
                      {rows.map((r) => <div key={r[0]} className="px-7 h-20 flex items-center border-t border-line text-on-light-muted line-through decoration-1 decoration-on-light-muted/50">{r[1]}</div>)}
                    </div>
                    <div className="card-l p-0 overflow-hidden !border-2 !border-teal">
                      <div className="kicker px-7 h-16 flex items-center">стало</div>
                      {rows.map((r) => <div key={r[0]} className="px-7 h-20 flex items-center gap-3 border-t border-line font-medium"><Check strokeWidth={1.5} className="size-5 text-teal shrink-0" />{r[2]}</div>)}
                    </div>
                  </div>
                </R>
                <div className="md:hidden grid gap-5">
                  {rows.map((r, i) => (
                    <R key={r[0]} i={i % 2}>
                      <div className="card-l p-6">
                        <p className="font-display font-extrabold uppercase leading-tight text-[17px]">{r[0]}</p>
                        <div className="mt-4 grid grid-cols-2 gap-3 text-[15px]">
                          <div className="rounded-2xl bg-mint p-4"><div className="kicker !text-on-light-muted !text-[11px] mb-1">було</div>{r[1]}</div>
                          <div className="rounded-2xl border-2 border-teal p-4"><div className="kicker !text-[11px] mb-1">стало</div>{r[2]}</div>
                        </div>
                      </div>
                    </R>
                  ))}
                </div>
              </>
            );
          })()}
        </div>
      </section>

      {/* 5 GALLERY */}
      <section className="sec sec-dark gallery-section">
        <div className="wrap">
          <R className="txt"><Heading text="Це зроблено зі *штучним інтелектом*" /><div className="gold-line" /></R>
          <R i={1}><p className="mt-8 mb-8 txt muted">Анімовані пости, сторіс, рілс, анкети і навіть цей сайт. Усьому цьому ви навчитесь на курсі.</p></R>
          <GalleryCarousel photos={galleryPhotos} />
        </div>
      </section>

      {/* 6 PROGRAM */}
      <section className="sec sec-light">
        <div className="wrap">
          <Head text="Чого ви *навчитесь*" />
          <div className="grid gap-4 max-w-[860px]">
            {[
              ["Почнемо з нуля.", "Зареєструємося в Claude і ChatGPT, розберемось, де що натискати, чим вони відрізняються і чи потрібна вам платна версія."],
              ["Тексти, які звучать як ви.", "Як правильно писати промпт і як взагалі спілкуватися зі штучним інтелектом, щоб він не видавав воду, а давав результат. Навчимо його писати пости й тексти вашим голосом, так, що ніхто не відрізнить."],
              ["Ваш власний дизайн і анімація.", "Налаштуємо дизайн під ваш смак один раз, а далі за 5 хвилин ви створюватимете й редагуватимете пости вашим голосом і у вашому стилі: каруселі, сторіс, рілс, презентації, таблички, анкети для клієнтів, міні-додатки тощо. А ще анімуватимете пости, сторіс і рілс."],
              ["Ваш AI-аватар і фотосесії без фотографа.", "Створимо ваш цифровий аватар, і ви зможете робити реалістичні фото себе в будь-якому образі й локації: для постів, сторіс, обкладинок і реклами. Більше не треба платити великі гроші за фотосесії, шукати фотографа чи ніяковіти перед камерою. Мало фото або не любите фотографуватися? Зі штучним інтелектом це вже не проблема."],
              ["Контент-план і маркетингова стратегія.", "Як скласти контент-план і стратегію, щоб більше не сидіти над питанням «а що сьогодні викласти»."],
              ["Автоматизація рутини.", "Ви навчитеся віддавати штучному інтелекту ту рутину, яка щодня з'їдає ваш час. Він може розібрати й розсортувати пошту, зібрати оплати клієнтів у табличку, підготувати відповіді на листи, знайти потрібний файл і зробити з нього конспект, розкласти завдання в календар, розсортувати фотографії і навіть щотижня сам пропонувати вам ідеї для постів. Ви налаштовуєте один раз, а далі він працює за вас."],
              ["Безпека і конфіденційність.", "Що можна давати штучному інтелекту, а що ні, і як захистити свої дані та дані клієнтів."],
              ["Сайт за 20 хвилин.", "Без дизайнера і програміста, як оцей, на якому ви зараз."],
              ["Фішки та секрети.", "Те, що я сама використовую щодня в роботі з текстами і чого не знайдете в безкоштовних відео."],
              ["Секретний урок.", "Що в ньому, дізнаєтесь усередині курсу))"],
            ].map(([t, b], i) => (
              <R key={t} i={i % 3}>
                <details className="card-l group px-6 md:px-8">
                  <summary className="flex cursor-pointer list-none items-center gap-5 py-6 [&::-webkit-details-marker]:hidden">
                    <b className="flex-1 text-[17px] md:text-[19px]">{t}</b>
                    <ChevronDown strokeWidth={1.5} className="size-6 text-teal transition-transform duration-300 group-open:rotate-180 shrink-0" />
                  </summary>
                  <p className="pb-7 text-on-light-muted">{b}</p>
                </details>
              </R>
            ))}
          </div>
          <R className="mt-12"><PrimaryOnly phase={phase} label="Хочу на курс" /></R>
        </div>
      </section>

      {/* 7 FOR WHOM */}
      <section className="sec sec-dark">
        <div className="wrap">
          <Head text="Для кого *цей курс*" />
          <div className="grid gap-10 md:grid-cols-2">
            {[
              { t: "Підійде вам, якщо:", ok: true, items: ["Ви астролог, таролог, езотерик, коуч чи інший експерт і ведете соцмережі.", "Ви любите астрологію і хочете глибше розбиратися у своїй карті.", "Ви не програмуєте і не хочете розбиратися зі складними інструментами.", "Ви хочете звільнити час для консультацій, навчання і життя."] },
              { t: "Не підійде, якщо:", ok: false, items: ["Ви чекаєте, що ШІ все зробить сам, без вашої участі.", "Ви вже щодня працюєте з Claude, конекторами і автоматизацією."] },
            ].map((col) => (
              <div key={col.t}>
                <R><h3 className="kicker !text-[13px] mb-6">{col.t}</h3></R>
                <div className="grid gap-4">
                  {col.items.map((it, i) => (
                    <R key={it} i={i}>
                      <div className={`card-d p-6 flex gap-4 ${col.ok ? "" : "opacity-90"}`}>
                        <span className={`size-9 shrink-0 rounded-full border flex items-center justify-center ${col.ok ? "border-teal-light text-teal-light" : "border-primary text-primary"}`}>
                          {col.ok ? <Check strokeWidth={1.5} className="size-5" /> : <X strokeWidth={1.5} className="size-5" />}
                        </span>
                        <p>{it}</p>
                      </div>
                    </R>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8 WHAT YOU GET */}
      <section className="sec sec-light sec-mint">
        <div className="wrap">
          <Head text="Що ви *отримаєте*" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              [PlayCircle, "Уроки з записом екрана: ви бачите кожен мій крок і повторюєте."],
              [ListChecks, "Домашнє завдання після кожного уроку, щоб не просто дивитися, а одразу робити."],
              [NotebookPen, "Робочий зошит із чек-листом."],
              [Copy, "Готові промпти, які можна копіювати й використовувати."],
              [LayoutTemplate, "Приклади створення постів і анкет для клієнтів."],
            ].map(([Icon, t], i) => {
              const I = Icon as typeof Clock;
              return (
                <R key={i} i={i % 3}>
                  <div className="card-l h-full p-7">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-mint"><I strokeWidth={1.5} className="size-6 text-teal" /></span>
                    <p className="mt-5">{t as string}</p>
                  </div>
                </R>
              );
            })}
          </div>
          <R className="mt-20 mb-8"><h3 className="font-display font-extrabold uppercase text-[clamp(1.4rem,3vw,1.9rem)] leading-tight">Як проходить навчання</h3></R>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              [Send, "Усі уроки чекають на вас у закритому Telegram-каналі."],
              [CalendarClock, "Доступ на 6 місяців, до кінця травня 2027 року: проходите у своєму темпі і повертаєтесь до уроків, коли треба."],
              [MessagesSquare, "Чат підтримки, де можна поставити питання."],
            ].map(([Icon, t], i) => {
              const I = Icon as typeof Clock;
              return (
                <R key={i} i={i}>
                  <div className="card-l h-full p-6 flex gap-4 text-[16px]">
                    <I strokeWidth={1.5} className="size-6 text-primary shrink-0 mt-0.5" />
                    <p>{t as string}</p>
                  </div>
                </R>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9 AUTHOR */}
      <section className="sec sec-dark">
        <div className="wrap grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:items-center lg:gap-20">
          <R className="w-full max-w-[380px] mx-auto md:max-w-none">
            <div className="gborder arch !p-[1.5px]"><div className="ph arch aspect-[4/5]">
              <img src={authorPhoto} alt="Портрет Юлії Полінчик у білому костюмі з ноутбуком у руках" width={1400} height={1750} loading="lazy" decoding="async" className="object-top" />
            </div></div>
          </R>
          <div>
            <R><Heading text="Привіт, я *Юлія Полінчик*" /><div className="gold-line" /></R>
            <div className="mt-8 grid gap-5 txt">
              <R i={1}><p className="text-[clamp(1.1rem,2.2vw,1.3rem)]"><span className="hl-dark">Астролог-викладач і засновниця школи «Ураніанець».</span></p></R>
              <R i={2}><p className="muted">Я ураніанка. Уран — моя кармічна планета, і це не лише астрологія, а й новітні технології та штучний інтелект, тому ця тема завжди мене захоплювала.</p></R>
              <R i={3}><p className="muted">Останній рік я займаюся ШІ професійно: роблю AI-фотосесії, AI-мультфільми, AI UGC-контент, виконую замовлення і маю рекламні інтеграції саме зі штучним інтелектом. Я сама зробила собі сайт, чат-бота і автоматизацію.</p></R>
              <R i={4}><p className="muted">Усе, що є в програмі, я особисто перевірила на власному досвіді. І хочу поділитися цим з вами, щоб ви не залишилися позаду, а були в темі.</p></R>
            </div>
          </div>
        </div>
      </section>

      {/* 10 PRICE */}
      <section className="sec sec-light" id="price">
        <div className="wrap">
          <Head text="Вартість *курсу*" center />
          <R>
            <div className="card-l mx-auto max-w-[640px] p-7 md:p-12 text-center !border-2 !border-primary/60 hover:!translate-y-0 relative">
              {phase === "A" && <p className="kicker mb-6">Старт продажів 7 грудня о 19:00</p>}
              {phase !== "C" && (
                <div className="mb-8">
                  <p className="text-on-light-muted text-[15px] mb-4">{phase === "A" ? "До старту продажів" : "До кінця знижки"}</p>
                  <Timer ms={(phase === "A" ? LAUNCH : EARLY_END) - now} />
                </div>
              )}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
                {phase !== "C" && <s className="num old-price text-[clamp(1.6rem,5vw,2.2rem)]">45 €</s>}
                <div className="num text-[clamp(4rem,14vw,6.5rem)] text-on-light">{phase === "C" ? "45" : "32"} <em className="text-teal">€</em></div>
                {phase !== "C" && <span className="badge-off">−29%</span>}
              </div>
              {phase === "A" && <p className="mt-3 text-on-light-muted">до 10 грудня 23:00, далі 45 €</p>}
              {phase === "B" && <p className="mt-3 text-on-light-muted">до 10 грудня 23:00, далі 45 €</p>}
              <ul className="mt-9 grid gap-3.5 text-left max-w-[420px] mx-auto">
                {["Усі уроки курсу і секретний урок", "Домашні завдання після кожного уроку", "Робочий зошит із чек-листом", "Готові промпти і приклади", "Доступ на 6 місяців і чат підтримки"].map((l) => (
                  <li key={l} className="flex gap-3"><Check strokeWidth={1.5} className="size-5 text-teal shrink-0 mt-1" />{l}</li>
                ))}
              </ul>
              <div className="mt-10"><Buttons phase={phase} label="Забрати курс" center /></div>
            </div>
          </R>
        </div>
      </section>

      {/* 11 FAQ */}
      <section className="sec sec-dark">
        <div className="wrap">
          <Head text="Часті *питання*" />
          <div className="grid gap-4 max-w-[860px]">
            {[
              ["Я зовсім не дружу з технікою. Я впораюся?", "Так. Курс створений саме для тих, хто не програмує. Ви бачите кожен крок на екрані і повторюєте."],
              ["Чи потрібно платити за Claude або ChatGPT?", "Для більшості уроків достатньо безкоштовних версій. Платна підписка знадобиться для створення сайту і деяких функцій автоматизації, а для AI-аватара потрібен окремий платний сервіс. Це 3 уроки з 15. Усе це оплачується окремо і не входить у вартість курсу."],
              ["Я таролог / коуч, не астролог. Мені підійде?", "Так. Приклади астрологічні, але принципи роботи з ШІ однакові для будь-якого експерта."],
              ["Чи не замінить ШІ астрологів?", "Ні. ШІ не має вашого досвіду. На курсі ви навчитеся використовувати його як помічника, а автором залишитесь ви."],
              ["Чи безпечно давати ШІ дані клієнтів?", "На курсі є окрема тема про безпеку і конфіденційність: що можна передавати ШІ, а що ні."],
              ["Як я отримаю доступ?", "Одразу після оплати ви отримаєте посилання на закритий Telegram-канал з уроками. Доступ на 6 місяців, до кінця травня 2027 року."],
            ].map(([q, a], i) => (
              <R key={q} i={i % 3}>
                <details className="card-d group px-6 md:px-8">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-6 [&::-webkit-details-marker]:hidden">
                    <b className="flex-1 text-[17px] md:text-[19px]">{q}</b>
                    <ChevronDown strokeWidth={1.5} className="size-6 text-teal-light transition-transform duration-300 group-open:rotate-180 shrink-0" />
                  </summary>
                  <p className="pb-7 muted">{a}</p>
                </details>
              </R>
            ))}
          </div>
        </div>
      </section>

      {/* 12 FINAL */}
      <section className="sec sec-light sec-mint">
        <div className="wrap text-center flex flex-col items-center">
          <R className="max-w-[860px]"><Heading text="Поки одні кажуть «ШІ тупий», інші вже *попереду*" /></R>
          <R i={1}><div className="gold-line mx-auto" /></R>
          <R i={2}><p className="mt-8 txt mx-auto text-on-light-muted">Штучний інтелект, який пише вашим голосом, робить контент і оформлення замість вас і звільняє <span className="hl-light text-on-light">години для консультацій, навчання і життя</span>.</p></R>
          <R i={3} className="mt-10 w-full"><Buttons phase={phase} label="Хочу на курс" center /></R>
        </div>
      </section>

      <div className={`sticky-bar ${sticky ? "show" : ""}`} aria-hidden={!sticky}>
        <a className="btn btn-primary" href={payLink(phase)} target="_blank" rel="noopener noreferrer" tabIndex={sticky ? 0 : -1}>
          {phase === "A" ? "Отримати безкоштовні уроки" : "Хочу на курс"} <ArrowRight strokeWidth={1.5} className="size-5" />
        </a>
      </div>
    </main>
  );
}

function Timer({ ms }: { ms: number }) {
  const c = countdown(ms);
  const cells: [number, string][] = [[c.d, "днів"], [c.h, "годин"], [c.m, "хвилин"], [c.s, "секунд"]];
  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3" role="timer">
      {cells.map(([v, l]) => (
        <div key={l} className="rounded-2xl bg-mint py-4 px-1">
          <div className="num text-[clamp(1.8rem,7vw,2.8rem)] text-on-light tabular-nums">{String(v).padStart(2, "0")}</div>
          <div className="mt-1.5 text-[11px] sm:text-[13px] text-on-light-muted sm:uppercase sm:tracking-[0.12em]"><em>{l}</em></div>
        </div>
      ))}
    </div>
  );
}

function PriceGroup({ size }: { size: string }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 align-middle">
      <s className="num old-price text-lg">45 €</s>
      <b className={`num text-primary ${size}`}>32 €</b>
      <span className="badge-off">−29%</span>
    </span>
  );
}
