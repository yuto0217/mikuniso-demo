import { useEffect } from 'react'
import { Link, useLocation } from 'react-router'
import { photos as P } from '../assets/photos'
import { formatYen } from '../booking/client'
import { pick } from '../booking/content'
import { usePlans } from '../booking/useContent'
import { SiteFrame } from '../components/SiteFrame'
import { Heading, Icon, Reveal } from '../components/ui'
import { contents, languages, pagePath, type LangCode, type SitePage } from '../i18n'
import { storyKinds } from '../i18n/types'
import { NewsSection } from './NewsPage'

/** 各ページへの入口のカード（写真と、写真のどこを見せるか） */
const cards: { page: SitePage; image: string; position?: string }[] = [
  { page: 'rooms', image: P.room },
  { page: 'cuisine', image: P.dinner },
  { page: 'facilities', image: P.slope },
  { page: 'sightseeing', image: P.autumn },
  { page: 'access', image: P.hero },
  { page: 'guide', image: P.roomLarge },
]

/** WELCOME の「土地の魅力」の写真（文章の並び順：苗場スキー場・フジロック・ドラゴンドラ） */
const localPhotos = [P.slope, P.summer, P.autumn]

/** 宿の物語の横に置く写真（1枚だけ。宿の外観・玄関・オーナーの写真など） */
const storyPhoto = P.hero

/**
 * トップページ：大きな写真で宿の雰囲気を伝える（予約はヘッダー・スマホ下部のボタンから）。
 * 下に、お知らせ・WELCOME（宿のコンセプト・土地の魅力を写真中心で）・宿の物語・各ページへの入口・宿泊プラン（管理画面で更新）
 */
