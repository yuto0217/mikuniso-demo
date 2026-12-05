/**
 * 宿の中身を紹介するページ：客室・お料理・館内と過ごし方（宿のコンセプトなどはトップの WELCOME）
 * 三国荘のお風呂は天然の温泉ではない（人工温泉）ため、温泉のページは外し、お風呂は館内のページで案内している
 * 文章は src/i18n/ の各言語のファイル。写真は AI で生成したイメージ（本物が届いたら差し替える）
 */
import type { ReactNode } from 'react'
import { photos as P } from '../assets/photos'
import { fill, formatYen } from '../booking/client'
import { usePlans } from '../booking/useContent'
import { PageHeader, SiteFrame } from '../components/SiteFrame'
import { Icon, Reveal } from '../components/ui'
import { contents, languages, type LangCode, type SitePage } from '../i18n'
import { Block, MediaRow, PhotoCard } from './parts'

/** ページの枠（タイトル・説明・上の写真） */
function StayPage({
  lang,
  page,
  kicker,
  image,
  position,
  children,
}: {
  lang: LangCode
  page: SitePage
  kicker: string
  image: string
  position?: string
  children: ReactNode
}) {
  const t = contents[lang]
  return (
    <SiteFrame lang={lang} page={page} title={`${t.pages[page].title}｜${t.innName}`} description={t.pages[page].lead}>
      <PageHeader
        image={image}
        kicker={kicker}
        title={t.pages[page].title}
        lead={t.pages[page].lead}
        position={position}
      />
      {children}
    </SiteFrame>
  )
}

/* ---------- 客室 ---------- */

export function RoomsPage({ lang }: { lang: LangCode }) {
  const t = contents[lang]
  const r = t.rooms
  const locale = languages.find((l) => l.code === lang)!.htmlLang
  const plans = usePlans()
  // 写真は文章の並び順（6畳・8〜12畳）に合わせる
  const photos = [P.room, P.roomLarge]

  /** その部屋のプランの一番安い料金（宿の方が管理画面で決めたもの） */
  const lowestPrice = (room: (typeof r.items)[number]['type']) => {
    const prices = (plans.data ?? []).filter((p) => p.room === room).map((p) => p.price)
    return prices.length ? Math.min(...prices) : null
  }

  return (
    <StayPage lang={lang} page="rooms" kicker="ROOMS" image={P.roomLarge}>
      <Block>
        <div className="space-y-16 md:space-y-24">
          {r.items.map((room, i) => (
            <MediaRow key={room.name} image={photos[i % photos.length]} reverse={i % 2 === 1}>
              <h2 className="font-serif text-2xl leading-snug">{room.name}</h2>
              <p className="mt-4 text-sm leading-loose text-muted-foreground md:text-base">{room.text}</p>
              <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
                {/* 分からない項目（空欄）は出さない */}
                {(
                  [
                    [r.labels.size, room.size],
                    [r.labels.beds, room.beds],
                    [r.labels.capacity, room.capacity],
                    [r.labels.view, room.view],
                  ] as const
                )
                  .filter(([, value]) => value)
                  .map(([label, value]) => (
                    <div key={label} className="contents">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
              </dl>
              <p className="mt-5 text-xs font-bold text-muted-foreground">{r.labels.facilities}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {room.facilities.map((f) => (
                  <li key={f} className="rounded-full border bg-card px-3 py-1 text-xs">
                    {f}
                  </li>
                ))}
              </ul>
              {lowestPrice(room.type) !== null && (
                <p className="mt-6 border-t pt-5 font-serif text-xl text-primary">
                  {fill(r.priceFrom, { price: formatYen(lowestPrice(room.type)!, locale) })}
                </p>
              )}
            </MediaRow>
          ))}
        </div>
      </Block>

      <Block kicker="AMENITIES" title={r.amenities.heading} tone="tint">
        <ul className="mx-auto grid max-w-4xl gap-3 sm:grid-cols-2 md:grid-cols-3">
          {r.amenities.items.map((item) => (
            <li key={item} className="flex items-center gap-2 rounded-full border bg-card px-5 py-3 text-sm">
              <Icon name="check" className="size-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
      </Block>
    </StayPage>
  )
}

/* ---------- お料理 ---------- */

export function CuisinePage({ lang }: { lang: LangCode }) {
  const c = contents[lang].cuisine
  return (
    <StayPage lang={lang} page="cuisine" kicker="DINING" image={P.dinner}>
      <Block>
        <div className="grid gap-6 md:grid-cols-2">
          {c.meals.map((meal, i) => (
            <Reveal key={meal.name} className="h-full">
              {/* 写真は文章の並び順（夕食・朝食＝食堂）に合わせる */}
              <PhotoCard image={[P.dinner, P.dining][i % 2]}>
                <h2 className="font-serif text-2xl">{meal.name}</h2>
                <p className="mt-2 text-sm font-medium text-primary">{meal.style}</p>
                {meal.time && (
                  <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                    <Icon name="clock" className="size-4 text-primary" />
                    {meal.time}
                  </p>
                )}
                <p className="mt-4 text-sm leading-loose md:text-base">{meal.text}</p>
              </PhotoCard>
            </Reveal>
          ))}
        </div>
      </Block>
      <Block tone="tint">
        <MediaRow image={P.rice} reverse>
          <p className="kicker">RICE</p>
          <h2 className="mt-3 font-serif text-2xl">{c.menu.heading}</h2>
          <ul className="mt-6 divide-y border-y">
            {c.menu.items.map((item) => (
              <li key={item} className="py-3 text-sm md:text-base">
                {item}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">※ {c.menu.note}</p>
        </MediaRow>
      </Block>
      <Block kicker="ALLERGY" title={c.allergy.heading} narrow>
        <p className="text-sm leading-loose md:text-base">{c.allergy.text}</p>
      </Block>
    </StayPage>
  )
}

/* ---------- 館内・過ごし方 ---------- */

export function FacilitiesPage({ lang }: { lang: LangCode }) {
  const f = contents[lang].facilities
  return (
    <StayPage lang={lang} page="facilities" kicker="FACILITIES" image={P.dining}>
      <Block>
        <ul className="grid gap-5 sm:grid-cols-2">
          {f.items.map((item, i) => (
            <li key={item.name}>
              <Reveal className="h-full">
                {/* 写真は文章の並び順（食堂・スキーの設備）に合わせる。お風呂・ロビーは写真がまだないので文章だけ */}
                <PhotoCard image={[P.dining, P.slope][i]}>
                  <h2 className="font-serif text-xl">{item.name}</h2>
                  {item.hours && (
                    <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <Icon name="clock" className="size-4 text-primary" />
                      {item.hours}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed">{item.text}</p>
                </PhotoCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </Block>
      <Block kicker="SEASONS" title={f.activities.heading} tone="tint">
        <ul className="grid gap-5 md:grid-cols-3">
          {f.activities.items.map((item, i) => (
            <li key={item.name}>
              {/* 写真は文章の並び順（冬・夏・秋）に合わせる */}
              <PhotoCard image={[P.slope, P.summer, P.autumn][i]}>
                <h3 className="font-serif text-lg">{item.name}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
                <p className="mt-4 text-xs font-bold text-primary">{item.note}</p>
              </PhotoCard>
            </li>
          ))}
        </ul>
      </Block>
    </StayPage>
  )
}
