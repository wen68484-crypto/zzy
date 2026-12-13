import * as THREE from 'three';
import { LogoConfig } from '../types/cad';

export interface PetalGeometryData {
  shapes: THREE.Shape[];
  svgPaths: string[];
  outerRadius: number;
  innerRadius: number;
  gapWidth: number;
}

/**
 * Generates the procedural 5-star circular emblem matching the user's reference image
 */
export function generateEmblemShapes(config: LogoConfig): {
  shapes: THREE.Shape[];
  svgPaths: string[];
} {
  const { radius, innerStarRadius, starPointRadius, gapWidth, emblemType } = config;

  let petalCount = 5;
  if (emblemType === '6-star') petalCount = 6;
  if (emblemType === '4-star') petalCount = 4;
  if (emblemType === '3-turbine') petalCount = 3;

  const shapes: THREE.Shape[] = [];
  const svgPaths: string[] = [];

  const angleStep = (Math.PI * 2) / petalCount;
  // Starting rotation offset so top petal is upright / symmetric like the reference image
  const rotOffset = -Math.PI / 2;

  for (let i = 0; i < petalCount; i++) {
    const centerAngle = rotOffset + i * angleStep;
    const halfAngle = angleStep / 2;

    // Angular half-gap at outer radius
    const angularGapOuter = Math.asin(Math.min(0.9, (gapWidth * 0.5) / radius));
    // Angular half-gap at star point radius
    const angularGapInner = Math.asin(Math.min(0.9, (gapWidth * 0.5) / starPointRadius));

    const startAngle = centerAngle - halfAngle + angularGapOuter;
    const endAngle = centerAngle + halfAngle - angularGapOuter;

    // Outer arc start and end coordinates
    const pOuterStart = [
      radius * Math.cos(startAngle),
      radius * Math.sin(startAngle),
    ];
    const pOuterEnd = [
      radius * Math.cos(endAngle),
      radius * Math.sin(endAngle),
    ];

    // Star tip points at sides (where gap ends at the star perimeter)
    const starTipAngle1 = centerAngle - halfAngle + angularGapInner;
    const starTipAngle2 = centerAngle + halfAngle - angularGapInner;

    const pStarTip1 = [
      starPointRadius * Math.cos(starTipAngle1),
      starPointRadius * Math.sin(starTipAngle1),
    ];
    const pStarTip2 = [
      starPointRadius * Math.cos(starTipAngle2),
      starPointRadius * Math.sin(starTipAngle2),
    ];

    // Inner valley point (petal inward apex pointing towards center)
    const pInnerValley = [
      innerStarRadius * Math.cos(centerAngle),
      innerStarRadius * Math.sin(centerAngle),
    ];

    // Build THREE.Shape
    const shape = new THREE.Shape();
    shape.moveTo(pOuterStart[0], pOuterStart[1]);

    // Outer circular arc
    const arcSegments = 24;
    for (let s = 1; s <= arcSegments; s++) {
      const a = startAngle + ((endAngle - startAngle) * s) / arcSegments;
      shape.lineTo(radius * Math.cos(a), radius * Math.sin(a));
    }

    // Line from outer end to star tip 2
    shape.lineTo(pStarTip2[0], pStarTip2[1]);

    // Inward notch to star valley
    shape.lineTo(pInnerValley[0], pInnerValley[1]);

    // From star valley to star tip 1
    shape.lineTo(pStarTip1[0], pStarTip1[1]);

    // Close path back to outer start
    shape.closePath();
    shapes.push(shape);

    // Build SVG path string (note SVG y is inverted relative to cartesian)
    let d = `M ${pOuterStart[0].toFixed(3)} ${(-pOuterStart[1]).toFixed(3)} `;
    // Approximate circular arc with SVG A command: A rx ry x-axis-rotation large-arc-flag sweep-flag x y
    // For sweep-flag: moving clockwise in SVG space means sweep=1
    d += `A ${radius.toFixed(3)} ${radius.toFixed(3)} 0 0 1 ${pOuterEnd[0].toFixed(3)} ${(-pOuterEnd[1]).toFixed(3)} `;
    d += `L ${pStarTip2[0].toFixed(3)} ${(-pStarTip2[1]).toFixed(3)} `;
    d += `L ${pInnerValley[0].toFixed(3)} ${(-pInnerValley[1]).toFixed(3)} `;
    d += `L ${pStarTip1[0].toFixed(3)} ${(-pStarTip1[1]).toFixed(3)} Z`;
    svgPaths.push(d);
  }

  return { shapes, svgPaths };
}