export function HomePage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const a = t.about
  const locale = languages.find((l) => l.code === lang)!.htmlLang
  const plans = usePlans()
  const { hash } = useLocation()
  // 宿の物語：書いてあるエピソードだけを決まった順に並べ、「これからの思い」は最後に別に出す
  const episodes = a.story.episodes
    .filter((ep) => ep.body.some((p) => p.trim()))
    .sort((x, y) => storyKinds.indexOf(x.kind) - storyKinds.indexOf(y.kind))
  const stories = episodes.filter((ep) => ep.kind !== 'future')
  const future = episodes.find((ep) => ep.kind === 'future')

  // 以前の「宿について」の URL（/about）から来たときは、WELCOME の場所を見せる
  useEffect(() => {
    if (hash === '#about') document.getElementById('about')?.scrollIntoView()
  }, [hash])

  return (
    <SiteFrame lang={lang} page="home" title={t.meta.title} description={t.meta.description}>
      {/* 大きな写真（ゆっくり寄っていく動き） */}
      <section className="relative isolate flex min-h-[calc(100svh-7rem)] flex-col justify-end overflow-hidden md:min-h-[calc(100svh-6rem)]">
        <img
          src={P.hero}
          alt=""
          width={1536}
          height={864}
          fetchPriority="high"
          className="slow-zoom absolute inset-0 -z-10 size-full object-cover object-[70%_center]"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/30 to-ink/20 md:bg-linear-to-r md:from-ink/80 md:via-ink/30 md:to-transparent" />
        <div className="on-dark mx-auto w-full max-w-7xl px-5 pt-20 pb-16 text-ink-foreground md:px-10 md:pb-28">
          <p className="kicker">{contents.en.innName.toUpperCase()}</p>
          <h1 className="mt-4 font-serif text-[min(2.1rem,7vw)] leading-snug font-medium tracking-[0.12em] md:text-6xl md:leading-[1.45]">
            {t.home.title.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-sm leading-loose text-ink-foreground/90 md:text-base">{t.home.lead}</p>
        </div>
      </section>

      {/* お知らせ（管理画面で更新。1件もなければ出さない）。宿の紹介より先に見せる */}
      <NewsSection lang={lang} />

      {/* WELCOME：宿のコンセプト・土地の魅力（以前の「宿について」のページ）。写真を大きく見せる */}
      <section id="about" className="relative isolate scroll-mt-32 overflow-hidden px-5 pt-20 pb-16 md:pt-28 md:pb-24">
        <div className="mx-auto max-w-6xl">
          {/* WELCOME：見出しを先に、その下に大きな写真1枚と短い紹介文 */}
          <Reveal>
            <Heading kicker="WELCOME" title={t.home.introHeading} />
          </Reveal>
          <Reveal className="mt-12 grid items-center gap-10 md:mt-16 md:grid-cols-12 md:gap-10">
            <div className="-mx-5 md:col-span-7 md:mx-0 md:-ml-10 lg:-ml-20">
              <img
                src={P.dining}
                alt=""
                loading="lazy"
                className="aspect-[4/3] w-full rounded-sm object-cover md:aspect-[5/4]"
              />
            </div>
            <div className="md:col-span-5">
              <div className="space-y-5 text-sm leading-loose text-muted-foreground md:text-base">
                {a.concept.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </Reveal>

          {/* 土地の魅力：縦長の写真に文字を重ねる */}
          <Reveal className="mt-20 md:mt-28">
            <p className="kicker text-center">LOCAL</p>
            <h3 className="mt-3 text-center font-serif text-2xl leading-relaxed md:text-3xl">{a.local.heading}</h3>
            <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-loose text-muted-foreground md:text-base">
              {a.local.lead}
            </p>
          </Reveal>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {a.local.items.map((item, i) => (
              <li key={item.title} className={i === 1 ? 'md:translate-y-10' : ''}>
                <Reveal>
                  <div
                    className={`relative aspect-[4/5] overflow-hidden shadow-lg rounded-sm`}
                  >
                    <img src={localPhotos[i % 3]} alt="" loading="lazy" className="size-full object-cover" />
                    <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/15 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-6 text-ink-foreground">
                      <h4 className="font-serif text-xl">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-ink-foreground/85">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 宿の物語：年表ではなく、エピソードを短い文章で。最後は「これからの思い」で締めて予約につなげる */}
      {episodes.length > 0 && (
        <section id="story" className="scroll-mt-32 px-5 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <Reveal>
              <Heading kicker="OUR STORY" title={a.story.heading} lead={a.story.lead} />
            </Reveal>
            {stories.length > 0 && (
              <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-12 md:gap-14">
                <div className="-mx-5 md:sticky md:top-32 md:col-span-5 md:mx-0 md:self-start">
                  <Reveal>
                    <img
                      src={storyPhoto}
                      alt=""
                      loading="lazy"
                      className="aspect-[4/3] w-full rounded-sm object-cover md:aspect-[4/5]"
                    />
                  </Reveal>
                </div>
                <ol className="space-y-12 md:col-span-7 md:space-y-16 md:pt-4">
                  {stories.map((ep) => (
                    <li key={ep.kind}>
                      <Reveal>
                        <p className="kicker flex items-center gap-3">
                          <span aria-hidden="true" className="h-px w-8 bg-current" />
                          {ep.label}
                        </p>
                        <h3 className="mt-3 font-serif text-xl leading-relaxed font-medium md:text-2xl">{ep.title}</h3>
                        <div className="mt-4 space-y-4 text-sm leading-loose text-muted-foreground md:text-base">
                          {ep.body.map((p) => (
                            <p key={p}>{p}</p>
                          ))}
                        </div>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            {future && (
              <Reveal className="mx-auto mt-16 max-w-2xl border-t border-border pt-14 text-center md:mt-24">
                <p className="kicker">{future.label}</p>
                <h3 className="mt-3 font-serif text-2xl leading-relaxed font-medium md:text-3xl">{future.title}</h3>
                <div className="mt-6 space-y-4 text-sm leading-loose text-muted-foreground md:text-base">
                  {future.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <Link
                  to={pagePath(lang, 'reserve')}
                  className="mt-10 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-accent px-8 text-sm font-bold text-accent-foreground transition hover:brightness-110"
                >
                  {t.ui.reserveCta}
                  <Icon name="arrowRight" className="size-4" />
                </Link>
              </Reveal>
            )}
          </div>
        </section>
      )}

      {/* 各ページへの入口 */}
      <section className="relative isolate overflow-hidden px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, i) => (
              <li key={card.page} className={i % 3 === 1 ? 'lg:translate-y-8' : ''}>
                <Link
                  to={pagePath(lang, card.page)}
                  className={`group relative block aspect-[4/5] overflow-hidden shadow-md sm:aspect-[4/3] lg:aspect-[4/5] rounded-sm`}
                >
                  <img
                    src={card.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-cover transition duration-700 group-hover:scale-105"
                    style={{ objectPosition: card.position ?? 'center' }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-ink-foreground">
                    <p className="font-serif text-xl">{t.nav[card.page]}</p>
                    <p className="mt-1 text-xs leading-relaxed text-ink-foreground/85">{t.home.cards[card.page]}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-xs text-ink-foreground">
                      {t.ui.more}
                      <Icon name="arrowRight" className="size-3.5 transition group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>


      {/* 宿泊プラン（管理画面で更新した内容） */}
      <section className="px-5 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <Heading kicker="PLANS" title={t.pages.plans.title} lead={t.pages.plans.lead} />
          </Reveal>
          <ul className="mt-12 flex flex-col gap-5 md:flex-row md:flex-wrap md:justify-center">
            {plans.data?.slice(0, 3).map((plan) => (
              <li key={plan.id} className="md:w-[calc((100%-2.5rem)/3)]">
                <Link
                  to={`${pagePath(lang, 'reserve')}?plan=${encodeURIComponent(plan.id)}`}
                  className="flex h-full flex-col rounded-sm border border-t-2 border-t-primary bg-card p-7 shadow-md transition hover:shadow-lg"
                >
                  <h3 className="font-serif text-lg font-medium">{pick(plan.name, lang)}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{pick(plan.desc, lang)}</p>
                  <p className="mt-6 font-serif text-2xl text-primary">
                    <span className="mr-2 align-middle font-sans text-xs text-muted-foreground">
                      {t.plans.perPerson}
                    </span>
                    {formatYen(plan.price, locale)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-primary">
                    {t.plans.book}
                    <Icon name="arrowRight" className="size-4" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 text-center">
            <Link
              to={pagePath(lang, 'plans')}
              className="inline-flex h-11 items-center gap-2 rounded-full border bg-card px-6 text-sm transition hover:bg-secondary"
            >
              {t.nav.plans}
              <Icon name="arrowRight" className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteFrame>
  )
}
