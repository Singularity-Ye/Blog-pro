const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

export function rankNodesForLabels(nodes) {
  const ranked = [...nodes].sort((a, b) => {
    const degreeDelta = (b.degree || 0) - (a.degree || 0);
    if (degreeDelta) return degreeDelta;
    return String(a.title || a.id).localeCompare(String(b.title || b.id), 'zh-CN');
  });
  const ranks = new Map(ranked.map((node, index) => [node.id, index]));
  return nodes
    .map((node) => ({ ...node, labelRank: ranks.get(node.id) || 0 }))
    .sort((a, b) => a.labelRank - b.labelRank);
}

export function getLabelPresentation({
  node,
  globalScale,
  totalNodes,
  focused = false,
  compact = false,
}) {
  const scale = Math.max(globalScale || 1, 0.01);
  const safeTotal = Math.max(totalNodes || 1, 1);
  const minScale = compact ? 0.5 : 0.35;
  const maxScale = compact ? 3.2 : 2.6;
  const zoomProgress = clamp(
    (Math.log2(scale) - Math.log2(minScale)) /
      (Math.log2(maxScale) - Math.log2(minScale)),
    0,
    1
  );
  const exponent = compact ? 3.5 : 3;
  const minimumRatio = compact ? 0.01 : 0.015;
  const allLabelsScale = compact ? 0.85 : 0.58;
  const allLabels = scale >= allLabelsScale;
  const allLabelOpacity = clamp(
    0.38 + Math.log2(scale / allLabelsScale) * 0.4,
    0.38,
    0.94
  );
  const labelRatio = allLabels || safeTotal <= (compact ? 12 : 18)
    ? 1
    : minimumRatio + (1 - minimumRatio) * Math.pow(zoomProgress, exponent);
  const rankRatio = ((node.labelRank || 0) + 1) / safeTotal;
  const fadeBand = compact ? 0.045 : 0.035;
  const rankOpacity = clamp((labelRatio - rankRatio) / fadeBand + 0.3, 0, 1);

  const baseScreenSize = compact ? 6.6 : 7.4;
  const growth = compact ? 2.3 : 2.7;
  const rawScreenFontSize = clamp(
    baseScreenSize + Math.log2(scale) * growth,
    compact ? 7 : 8,
    compact ? 12 : 14
  );
  const screenFontSize = Math.round(rawScreenFontSize * 2) / 2;

  return {
    visible: focused || allLabels || rankOpacity > 0.04,
    opacity: focused ? 1 : allLabels ? allLabelOpacity : rankOpacity,
    allLabels,
    fontSize: screenFontSize / scale,
    maxWidth: (compact ? 92 : 150) / scale,
    gap: (compact ? 2 : 3) / scale,
  };
}

export function fitLabel(ctx, value, maxWidth) {
  const text = String(value || '');
  if (ctx.measureText(text).width <= maxWidth) return text;

  const ellipsis = '…';
  let low = 0;
  let high = text.length;
  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    if (ctx.measureText(text.slice(0, middle) + ellipsis).width <= maxWidth) low = middle;
    else high = middle - 1;
  }
  return text.slice(0, low) + ellipsis;
}

export function reserveLabelBox(boxes, box, force = false) {
  const overlaps = boxes.some((other) => !(
    box.right < other.left ||
    box.left > other.right ||
    box.bottom < other.top ||
    box.top > other.bottom
  ));
  if (overlaps && !force) return false;
  boxes.push(box);
  return true;
}

export function getLinkOpacity(globalScale, compact = false) {
  const scale = Math.max(globalScale || 1, 0.01);
  const base = compact ? 0.34 : 0.14;
  const growth = compact ? 0.07 : 0.09;
  return clamp(base + Math.log2(scale) * growth, compact ? 0.16 : 0.06, compact ? 0.5 : 0.34);
}
