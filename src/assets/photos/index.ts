/**
 * 宿の写真。本物の写真が届くまでの見本として、AI（Figma の画像生成）で作ったイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * 写真の枠（キー）はページで使う場所の名前で、どの宿でも同じ（テンプレートをコピーしたら、写真のファイルとこの対応だけを変える）。
 * どの写真を入れたかは CLAUDE.md の「写真」
 */
import autumn from './autumn.webp'
import dining from './dining.webp'
import dinner from './dinner.webp'
import hero from './hero.webp'
import rice from './rice.webp'
import room from './room.webp'
import roomLarge from './roomLarge.webp'
import slope from './slope.webp'
import summer from './summer.webp'

/** 写真の枠。bath1・bath2 は温泉・お風呂のページ（sitePages に 'onsen' がある宿）だけで使う */
type PhotoSet = {
  hero: string
  exterior: string
  welcome: string
  lounge: string
  room1: string
  room2: string
  meal1: string
  meal2: string
  food: string
  /** お食事のページの「お料理の例」の写真。省けば food。food が料理の写真でない宿は null にして写真を出さない */
  dish?: string | null
  spot1: string
  spot2: string
  bath1?: string
  bath2?: string
}

/** 三国荘だけの写真の枠（summer：土地の魅力のフジロック） */
export const photos: PhotoSet & { summer: string } = {
  /** トップの大きな写真・宿泊プランのページの上（雪の中の民宿の外観） */
  hero,
  /** 外観（アクセス・ご利用案内・お知らせのページの上、WELCOME の1つ目） */
  exterior: hero,
  /** トップの WELCOME の2つ目（食堂。窓の外にナイターのゲレンデ） */
  welcome: dining,
  /** 館内施設のページの上と1つ目のカード（食堂） */
  lounge: dining,
  /** 客室（6畳の和室） */
  room1: room,
  /** 客室（広い和室。客室のページの上） */
  room2: roomLarge,
  /** お料理（夕食の一例。お料理のページの上） */
  meal1: dinner,
  /** お料理（朝食＝食堂） */
  meal2: dining,
  /** 土地の恵み（炊きたての魚沼産こしひかり。お料理のページの下・WELCOME の3つ目） */
  food: rice,
  /** 周辺の景色（冬のゲレンデ。周辺観光・土地の魅力・館内施設のスキーの設備） */
  spot1: slope,
  /** 周辺の景色（秋の紅葉とゴンドラ。周辺観光のページの上） */
  spot2: autumn,
  /** 夏の緑のゲレンデ（土地の魅力のフジロック） */
  summer,
}