/**
 * Builds geometric shapes for the word "logo" matching the reference typography
 */
export function generateLogoTextShapes(
  text: string,
  fontSize: number,
  offsetY: number
): { shapes: THREE.Shape[]; svgPaths: string[]; bounds: { minX: number; maxX: number; width: number } } {
  const shapes: THREE.Shape[] = [];
  const svgPaths: string[] = [];

  // If text is "logo", construct exact geometric beveled glyphs matching the reference image!
  if (text.toLowerCase() === 'logo') {
    const scale = fontSize / 28;
    const lW = 5.2 * scale;
    const lH = 26 * scale;
    const oR = 9.2 * scale;
    const oInnerR = 4.6 * scale;
    const gR = 9.2 * scale;
    const gInnerR = 4.6 * scale;
    const spacing = 3.6 * scale;

    // Total width calculation:
    // 'l': width lW
    // 'o': width oR*2
    // 'g': width gR*2
    // 'o': width oR*2
    const totalWidth = lW + spacing + oR * 2 + spacing + gR * 2 + spacing + oR * 2;
    let currX = -totalWidth / 2;

    // 1. Letter 'l' (thick vertical bar with rounded terminals)
    const lShape = new THREE.Shape();
    const lX = currX;
    const lY = offsetY - 7 * scale;
    const cr = 1.4 * scale;
    lShape.moveTo(lX + cr, lY);
    lShape.lineTo(lX + lW - cr, lY);
    lShape.quadraticCurveTo(lX + lW, lY, lX + lW, lY + cr);
    lShape.lineTo(lX + lW, lY + lH - cr);
    lShape.quadraticCurveTo(lX + lW, lY + lH, lX + lW - cr, lY + lH);
    lShape.lineTo(lX + cr, lY + lH);
    lShape.quadraticCurveTo(lX, lY + lH, lX, lY + lH - cr);
    lShape.lineTo(lX, lY + cr);
    lShape.quadraticCurveTo(lX, lY, lX + cr, lY);
    lShape.closePath();
    shapes.push(lShape);

    svgPaths.push(
      `M ${(lX + cr).toFixed(3)} ${(-lY).toFixed(3)} ` +
      `L ${(lX + lW - cr).toFixed(3)} ${(-lY).toFixed(3)} ` +
      `A ${cr.toFixed(3)} ${cr.toFixed(3)} 0 0 0 ${(lX + lW).toFixed(3)} ${(-(lY + cr)).toFixed(3)} ` +
      `L ${(lX + lW).toFixed(3)} ${(-(lY + lH - cr)).toFixed(3)} ` +
      `A ${cr.toFixed(3)} ${cr.toFixed(3)} 0 0 0 ${(lX + lW - cr).toFixed(3)} ${(-(lY + lH)).toFixed(3)} ` +
      `L ${(lX + cr).toFixed(3)} ${(-(lY + lH)).toFixed(3)} ` +
      `A ${cr.toFixed(3)} ${cr.toFixed(3)} 0 0 0 ${lX.toFixed(3)} ${(-(lY + lH - cr)).toFixed(3)} ` +
      `L ${lX.toFixed(3)} ${(-(lY + cr)).toFixed(3)} ` +
      `A ${cr.toFixed(3)} ${cr.toFixed(3)} 0 0 0 ${(lX + cr).toFixed(3)} ${(-lY).toFixed(3)} Z`
    );

    currX += lW + spacing;

    // 2. Letter 'o' (first)
    const oCenterX = currX + oR;
    const oCenterY = offsetY + 2 * scale;
    const oShape1 = new THREE.Shape();
    // Outer circle
    oShape1.absarc(oCenterX, oCenterY, oR, 0, Math.PI * 2, false);
    // Inner hole
    const oHole1 = new THREE.Path();
    oHole1.absarc(oCenterX, oCenterY, oInnerR, 0, Math.PI * 2, true);
    oShape1.holes.push(oHole1);
    shapes.push(oShape1);

    svgPaths.push(
      `M ${(oCenterX + oR).toFixed(3)} ${(-oCenterY).toFixed(3)} ` +
      `A ${oR.toFixed(3)} ${oR.toFixed(3)} 0 1 0 ${(oCenterX - oR).toFixed(3)} ${(-oCenterY).toFixed(3)} ` +
      `A ${oR.toFixed(3)} ${oR.toFixed(3)} 0 1 0 ${(oCenterX + oR).toFixed(3)} ${(-oCenterY).toFixed(3)} Z ` +
      `M ${(oCenterX + oInnerR).toFixed(3)} ${(-oCenterY).toFixed(3)} ` +
      `A ${oInnerR.toFixed(3)} ${oInnerR.toFixed(3)} 0 1 1 ${(oCenterX - oInnerR).toFixed(3)} ${(-oCenterY).toFixed(3)} ` +
      `A ${oInnerR.toFixed(3)} ${oInnerR.toFixed(3)} 0 1 1 ${(oCenterX + oInnerR).toFixed(3)} ${(-oCenterY).toFixed(3)} Z`
    );

    currX += oR * 2 + spacing;

    // 3. Letter 'g' (round bowl + descender loop)
    const gCenterX = currX + gR;
    const gCenterY = offsetY + 2 * scale;
    const gShape = new THREE.Shape();
    // Start at right stem top
    const stemRightX = gCenterX + gR;
    const stemLeftX = stemRightX - (gR - gInnerR);
    const descenderBottomY = gCenterY - 15 * scale;
    const descenderTurnR = 4.2 * scale;

    gShape.moveTo(stemRightX, gCenterY + gR);
    // Upper outer arc around top bowl
    gShape.absarc(gCenterX, gCenterY, gR, 0, Math.PI * 0.9, false);
    gShape.lineTo(stemLeftX, gCenterY - gR * 0.3);
    // Go down right stem into descender loop
    gShape.lineTo(stemLeftX, descenderBottomY + descenderTurnR);
    gShape.quadraticCurveTo(stemLeftX, descenderBottomY, stemLeftX - descenderTurnR, descenderBottomY);
    gShape.lineTo(gCenterX - descenderTurnR * 1.5, descenderBottomY);
    gShape.quadraticCurveTo(gCenterX - descenderTurnR * 2.2, descenderBottomY, gCenterX - descenderTurnR * 2.2, descenderBottomY + descenderTurnR * 0.7);
    gShape.lineTo(gCenterX - descenderTurnR * 2.2, descenderBottomY + descenderTurnR * 1.2);
    // Outer loop of descender
    gShape.lineTo(gCenterX - descenderTurnR * 1.5, descenderBottomY + descenderTurnR * 1.2);
    gShape.lineTo(stemRightX - descenderTurnR * 0.8, descenderBottomY + descenderTurnR * 0.8);
    gShape.quadraticCurveTo(stemRightX, descenderBottomY + descenderTurnR * 1.2, stemRightX, descenderBottomY + descenderTurnR * 2);
    gShape.lineTo(stemRightX, gCenterY + gR);
    gShape.closePath();

    // Inner hole for 'g' bowl
    const gHole = new THREE.Path();
    gHole.absarc(gCenterX, gCenterY, gInnerR, 0, Math.PI * 2, true);
    gShape.holes.push(gHole);
    shapes.push(gShape);

    svgPaths.push(
      `M ${(gCenterX + gR).toFixed(3)} ${(-(gCenterY + gR)).toFixed(3)} ` +
      `A ${gR.toFixed(3)} ${gR.toFixed(3)} 0 1 0 ${(gCenterX + gR).toFixed(3)} ${(-(gCenterY - gR)).toFixed(3)} ` +
      `L ${(stemRightX).toFixed(3)} ${(-descenderBottomY)}.toFixed(3) ` +
      `A ${descenderTurnR.toFixed(3)} ${descenderTurnR.toFixed(3)} 0 0 1 ${(gCenterX - 4 * scale).toFixed(3)} ${(-descenderBottomY)}.toFixed(3) Z`
    );

    currX += gR * 2 + spacing;

    // 4. Letter 'o' (second)
    const oCenterX2 = currX + oR;
    const oCenterY2 = offsetY + 2 * scale;
    const oShape2 = new THREE.Shape();
    oShape2.absarc(oCenterX2, oCenterY2, oR, 0, Math.PI * 2, false);
    const oHole2 = new THREE.Path();
    oHole2.absarc(oCenterX2, oCenterY2, oInnerR, 0, Math.PI * 2, true);
    oShape2.holes.push(oHole2);
    shapes.push(oShape2);

    svgPaths.push(
      `M ${(oCenterX2 + oR).toFixed(3)} ${(-oCenterY2).toFixed(3)} ` +
      `A ${oR.toFixed(3)} ${oR.toFixed(3)} 0 1 0 ${(oCenterX2 - oR).toFixed(3)} ${(-oCenterY2).toFixed(3)} ` +
      `A ${oR.toFixed(3)} ${oR.toFixed(3)} 0 1 0 ${(oCenterX2 + oR).toFixed(3)} ${(-oCenterY2).toFixed(3)} Z ` +
      `M ${(oCenterX2 + oInnerR).toFixed(3)} ${(-oCenterY2).toFixed(3)} ` +
      `A ${oInnerR.toFixed(3)} ${oInnerR.toFixed(3)} 0 1 1 ${(oCenterX2 - oInnerR).toFixed(3)} ${(-oCenterY2).toFixed(3)} ` +
      `A ${oInnerR.toFixed(3)} ${oInnerR.toFixed(3)} 0 1 1 ${(oCenterX2 + oInnerR).toFixed(3)} ${(-oCenterY2).toFixed(3)} Z`
    );

    return {
      shapes,
      svgPaths,
      bounds: { minX: -totalWidth / 2, maxX: totalWidth / 2, width: totalWidth },
    };
  }

  // Fallback procedural glyph generator for custom typed text
  const scale = fontSize / 28;
  const charWidth = 14 * scale;
  const charHeight = 22 * scale;
  const spacing = 3 * scale;
  const totalWidth = text.length * charWidth + (text.length - 1) * spacing;
  let currX = -totalWidth / 2;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const shape = new THREE.Shape();
    const cx = currX + charWidth / 2;
    const cy = offsetY;

    if (/[oO0]/.test(ch)) {
      shape.absarc(cx, cy, charWidth * 0.48, 0, Math.PI * 2, false);
      const hole = new THREE.Path();
      hole.absarc(cx, cy, charWidth * 0.24, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    } else {
      // Rounded block character representation
      const w = charWidth * 0.85;
      const h = charHeight;
      const cr = 2 * scale;
      const x0 = cx - w / 2;
      const y0 = cy - h / 2;
      shape.moveTo(x0 + cr, y0);
      shape.lineTo(x0 + w - cr, y0);
      shape.quadraticCurveTo(x0 + w, y0, x0 + w, y0 + cr);
      shape.lineTo(x0 + w, y0 + h - cr);
      shape.quadraticCurveTo(x0 + w, y0 + h, x0 + w - cr, y0 + h);
      shape.lineTo(x0 + cr, y0 + h);
      shape.quadraticCurveTo(x0, y0 + h, x0, y0 + h - cr);
      shape.lineTo(x0, y0 + cr);
      shape.quadraticCurveTo(x0, y0, x0 + cr, y0);
      shape.closePath();
    }

    shapes.push(shape);
    svgPaths.push(`M ${currX.toFixed(2)} ${(-offsetY).toFixed(2)} l ${charWidth.toFixed(2)} 0 l 0 ${charHeight.toFixed(2)} l ${(-charWidth).toFixed(2)} 0 Z`);
    currX += charWidth + spacing;
  }

  return {
    shapes,
    svgPaths,
    bounds: { minX: -totalWidth / 2, maxX: totalWidth / 2, width: totalWidth },
  };
}
