import Image from "next/image";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  CircleDollarSign,
  Home,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sun,
  Youtube
} from "lucide-react";
import { canDo, comparison, faq, features, flow, heroCards, roomTours, voices, youtubeIntro } from "../data/content";

function ToneButton({ tone, children }) {
  const toneClass = tone === "gold" ? "bg-gold text-white hover:bg-goldDeep" : "bg-navy text-white hover:bg-navyDeep";
  return (
    <a className={`inline-flex h-11 items-center justify-center gap-2 rounded px-5 text-sm font-semibold transition ${toneClass}`} href="#reserve">
      {children}
      <ChevronRight size={16} />
    </a>
  );
}

function VideoCard({ item, compact = false }) {
  const tags = Array.isArray(item[5]) ? item[5] : [];
  return (
    <article className="min-w-0">
      <div className="image-soft relative aspect-[16/10] overflow-hidden rounded border border-line bg-white">
        <Image src={item[1]} alt="" fill className="object-cover" sizes="(max-width: 768px) 90vw, 260px" />
        <span className="play-button" aria-hidden />
        <span className="absolute right-1.5 bottom-1.5 rounded-sm bg-black/75 px-1.5 py-0.5 text-[10px] font-bold text-white">{item[4]}</span>
        <span className="absolute left-1.5 top-1.5 rounded-sm bg-white/85 px-1.5 py-0.5 text-[10px] font-bold text-navy">{item[0]}</span>
      </div>
      <p className={`mt-2 font-semibold leading-snug ${compact ? "text-xs" : "text-sm"}`}>{item[2]}</p>
      <p className={`${compact ? "text-[11px]" : "text-xs"} mt-1 leading-snug text-ink/80`}>{item[3]}</p>
      {typeof item[5] === "string" ? <p className="mt-1 text-[11px] text-ink/60">{item[5]}</p> : null}
      {tags.length > 0 ? (
        <div className="mt-2 flex flex-wrap gap-1">
          {tags.map((tag) => (
            <span key={tag} className="rounded bg-[#f4efe7] px-2 py-0.5 text-[10px] text-ink/75">{tag}</span>
          ))}
        </div>
      ) : null}
    </article>
  );
}

