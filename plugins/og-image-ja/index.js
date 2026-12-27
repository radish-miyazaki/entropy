// @quartz-community/og-image を包み、OGP 画像の読了時間を日本語にする。
// 読了時間の書き方は関数で渡すので、quartz.config.yaml の options だけでは変えられない。
// 描く内容が変わっていない画像の使い回しは、本体（1.4 以降）が quartz/.quartz-cache/og-images/ で行う。
// 本体はビルドの終わりに、使わなかった画像をそこから消すので、同じ場所に別の画像を置かない。

import { CustomOgImages } from "@quartz-community/og-image"

// 本体の既定は「N min read」なので、日本語にする
const japaneseReadingTime = (minutes) => `約 ${minutes} 分`

export const JapaneseOgImages = (userOpts = {}) =>
  CustomOgImages({ readingTimeText: japaneseReadingTime, ...userOpts })

export const manifest = {
  name: "og-image-ja",
  displayName: "OG Image (Japanese)",
  description: "@quartz-community/og-image を包み、OGP 画像の読了時間を日本語にする",
  version: "1.0.0",
  category: "emitter",
  quartzVersion: ">=5.0.0",
}

export default JapaneseOgImages
