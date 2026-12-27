const files = import.meta.glob<string>('../pictures/*.svg', { eager: true, import: 'default' })

/** 图片以 emoji 的编码命名，例如 🍎 是 1f34e.svg */
export const pictureId = (emoji: string) =>
  [...emoji].map((c) => c.codePointAt(0)!.toString(16)).filter((c) => c !== 'fe0f').join('-')

/** 没有合适 emoji 的（大白鹅、风筝、瀑布……）是自己画的，直接用英文名字，例如 goose */
export const pictureUrl = (emoji: string): string | undefined =>
  files[`../pictures/${emoji}.svg`] ?? files[`../pictures/${pictureId(emoji)}.svg`]

/** 平面物品图；没有对应图片时退回系统 emoji。大小跟着 font-size 走 */
export function Picture({ emoji }: { emoji: string }) {
  const url = pictureUrl(emoji)
  return url
    ? <img className="emoji" src={url} alt="" draggable={false} />
    : <span className="emoji">{emoji}</span>
}

const kept: HTMLImageElement[] = []

/** 提前取好图片，出题时不会一张张蹦出来 */
export function preloadPictures() {
  for (const url of Object.values(files)) {
    const img = new Image()
    img.src = url
    kept.push(img)
  }
}
