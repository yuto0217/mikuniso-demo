/**
 * 宿の写真。本物の写真が届くまでの見本として、AI（Figma の画像生成）で作ったイメージ写真を使っている。
 * 実在の宿の写真ではないので、本番公開前にすべて宿からいただいた写真に差し替える（WebP・横幅 1200〜1536px）
 * 写真を足すときは、ここに追加してから各ページで使う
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

export const photos = {
  /** 外観（雪の中の民宿） */
  hero,
  /** 食堂（窓の外にナイターのゲレンデ） */
  dining,
  /** 炊きたての魚沼産こしひかり */
  rice,
  /** 夕食の一例（焼き魚などの家庭料理） */
  dinner,
  /** 6畳の和室 */
  room,
  /** 広い和室（10畳・12畳） */
  roomLarge,
  /** 冬のゲレンデ */
  slope,
  /** 秋の紅葉とゴンドラ */
  autumn,
  /** 夏の緑のゲレンデ */
  summer,
}