export default function HomePage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1500px] items-center justify-between px-5 lg:px-8">
          <a className="font-script text-[28px] italic leading-none" href="#">Viehouse</a>
          <nav className="hidden items-center gap-8 text-xs font-semibold tracking-wide md:flex">
            <a href="#model">モデルハウス</a>
            <a href="#compare">比較表</a>
            <a href="#works">施工事例</a>
            <a href="#voice">お客様の声</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="hidden h-10 items-center gap-2 rounded border border-gold bg-gold px-5 text-sm font-bold text-white md:inline-flex" href="#reserve">
            <CalendarDays size={17} />来場予約
          </a>
          <button className="inline-flex h-10 w-10 items-center justify-center rounded border border-line md:hidden" aria-label="メニュー">
            <Menu size={20} />
          </button>
        </div>
      </header>

      <section className="relative mx-auto max-w-[1500px] overflow-hidden border-x border-line bg-white">
        <div className="relative grid min-h-[650px] grid-cols-1 md:grid-cols-2">
          {heroCards.map((card) => (
            <div key={card.label} className="relative min-h-[520px] md:min-h-[650px]">
              <Image src={card.image} alt="" fill priority className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-white/88" />
            </div>
          ))}
          <div className="absolute inset-x-0 top-8 z-10 px-5 text-center">
            <p className="text-sm font-bold">埼玉で“自分らしい家づくり”をしたいあなたへ。</p>
            <h1 className="section-title mt-5 text-[34px] leading-[1.75] md:text-[48px]">2つの暮らしを<br />見て、比べて、体感してください。</h1>
            <p className="mt-2 text-sm font-semibold leading-7 md:text-base">プロヴァンススタイルとスマートハウスの<br className="md:hidden" />2棟のモデルハウス見学受付中</p>
          </div>
          <div className="absolute left-1/2 top-[310px] z-20 flex h-36 w-36 -translate-x-1/2 items-center justify-center rounded-full border border-gold bg-white/95 p-5 text-center text-xs font-bold leading-6 shadow-soft md:top-[315px] md:h-40 md:w-40">
            あなたは<br />どちらの暮らしに<br />惹かれますか？
          </div>
          <div className="absolute inset-x-4 bottom-6 z-20 grid gap-5 md:grid-cols-2">
            {heroCards.map((card) => (
              <article key={card.label} className="paper-panel rounded-md p-6 text-center md:p-7">
                <p className={`font-serifjp text-lg ${card.tone === "gold" ? "text-goldDeep" : "text-navy"}`}>{card.label}</p>
                <h2 className="section-title mt-2 text-xl font-bold">{card.title}</h2>
                <p className="mx-auto mt-4 max-w-[360px] text-sm font-semibold leading-7">{card.body}</p>
                <div className="mt-5"><ToneButton tone={card.tone}>{card.button}</ToneButton></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1500px] gap-0 border-x border-line bg-[#fbf7f0] lg:grid-cols-[1.05fr_.95fr]">
        <div className="space-y-4 border-r border-line p-4 md:p-6">
          <section id="model" className="paper-panel rounded-md p-5">
            <h2 className="section-title text-center text-xl font-bold">モデルハウス見学でできること</h2>
            <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
              {canDo.map((text, index) => (
                <div key={text} className="border-r border-line/70 px-2 text-center last:border-r-0">
                  <div className="mx-auto flex h-10 w-10 items-center justify-center text-goldDeep">
                    {index === 0 ? <Home /> : index === 1 ? <MapPin /> : index === 2 ? <Sun /> : index === 3 ? <CircleDollarSign /> : <Home />}
                  </div>
                  <p className="mt-3 text-[12px] font-semibold leading-5">{text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="paper-panel rounded-md p-5">
            <h2 className="section-title text-center text-2xl font-bold">それぞれのモデルハウスの特徴</h2>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {features.map((feature) => (
                <article key={feature.title}>
                  <p className={`text-center text-[11px] font-bold tracking-wide ${feature.tone}`}>{feature.label}</p>
                  <h3 className="section-title mt-1 text-center text-xl font-bold">{feature.title}</h3>
                  <div className="mt-4 grid grid-cols-[42%_1fr] gap-3">
                    <div className="image-soft relative min-h-[215px] overflow-hidden rounded">
                      <Image src={feature.image} alt="" fill className="object-cover" sizes="240px" />
                    </div>
                    <ul className="space-y-2 text-sm font-semibold leading-6">
                      {feature.checks.map((check) => <li key={check} className="flex gap-2"><span className={feature.tone}>✓</span><span>{check}</span></li>)}
                    </ul>
                  </div>
                  <div className="mt-3 grid grid-cols-2 gap-2">
                    {feature.thumbs.map((thumb, index) => (
                      <div key={`${thumb}-${index}`} className="image-soft relative aspect-[16/9] overflow-hidden rounded">
                        <Image src={thumb} alt="" fill className="object-cover" sizes="180px" />
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="compare" className="paper-panel rounded-md p-5">
            <h2 className="section-title text-center text-xl font-bold">2つの暮らしを比較してみました</h2>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[620px] border-collapse text-center text-sm">
                <thead><tr><th className="border border-line bg-white px-3 py-2"></th><th className="border border-line bg-gold px-3 py-2 text-white">プロヴァンススタイルの家</th><th className="border border-line bg-navy px-3 py-2 text-white">スマートハウス</th></tr></thead>
                <tbody>
                  {comparison.map((row, index) => (
                    <tr key={row[0]}>
                      <th className="border border-line bg-[#fbf7f0] px-3 py-2 text-left font-bold">{row[0]}</th>
                      <td className="border border-line px-3 py-2"><span className="mr-3 text-goldDeep">{index < 3 || index === 5 ? "◎" : index === 4 ? "△" : "○"}</span>{row[1]}</td>
                      <td className="border border-line px-3 py-2"><span className="mr-3 text-navy">{index >= 2 && index <= 4 ? "◎" : "○"}</span>{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="works" className="paper-panel rounded-md p-5">
            <h2 className="section-title text-center text-xl font-bold">人気の施工事例（ROOM TOUR）</h2>
            <div className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">{roomTours.map((item) => <VideoCard key={item[2]} item={item} compact />)}</div>
            <div className="mt-6 text-center"><a href="#youtube" className="inline-flex h-11 min-w-[260px] items-center justify-center gap-2 rounded border border-gold px-5 text-sm font-bold text-goldDeep">すべての施工事例を見る<ArrowRight size={16} /></a></div>
          </section>
        </div>

        <aside className="space-y-4 p-4 md:p-6">
          <section id="voice" className="paper-panel rounded-md p-5">
            <h2 className="text-center text-sm font-bold"><span className="mr-2 text-xs font-normal text-ink/50">OWNER&apos;S VOICE</span>お客様の声</h2>
            <div className="mt-5 space-y-4">
              {voices.map((voice) => (
                <article key={voice.title} className="grid grid-cols-[98px_1fr] gap-5 rounded border border-line bg-white p-4">
                  <div className="image-soft relative aspect-square overflow-hidden rounded-full"><Image src={voice.image} alt="" fill className="object-cover" sizes="100px" /></div>
                  <div><h3 className="section-title text-lg font-bold leading-snug">{voice.title}</h3><p className="mt-2 text-xs font-bold text-ink/65">{voice.name}</p><p className="mt-3 text-sm font-semibold leading-7">{voice.body}</p></div>
                </article>
              ))}
            </div>
          </section>

          <section id="youtube" className="paper-panel rounded-md p-5">
            <h2 className="text-center text-lg font-bold"><span className="mr-2 text-xs font-normal text-ink/50">YOUTUBE</span>YouTubeで家づくりをもっと身近に</h2>
            <p className="mt-3 text-center text-sm font-semibold leading-7">ルームツアーや家づくりのコツ、間取りの工夫など、役立つ情報を発信しています。</p>
            <div className="mt-5 grid grid-cols-3 gap-4">{youtubeIntro.map((item) => <VideoCard key={item[2]} item={item} compact />)}</div>
            <a className="mt-6 flex h-12 items-center justify-center gap-3 rounded border border-line bg-white text-sm font-bold" href="#"><Youtube className="text-red-600" size={25} />Viehouse公式YouTubeチャンネルへ<ChevronRight size={16} /></a>
          </section>

          <section className="paper-panel rounded-md p-5">
            <div className="grid gap-5 md:grid-cols-[160px_1fr]">
              <div className="image-soft relative aspect-[4/5] overflow-hidden rounded"><Image src="/images/president.svg" alt="" fill className="object-cover" sizes="180px" /></div>
              <div><h2 className="text-lg font-bold"><span className="mr-2 text-xs font-normal text-ink/50">MESSAGE</span>代表からのメッセージ</h2><p className="mt-4 text-sm font-semibold leading-8">家は、家族の未来をつくる場所。だからこそ、デザインも性能もどちらも大切にしたい。私たちは、見た目の美しさだけでなく、高性能で安心して暮らせる住まいをご提案します。</p><p className="mt-4 text-sm font-semibold leading-8">ぜひ一度、実際に体感してください。お会いできることを楽しみにしています。</p><p className="mt-5 text-right text-sm font-bold">代表取締役　福島 大輔</p></div>
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-2">
            <section className="paper-panel rounded-md p-5"><h2 className="section-title text-center text-lg font-bold">ご来場特典</h2><p className="mt-3 text-center text-xs font-bold">WEBからのご予約でご来場いただくと</p><div className="mt-3 grid grid-cols-[1fr_150px] items-center gap-3"><div><p className="font-serifjp text-[42px] leading-none text-goldDeep">5,000<span className="text-lg">円分</span></p><p className="mt-2 text-sm font-bold text-goldDeep">Amazonギフトカードプレゼント！</p></div><div className="image-soft relative aspect-[13/8] overflow-hidden rounded"><Image src="/images/gift-card.svg" alt="" fill className="object-cover" sizes="160px" /></div></div><p className="mt-4 text-[10px] leading-5 text-ink/55">初めてご来場の方限定。1家族様1回限り。キャンペーンの詳細はご予約時にご確認ください。</p></section>
            <section className="paper-panel rounded-md p-5"><h2 className="section-title text-center text-lg font-bold">ご見学の流れ</h2><div className="mt-5 grid grid-cols-4 gap-2">{flow.map(([step, title, body]) => <div key={step} className="text-center"><div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-gold text-xs font-bold text-white">STEP<br />{step}</div><p className="mt-2 text-xs font-bold">{title}</p><p className="mt-2 text-[10px] leading-4 text-ink/65">{body}</p></div>)}</div></section>
          </div>

          <section id="faq" className="paper-panel rounded-md p-5">
            <h2 className="section-title text-center text-xl font-bold">よくあるご質問</h2>
            <div className="mt-5 divide-y divide-line">{faq.map((q) => <details key={q} className="group py-4"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold"><span><span className="mr-4 font-serifjp text-lg">Q</span>{q}</span><span className="text-xl leading-none group-open:rotate-45">＋</span></summary><p className="mt-3 pl-8 text-sm leading-7 text-ink/70">はい、もちろん可能です。家づくりの初期段階でも、モデルハウスを体感いただくことで理想の方向性が見えやすくなります。</p></details>)}</div>
            <div className="mt-4 text-center"><a href="#reserve" className="inline-flex h-10 min-w-[250px] items-center justify-center gap-2 rounded border border-gold text-sm font-bold text-goldDeep">すべての質問を見る<ArrowRight size={15} /></a></div>
          </section>
        </aside>
      </div>

      <section id="reserve" className="border-y border-line bg-white">
        <div className="mx-auto grid max-w-[1500px] gap-6 px-4 py-8 md:grid-cols-[260px_1fr_390px] md:items-center md:px-6">
          <div className="image-soft relative hidden aspect-[16/10] overflow-hidden rounded md:block"><Image src="/images/interior-white.svg" alt="" fill className="object-cover" sizes="270px" /></div>
          <div className="text-center"><h2 className="section-title text-2xl font-bold leading-relaxed md:text-3xl">写真では伝わらない心地よさがあります。<br />まずはモデルハウスでご体感ください。</h2><div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><ToneButton tone="gold">プロヴァンスの家を見学予約する</ToneButton><ToneButton tone="navy">スマートハウスを見学予約する</ToneButton></div></div>
          <div className="rounded border border-line bg-paper p-6 text-center"><p className="text-xs font-bold">お電話でのご予約・お問い合わせはこちら</p><p className="mt-4 flex items-center justify-center gap-3 font-serifjp text-3xl"><Phone size={29} />048-XXX-XXXX</p><p className="mt-3 text-xs font-semibold">受付時間 / 9:00〜18:00　定休日 / 水曜日</p></div>
        </div>
      </section>

      <footer className="bg-paper">
        <div className="mx-auto flex max-w-[1500px] flex-col gap-5 px-5 py-5 md:flex-row md:items-center md:justify-between">
          <div><p className="font-script text-2xl italic">Viehouse</p><p className="mt-1 text-xs font-semibold">本物の素材と、確かな性能でつくる家族の未来を育む家づくり。</p></div>
          <nav className="flex flex-wrap gap-5 text-xs font-bold"><a href="#works">施工事例</a><a href="#model">モデルハウス</a><a href="#compare">家づくりのこだわり</a><a href="#voice">お客様の声</a><a href="#">会社案内</a></nav>
          <div className="flex items-center gap-3"><Instagram size={19} /><Youtube size={21} /><MessageCircle size={19} /><a className="ml-2 inline-flex h-10 items-center gap-2 rounded border border-line bg-white px-5 text-xs font-bold" href="#reserve">資料請求はこちら<ChevronRight size={15} /></a></div>
        </div>
      </footer>
    </main>
  );
}
