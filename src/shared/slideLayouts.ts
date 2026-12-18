export type SlideRatio = 'wide' | 'led';
export type BibleFormat = 'legacy' | SlideRatio;
export const defaultSlideRatio: SlideRatio = 'led';

export interface LyricsPosition {
  x: number;
  y: number;
}

export const defaultLyricsPosition: Readonly<LyricsPosition> = { x: 50, y: 50 };

export const slideLayouts = {
  wide: { width: 40 / 3, height: 7.5 },
  led: { width: 20, height: 7.5 },
};

export function lyricsBounds(ratio: SlideRatio, position: Readonly<LyricsPosition> = defaultLyricsPosition) {
  const { width, height } = slideLayouts[ratio];
  const centerX = width * (0.15 + 0.7 * position.x / 100);
  const centerY = height * (0.2 + 0.6 * position.y / 100);
  const topInset = 0.8;
  // Keep the box centered on the selected point while leaving room for the title.
  const w = Math.min(slideLayouts.wide.width - 1, 2 * (Math.min(centerX, width - centerX) - 0.5));
  const h = Math.min(height - 2 * topInset, 2 * Math.min(centerY - topInset, height - 0.25 - centerY));
  return { x: centerX - w / 2, y: centerY - h / 2, w, h };
}

export function lyricsTitleBounds(ratio: SlideRatio, title: string) {
  const inset = 0.45;
  const w = slideLayouts[ratio].width - 2 * inset;
  // Reserve one em per character so long Korean titles fit on one line.
  const fontSize = Math.min(20, Math.floor(72 * w / Math.max(1, Array.from(title).length)));
  return { x: inset, y: 0.28, w, h: 0.44, fontSize };
}

export function biblePanels(ratio: SlideRatio) {
  if (ratio === 'wide') {
    return [{ x: 0.5, w: slideLayouts.wide.width - 1, bodyInsetLeft: 0.2, bodyInsetRight: 0.2 }];
  }

  // Split the 24:9 width into 9 parts of Scripture, 6 blank, and 9 of Scripture.
  const partWidth = slideLayouts.led.width / 24;
  const outerMargin = 0.5;
  const panelWidth = 9 * partWidth - outerMargin;
  return [
    { x: outerMargin, w: panelWidth, bodyInsetLeft: 0.25, bodyInsetRight: 0.25 },
    { x: 15 * partWidth, w: panelWidth, bodyInsetLeft: 0.25, bodyInsetRight: 0.25 },
  ];
}
