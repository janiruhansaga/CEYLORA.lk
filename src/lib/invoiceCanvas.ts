import { siteConfig } from "@/config/site";
import { OFFICIAL_INVOICE_TEMPLATE_SRC } from "@/lib/invoiceTemplateData";
import { formatLkr } from "@/data/store";
import type { CartItem, OrderCustomerDetails } from "@/context/StoreContext";

export type InvoiceThemeId = "official-template" | "noir-gold";

export interface InvoiceOrderSnapshot {
  orderId: string;
  issuedAtIso: string;
  items: CartItem[];
  subtotalLkr: number;
  customer: OrderCustomerDetails;
  whatsappUrl: string;
  whatsappMessage: string;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 2
): string[] {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width > maxWidth && current) {
      lines.push(current);
      current = word;
      if (lines.length >= maxLines - 1) {
        break;
      }
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines.slice(0, maxLines);
}

function drawLotusCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  topY: number,
  scale: number,
  strokeStyle: string | CanvasGradient
) {
  ctx.save();
  ctx.translate(cx - 24 * scale, topY);
  ctx.scale(scale, scale);
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 1.65;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  ctx.beginPath();
  ctx.moveTo(24, 3);
  ctx.bezierCurveTo(21.6, 8.2, 21.2, 14.5, 24, 21.5);
  ctx.bezierCurveTo(26.8, 14.5, 26.4, 8.2, 24, 3);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(24, 21.5);
  ctx.bezierCurveTo(18.5, 17.8, 15.2, 12.6, 15.6, 7.5);
  ctx.bezierCurveTo(19.6, 9.8, 22.3, 14.6, 24, 21.5);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(24, 21.5);
  ctx.bezierCurveTo(29.5, 17.8, 32.8, 12.6, 32.4, 7.5);
  ctx.bezierCurveTo(28.4, 9.8, 25.7, 14.6, 24, 21.5);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(23.5, 21.5);
  ctx.bezierCurveTo(15.5, 21, 9.5, 17.8, 6.5, 13.5);
  ctx.bezierCurveTo(11.8, 13.6, 17.6, 16.4, 23.5, 21.5);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(24.5, 21.5);
  ctx.bezierCurveTo(32.5, 21, 38.5, 17.8, 41.5, 13.5);
  ctx.bezierCurveTo(36.2, 13.6, 30.4, 16.4, 24.5, 21.5);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(12, 24.8);
  ctx.quadraticCurveTo(24, 22.4, 36, 24.8);
  ctx.stroke();

  ctx.restore();
}

function drawGoldWaxSeal(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  isLight: boolean
) {
  ctx.save();
  ctx.translate(cx, cy);

  const aura = ctx.createRadialGradient(0, 0, radius * 0.4, 0, 0, radius * 1.4);
  aura.addColorStop(
    0,
    isLight ? "rgba(182, 140, 55, 0.24)" : "rgba(226, 184, 102, 0.32)"
  );
  aura.addColorStop(1, "rgba(226, 184, 102, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.4, 0, Math.PI * 2);
  ctx.fill();

  const lobes = 24;
  ctx.beginPath();
  for (let i = 0; i <= lobes * 8; i++) {
    const angle = (i / (lobes * 8)) * Math.PI * 2;
    const wave = Math.sin(angle * lobes) * 2.5;
    const r = radius + wave;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  const sealGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
  sealGrad.addColorStop(0, "#F4DC9E");
  sealGrad.addColorStop(0.42, "#C49A3A");
  sealGrad.addColorStop(0.75, "#8E6926");
  sealGrad.addColorStop(1, "#D8B058");
  ctx.fillStyle = sealGrad;
  ctx.fill();

  ctx.strokeStyle = isLight
    ? "rgba(110, 76, 26, 0.45)"
    : "rgba(255, 244, 214, 0.55)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  const innerGrad = ctx.createRadialGradient(-10, -10, 4, 0, 0, radius * 0.8);
  innerGrad.addColorStop(0, "#B48634");
  innerGrad.addColorStop(0.68, "#7D5822");
  innerGrad.addColorStop(1, "#5C3F19");
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.78, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(250, 232, 186, 0.78)";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.7, 0, Math.PI * 2);
  ctx.stroke();

  drawLotusCrest(ctx, 0, -24, 1.15, "#F9E7BC");

  ctx.fillStyle = "#FBEBC2";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = '600 11px "Segoe UI", sans-serif';
  ctx.fillText("CEYLORA", 0, 14);
  ctx.font = '500 8.5px "Segoe UI", sans-serif';
  ctx.fillStyle = "rgba(251, 235, 194, 0.88)";
  ctx.fillText("SRI LANKA · AUTHENTIC", 0, 28);

  ctx.restore();
}

function drawCornerFlourish(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  flipX: 1 | -1,
  flipY: 1 | -1,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX, flipY);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;

  ctx.beginPath();
  ctx.moveTo(0, 32);
  ctx.lineTo(0, 0);
  ctx.lineTo(32, 0);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(8, 22);
  ctx.lineTo(8, 8);
  ctx.lineTo(22, 8);
  ctx.stroke();

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(8, 3);
  ctx.lineTo(11, 8);
  ctx.lineTo(8, 13);
  ctx.lineTo(5, 8);
  ctx.closePath();
  ctx.fill();

  ctx.restore();
}

export function formatInvoiceDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    if (/^https?:\/\//i.test(src)) {
      try {
        if (
          typeof window !== "undefined" &&
          new URL(src).origin !== window.location.origin
        ) {
          img.crossOrigin = "anonymous";
        }
      } catch {
        // ignore URL parse error
      }
    }
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${src}`));
    img.src = src;
  });
}

/**
 * Renders the Official CEYLORA A4 Invoice PNG directly onto the user's
 * custom uploaded white & bronze-gold geometric template (1414 x 2000).
 */
async function renderOfficialTemplateCanvas(
  order: InvoiceOrderSnapshot
): Promise<HTMLCanvasElement> {
  const W = 1414;
  const H = 2000;
  const LEFT = 124;
  const RIGHT = W - 124; // 1290
  const INNER_W = RIGHT - LEFT; // 1166

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  // White base fallback + draw uploaded INVOICE template cleanly at full resolution
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, W, H);

  try {
    const templateImg = await loadImage(OFFICIAL_INVOICE_TEMPLATE_SRC);
    ctx.drawImage(templateImg, 0, 0, W, H);
  } catch {
    // Fallback subtle border if image fails to load
    ctx.strokeStyle = "#B68C37";
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 24, W - 48, H - 48);
  }

  // Bronze-Gold gradient matching the exact geometric corner ribbons on the template
  const ribbonGrad = ctx.createLinearGradient(LEFT, 0, RIGHT, 0);
  ribbonGrad.addColorStop(0, "#4E3829");
  ribbonGrad.addColorStop(0.45, "#8E6B2D");
  ribbonGrad.addColorStop(1, "#BE953B");

  const accentGrad = ctx.createLinearGradient(192, 160, 560, 260);
  accentGrad.addColorStop(0, "#5B412D");
  accentGrad.addColorStop(0.55, "#9A742E");
  accentGrad.addColorStop(1, "#C49A3A");

  ctx.textBaseline = "top";

  // ------------------------------------------------------------------
  // 1. TOP BRAND LETTERHEAD (above template's bold "INVOICE" at y=321..404)
  // ------------------------------------------------------------------
  drawLotusCrest(ctx, 226, 174, 1.55, accentGrad);

  ctx.textAlign = "left";
  ctx.fillStyle = "#231811";
  ctx.font = '600 38px Georgia, "Times New Roman", serif';
  ctx.fillText("C E Y L O R A", 282, 176);

  ctx.fillStyle = "#8F6A2B";
  ctx.font = '600 13px "Segoe UI", -apple-system, sans-serif';
  ctx.fillText("THE SOUL OF CEYLON   ·   SRI LANKA", 284, 224);

  // Subtle Bronze Accent Bar directly under template's "INVOICE" heading (y=404)
  const barGrad = ctx.createLinearGradient(192, 428, 420, 428);
  barGrad.addColorStop(0, "#5B412D");
  barGrad.addColorStop(0.6, "#A67F31");
  barGrad.addColorStop(1, "#D0A646");
  ctx.fillStyle = barGrad;
  drawRoundedRect(ctx, 192, 428, 120, 5, 2.5);
  ctx.fill();

  ctx.fillStyle = "#6B5644";
  ctx.font = '600 14.5px "Segoe UI", -apple-system, sans-serif';
  ctx.fillText("OFFICIAL BOUTIQUE ORDER RECEIPT", 192, 448);

  // ------------------------------------------------------------------
  // 2. TOP-RIGHT INVOICE METADATA (safely clear of top-right geometric art)
  // ------------------------------------------------------------------
  const metaRightX = 1230;

  // Status Pill (y=316, right edge x=1162 — well left of art at x=1196)
  const pillW = 264;
  const pillH = 38;
  const pillX = 1162 - pillW;
  const pillY = 314;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 19);
  ctx.fillStyle = "rgba(176, 134, 54, 0.12)";
  ctx.fill();
  ctx.strokeStyle = "rgba(154, 116, 46, 0.45)";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#8A6525";
  ctx.font = '600 12.5px "Segoe UI", sans-serif';
  ctx.fillText("✦  DEMO ORDER CONFIRMED", pillX + pillW / 2, pillY + pillH / 2 + 0.5);
  ctx.textBaseline = "top";

  ctx.textAlign = "right";
  ctx.fillStyle = "#8F6A2B";
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText("INVOICE REFERENCE", metaRightX, 372);

  ctx.fillStyle = "#1D140E";
  ctx.font = '700 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(order.orderId, metaRightX, 392);

  ctx.fillStyle = "#8F6A2B";
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText("ISSUED DATE & TIME", metaRightX, 434);

  ctx.fillStyle = "#4A392C";
  ctx.font = '500 17px "Segoe UI", sans-serif';
  ctx.fillText(formatInvoiceDate(order.issuedAtIso), metaRightX, 454);

  // Full-Width Hairline Gold Rule
  ctx.strokeStyle = "rgba(166, 127, 49, 0.35)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(LEFT, 512);
  ctx.lineTo(RIGHT, 512);
  ctx.stroke();

  // ------------------------------------------------------------------
  // 3. CLIENT & DELIVERY CARD (y=540..744)
  // ------------------------------------------------------------------
  const hasNote = Boolean(order.customer.note.trim());
  const clientCardY = 538;
  const clientCardH = hasNote ? 228 : 178;

  drawRoundedRect(ctx, LEFT, clientCardY, INNER_W, clientCardH, 20);
  ctx.fillStyle = "#FAF7F2";
  ctx.fill();
  ctx.strokeStyle = "rgba(166, 127, 49, 0.28)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Left vertical gold accent bar inside card
  ctx.fillStyle = barGrad;
  drawRoundedRect(ctx, LEFT + 18, clientCardY + 24, 4, clientCardH - 48, 2);
  ctx.fill();

  const col1X = LEFT + 44;
  const col2X = LEFT + INNER_W * 0.52;

  ctx.textAlign = "left";
  ctx.fillStyle = "#946E2B";
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText("BILLED & PREPARED FOR", col1X, clientCardY + 26);
  ctx.fillText("DELIVERY & DISPATCH", col2X, clientCardY + 26);

  ctx.fillStyle = "#1D140E";
  ctx.font = '600 28px Georgia, "Times New Roman", serif';
  ctx.fillText(order.customer.fullName.trim() || "CEYLORA Guest", col1X, clientCardY + 48);

  ctx.fillStyle = "#4D3C2E";
  ctx.font = '500 18px "Segoe UI", sans-serif';
  ctx.fillText(
    `Contact: ${order.customer.phone.trim() || "—"}`,
    col1X,
    clientCardY + 90
  );

  // Delivery method pill on right column
  ctx.fillStyle = "#1D140E";
  ctx.font = '600 21px "Segoe UI", sans-serif';
  ctx.fillText(order.customer.deliveryMethod, col2X, clientCardY + 50);

  const addrText =
    order.customer.address.trim() ||
    (order.customer.deliveryMethod === "Boutique Pickup"
      ? "CEYLORA Atelier · Colombo, Sri Lanka"
      : "Sri Lanka");
  ctx.fillStyle = "#5B4839";
  ctx.font = '400 16.5px "Segoe UI", sans-serif';
  const addrLines = wrapText(ctx, addrText, INNER_W * 0.44, 2);
  addrLines.forEach((line, i) => {
    ctx.fillText(line, col2X, clientCardY + 84 + i * 24);
  });

  if (hasNote) {
    const noteY = clientCardY + 150;
    ctx.strokeStyle = "rgba(166, 127, 49, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(col1X, noteY);
    ctx.lineTo(RIGHT - 32, noteY);
    ctx.stroke();

    ctx.fillStyle = "#946E2B";
    ctx.font = '600 11.5px "Segoe UI", sans-serif';
    ctx.fillText("CLIENT NOTE", col1X, noteY + 14);

    ctx.fillStyle = "#4A392C";
    ctx.font = 'italic 17.5px Georgia, "Times New Roman", serif';
    const noteLines = wrapText(
      ctx,
      `“${order.customer.note.trim()}”`,
      INNER_W - 88,
      1
    );
    ctx.fillText(noteLines[0] || "", col1X, noteY + 34);
  }

  // ------------------------------------------------------------------
  // 4. ITEMIZED FRAGRANCE TABLE (safely fits above y=1395)
  // ------------------------------------------------------------------
  const tableTopY = clientCardY + clientCardH + 34;
  const maxTableBottomY = 1385;
  const tableHeaderH = 56;
  const availableRowsH = maxTableBottomY - (tableTopY + tableHeaderH);

  // Adaptive row height so 1-7 items fit cleanly within the A4 frame
  const baseRowHeights = order.items.map((item) => {
    let h = 98;
    if (item.giftWrap) h += 26;
    if (item.kind === "gift-card" && item.giftCardMeta) h += 30;
    return h;
  });
  const rawTotalRowsH = baseRowHeights.reduce((a, b) => a + b, 0);
  const rowScale = rawTotalRowsH > availableRowsH ? availableRowsH / rawTotalRowsH : 1;
  const finalRowHeights = baseRowHeights.map((h) => Math.floor(h * rowScale));
  const tableBodyH = Math.max(130, finalRowHeights.reduce((a, b) => a + b, 0) + 12);
  const tableTotalH = tableHeaderH + tableBodyH;

  // Table Outer Border & White Card
  drawRoundedRect(ctx, LEFT, tableTopY, INNER_W, tableTotalH, 18);
  ctx.fillStyle = "#FFFFFF";
  ctx.fill();
  ctx.strokeStyle = "rgba(166, 127, 49, 0.3)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Table Bronze-Gold Gradient Header Bar
  ctx.save();
  drawRoundedRect(ctx, LEFT, tableTopY, INNER_W, tableTotalH, 18);
  ctx.clip();
  ctx.fillStyle = ribbonGrad;
  ctx.fillRect(LEFT, tableTopY, INNER_W, tableHeaderH);
  ctx.restore();

  const colNoX = LEFT + 28;
  const colDescX = LEFT + 92;
  const colQtyX = LEFT + INNER_W * 0.62;
  const colUnitX = LEFT + INNER_W * 0.8;
  const colTotalX = RIGHT - 28;

  ctx.fillStyle = "#FFFFFF";
  ctx.font = '600 13px "Segoe UI", sans-serif';
  ctx.textBaseline = "middle";
  const headerMidY = tableTopY + tableHeaderH / 2 + 1;
  ctx.textAlign = "left";
  ctx.fillText("NO.", colNoX, headerMidY);
  ctx.fillText("FRAGRANCE EDITION & DETAILS", colDescX, headerMidY);
  ctx.textAlign = "center";
  ctx.fillText("QTY", colQtyX, headerMidY);
  ctx.textAlign = "right";
  ctx.fillText("UNIT PRICE", colUnitX, headerMidY);
  ctx.fillText("AMOUNT", colTotalX, headerMidY);
  ctx.textBaseline = "top";

  // Subtle giant lotus watermark centered inside the table body
  ctx.save();
  ctx.globalAlpha = 0.045;
  drawLotusCrest(
    ctx,
    W / 2,
    tableTopY + tableHeaderH + Math.max(10, (tableBodyH - 220) / 2),
    8.5,
    "#9A742E"
  );
  ctx.restore();

  let rowY = tableTopY + tableHeaderH + 4;
  order.items.forEach((item, idx) => {
    const rh = finalRowHeights[idx];

    if (idx % 2 === 1) {
      ctx.fillStyle = "rgba(250, 246, 239, 0.82)";
      ctx.fillRect(LEFT + 2, rowY, INNER_W - 4, rh);
    }

    if (idx > 0) {
      ctx.strokeStyle = "rgba(166, 127, 49, 0.2)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(LEFT + 20, rowY);
      ctx.lineTo(RIGHT - 20, rowY);
      ctx.stroke();
    }

    const padTop = Math.round(18 * rowScale);

    // Row Index
    ctx.textAlign = "left";
    ctx.fillStyle = "#9A742E";
    ctx.font = `600 ${Math.round(16 * Math.max(0.85, rowScale))}px "Segoe UI", sans-serif`;
    ctx.fillText(String(idx + 1).padStart(2, "0"), colNoX, rowY + padTop + 4);

    // Item Title
    ctx.fillStyle = "#1D140E";
    ctx.font = `600 ${Math.round(23 * Math.max(0.82, rowScale))}px Georgia, "Times New Roman", serif`;
    ctx.fillText(item.name, colDescX, rowY + padTop);

    // Subtitle + SKU
    ctx.fillStyle = "#6E5A49";
    ctx.font = `400 ${Math.round(14.5 * Math.max(0.85, rowScale))}px "Segoe UI", sans-serif`;
    ctx.fillText(
      `${item.subtitle}  ·  SKU ${item.sku}`,
      colDescX,
      rowY + padTop + Math.round(31 * rowScale)
    );

    let extraY = rowY + padTop + Math.round(54 * rowScale);
    if (item.giftWrap) {
      ctx.fillStyle = "#9A742E";
      ctx.font = `600 ${Math.round(13 * Math.max(0.85, rowScale))}px "Segoe UI", sans-serif`;
      ctx.fillText("✦ Complimentary Luxury Gift Wrap Included", colDescX, extraY);
      extraY += Math.round(22 * rowScale);
    }

    if (item.kind === "gift-card" && item.giftCardMeta) {
      const m = item.giftCardMeta;
      ctx.fillStyle = "#5B4839";
      ctx.font = `italic ${Math.round(14 * Math.max(0.85, rowScale))}px Georgia, "Times New Roman", serif`;
      ctx.fillText(
        `To: ${m.recipientName}  ·  From: ${m.senderName}  ·  ${m.deliveryFormat}`,
        colDescX,
        extraY
      );
    }

    // Qty
    ctx.textAlign = "center";
    ctx.fillStyle = "#1D140E";
    ctx.font = `600 ${Math.round(18 * Math.max(0.85, rowScale))}px "Segoe UI", sans-serif`;
    ctx.fillText(`× ${item.quantity}`, colQtyX, rowY + padTop + 8);

    // Unit Price
    ctx.textAlign = "right";
    ctx.fillStyle = "#5B4839";
    ctx.font = `400 ${Math.round(16.5 * Math.max(0.85, rowScale))}px "Segoe UI", sans-serif`;
    ctx.fillText(formatLkr(item.unitPriceLkr), colUnitX, rowY + padTop + 9);

    // Line Total
    ctx.fillStyle = "#1D140E";
    ctx.font = `700 ${Math.round(19 * Math.max(0.85, rowScale))}px "Segoe UI", sans-serif`;
    ctx.fillText(
      formatLkr(item.unitPriceLkr * item.quantity),
      colTotalX,
      rowY + padTop + 7
    );

    rowY += rh;
  });

  // ------------------------------------------------------------------
  // 5. PAYMENT NOTE (LEFT) + GRAND TOTAL SUMMARY (RIGHT) — above bottom-left art
  // ------------------------------------------------------------------
  const summaryTopY = Math.max(tableTopY + tableTotalH + 34, 1410);

  // Left Note Panel (stays above y=1545 so zero overlap with bottom-left ribbons!)
  const noteBoxW = 510;
  const noteBoxH = 126;
  if (summaryTopY + noteBoxH <= 1560) {
    drawRoundedRect(ctx, LEFT, summaryTopY, noteBoxW, noteBoxH, 16);
    ctx.fillStyle = "#FAF7F2";
    ctx.fill();
    ctx.strokeStyle = "rgba(166, 127, 49, 0.25)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#8F6A2B";
    ctx.font = '600 12px "Segoe UI", sans-serif';
    ctx.fillText("BOUTIQUE CONCIERGE NOTE", LEFT + 24, summaryTopY + 22);

    ctx.fillStyle = "#574537";
    ctx.font = '400 14.5px "Segoe UI", sans-serif';
    ctx.fillText(
      "Demo boutique invoice · Zero online card charge.",
      LEFT + 24,
      summaryTopY + 48
    );
    ctx.fillText(
      "Share this invoice on WhatsApp to confirm delivery & ribbon.",
      LEFT + 24,
      summaryTopY + 72
    );
    ctx.fillStyle = "#8F6A2B";
    ctx.font = '600 12.5px "Segoe UI", sans-serif';
    ctx.fillText("WHATSAPP CONCIERGE  ·  COLOMBO, SRI LANKA", LEFT + 24, summaryTopY + 98);
  }

  // Right Totals Card (x=676..1290)
  const sumX = 676;
  const sumW = RIGHT - sumX; // 614
  const sumLabelX = sumX + 26;
  const sumValX = RIGHT - 26;

  drawRoundedRect(ctx, sumX, summaryTopY, sumW, 212, 18);
  ctx.fillStyle = "#FAF7F2";
  ctx.fill();
  ctx.strokeStyle = "rgba(166, 127, 49, 0.34)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#6E5A49";
  ctx.font = '500 14.5px "Segoe UI", sans-serif';
  ctx.fillText("Boutique Subtotal", sumLabelX, summaryTopY + 24);
  ctx.fillText("Luxury Gift Presentation", sumLabelX, summaryTopY + 58);
  ctx.fillText("Delivery Concierge", sumLabelX, summaryTopY + 92);

  ctx.textAlign = "right";
  ctx.fillStyle = "#1D140E";
  ctx.font = '600 16px "Segoe UI", sans-serif';
  ctx.fillText(formatLkr(order.subtotalLkr), sumValX, summaryTopY + 23);

  ctx.fillStyle = "#946E2B";
  ctx.font = '700 14px "Segoe UI", sans-serif';
  ctx.fillText("COMPLIMENTARY", sumValX, summaryTopY + 58);

  ctx.fillStyle = "#5B4839";
  ctx.font = '500 14.5px "Segoe UI", sans-serif';
  ctx.fillText("Confirmed on WhatsApp", sumValX, summaryTopY + 92);

  // Solid Bronze-Gold Total Bar inside Summary Card
  const totalBarY = summaryTopY + 130;
  const totalBarH = 68;
  drawRoundedRect(ctx, sumX + 14, totalBarY, sumW - 28, totalBarH, 13);
  const totalGrad = ctx.createLinearGradient(sumX + 14, totalBarY, RIGHT - 14, totalBarY);
  totalGrad.addColorStop(0, "#4B3525");
  totalGrad.addColorStop(0.5, "#8E6B2D");
  totalGrad.addColorStop(1, "#BE953B");
  ctx.fillStyle = totalGrad;
  ctx.fill();

  ctx.textBaseline = "middle";
  ctx.textAlign = "left";
  ctx.fillStyle = "rgba(255, 250, 240, 0.92)";
  ctx.font = '600 14px "Segoe UI", sans-serif';
  ctx.fillText("ESTIMATED TOTAL", sumLabelX + 8, totalBarY + totalBarH / 2 + 1);

  ctx.textAlign = "right";
  ctx.fillStyle = "#FFFFFF";
  ctx.font = '700 32px Georgia, "Times New Roman", serif';
  ctx.fillText(
    formatLkr(order.subtotalLkr),
    sumValX - 8,
    totalBarY + totalBarH / 2 + 1
  );
  ctx.textBaseline = "top";

  // ------------------------------------------------------------------
  // 6. BOTTOM-RIGHT OFFICIAL GOLD WAX SEAL & BRAND SIGN-OFF
  //    (x=780..1290, y=1700..1920 — 100% clear of bottom-left template art!)
  // ------------------------------------------------------------------
  const sealCx = 1216;
  const sealCy = 1812;
  drawGoldWaxSeal(ctx, sealCx, sealCy, 66, true);

  const footerTextRightX = 1122;
  ctx.textAlign = "right";
  ctx.fillStyle = "#231811";
  ctx.font = 'italic 24px Georgia, "Times New Roman", serif';
  ctx.fillText("“More than a perfume… A piece of Sri Lanka.”", footerTextRightX, 1756);

  ctx.fillStyle = "#8F6A2B";
  ctx.font = '600 13.5px "Segoe UI", sans-serif';
  ctx.fillText(
    `MAISON CEYLORA  ·  ${siteConfig.contact.location.toUpperCase()}`,
    footerTextRightX,
    1800
  );

  ctx.fillStyle = "#6E5A49";
  ctx.font = '400 13.5px "Segoe UI", sans-serif';
  ctx.fillText(
    `OFFICIAL BOUTIQUE INVOICE  ·  ${siteConfig.siteUrl.replace(/^https?:\/\//, "")}`,
    footerTextRightX,
    1826
  );
  ctx.fillText(
    "Thank you for choosing authentic Ceylon luxury.",
    footerTextRightX,
    1850
  );

  return canvas;
}

/**
 * Optional Noir Espresso & Gold Collector Edition Card Renderer.
 */
async function renderNoirGoldCanvas(
  order: InvoiceOrderSnapshot
): Promise<HTMLCanvasElement> {
  const W = 1240;
  const PAD = 64;
  const INNER_W = W - PAD * 2;

  const rowHeights = order.items.map((item) => {
    let h = 88;
    if (item.giftWrap) h += 26;
    if (item.kind === "gift-card" && item.giftCardMeta) h += 44;
    return h;
  });
  const totalItemsHeight = rowHeights.reduce((a, b) => a + b, 0);
  const noteExtra = order.customer.note.trim() ? 66 : 0;
  const H = Math.max(1420, 1020 + totalItemsHeight + noteExtra);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D context unavailable");

  const palette = {
    bgTop: "#1F150E",
    bgMid: "#150E09",
    bgBot: "#1C120B",
    panelBg: "rgba(255, 247, 232, 0.055)",
    panelBorder: "rgba(232, 198, 132, 0.24)",
    tableHeaderBg: "rgba(226, 186, 112, 0.12)",
    textPrimary: "#F8F1E4",
    textSecondary: "#E2D1B8",
    textMuted: "#B7A082",
    goldAccent: "#E2BE78",
    goldBright: "#F5DC9F",
    divider: "rgba(232, 198, 132, 0.2)",
    pillBg: "rgba(226, 186, 112, 0.14)",
    pillBorder: "rgba(240, 206, 136, 0.48)",
  };

  const goldGradient = ctx.createLinearGradient(0, 0, W, H);
  goldGradient.addColorStop(0, "#F8E5B8");
  goldGradient.addColorStop(0.35, "#D8AC5E");
  goldGradient.addColorStop(0.7, "#F2D594");
  goldGradient.addColorStop(1, "#B8883C");

  ctx.save();
  drawRoundedRect(ctx, 0, 0, W, H, 40);
  ctx.clip();

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, palette.bgTop);
  bgGrad.addColorStop(0.5, palette.bgMid);
  bgGrad.addColorStop(1, palette.bgBot);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  const topGlow = ctx.createRadialGradient(W * 0.5, 160, 20, W * 0.5, 160, 560);
  topGlow.addColorStop(0, "rgba(226, 176, 90, 0.24)");
  topGlow.addColorStop(1, "rgba(226, 176, 90, 0)");
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalAlpha = 0.045;
  drawLotusCrest(ctx, W / 2, H * 0.36, 11, palette.goldAccent);
  ctx.restore();

  drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 28);
  ctx.strokeStyle = goldGradient;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  drawRoundedRect(ctx, 34, 34, W - 68, H - 68, 20);
  ctx.strokeStyle = palette.divider;
  ctx.lineWidth = 1;
  ctx.stroke();

  const cornerColor = "rgba(238, 200, 126, 0.58)";
  drawCornerFlourish(ctx, 48, 48, 1, 1, cornerColor);
  drawCornerFlourish(ctx, W - 48, 48, -1, 1, cornerColor);
  drawCornerFlourish(ctx, 48, H - 48, 1, -1, cornerColor);
  drawCornerFlourish(ctx, W - 48, H - 48, -1, -1, cornerColor);

  let cursorY = 74;
  drawLotusCrest(ctx, W / 2, cursorY, 2.0, goldGradient);
  cursorY += 66;

  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  ctx.fillStyle = goldGradient;
  ctx.font = '500 54px Georgia, "Times New Roman", serif';
  ctx.fillText("C  E  Y  L  O  R  A", W / 2, cursorY);
  cursorY += 68;

  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 14px "Segoe UI", -apple-system, sans-serif';
  ctx.fillText("THE SOUL OF CEYLON   ·   BOUTIQUE ORDER INVOICE", W / 2, cursorY);
  cursorY += 58;

  const metaH = 104;
  drawRoundedRect(ctx, PAD, cursorY, INNER_W, metaH, 20);
  ctx.fillStyle = palette.panelBg;
  ctx.fill();
  ctx.strokeStyle = palette.panelBorder;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText("INVOICE REFERENCE", PAD + 30, cursorY + 22);
  ctx.fillStyle = palette.textPrimary;
  ctx.font = '600 24px ui-monospace, SFMono-Regular, Menlo, monospace';
  ctx.fillText(order.orderId, PAD + 30, cursorY + 46);

  ctx.textAlign = "center";
  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText("ISSUED DATE & TIME", W / 2, cursorY + 22);
  ctx.fillStyle = palette.textSecondary;
  ctx.font = '500 18px "Segoe UI", sans-serif';
  ctx.fillText(formatInvoiceDate(order.issuedAtIso), W / 2, cursorY + 50);

  const pillW = 248;
  const pillH = 38;
  const pillX = W - PAD - pillW - 28;
  const pillY = cursorY + (metaH - pillH) / 2;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 19);
  ctx.fillStyle = palette.pillBg;
  ctx.fill();
  ctx.strokeStyle = palette.pillBorder;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = palette.goldBright;
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText("✦  DEMO ORDER CONFIRMED", pillX + pillW / 2, pillY + pillH / 2 + 1);
  ctx.textBaseline = "top";

  cursorY += metaH + 24;

  const clientH = 156 + noteExtra;
  drawRoundedRect(ctx, PAD, cursorY, INNER_W, clientH, 20);
  ctx.fillStyle = palette.panelBg;
  ctx.fill();
  ctx.strokeStyle = palette.panelBorder;
  ctx.stroke();

  const col1X = PAD + 30;
  const col2X = PAD + INNER_W * 0.52;
  ctx.textAlign = "left";
  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 11.5px "Segoe UI", sans-serif';
  ctx.fillText("PREPARED FOR", col1X, cursorY + 24);
  ctx.fillText("WHATSAPP / CONTACT", col2X, cursorY + 24);

  ctx.fillStyle = palette.textPrimary;
  ctx.font = '500 24px Georgia, "Times New Roman", serif';
  ctx.fillText(order.customer.fullName.trim() || "CEYLORA Guest", col1X, cursorY + 46);
  ctx.font = '500 20px "Segoe UI", sans-serif';
  ctx.fillText(order.customer.phone.trim() || "—", col2X, cursorY + 48);

  ctx.strokeStyle = palette.divider;
  ctx.beginPath();
  ctx.moveTo(PAD + 28, cursorY + 90);
  ctx.lineTo(W - PAD - 28, cursorY + 90);
  ctx.stroke();

  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 11.5px "Segoe UI", sans-serif';
  ctx.fillText("DELIVERY PREFERENCE", col1X, cursorY + 104);
  ctx.fillText("DESTINATION / ADDRESS", col2X, cursorY + 104);

  ctx.fillStyle = palette.textSecondary;
  ctx.font = '500 17px "Segoe UI", sans-serif';
  ctx.fillText(order.customer.deliveryMethod, col1X, cursorY + 126);
  const addrText =
    order.customer.address.trim() ||
    (order.customer.deliveryMethod === "Boutique Pickup"
      ? "CEYLORA Atelier · Colombo, Sri Lanka"
      : "Sri Lanka");
  const addrLines = wrapText(ctx, addrText, INNER_W * 0.44, 1);
  ctx.fillText(addrLines[0] || addrText, col2X, cursorY + 126);

  if (order.customer.note.trim()) {
    ctx.strokeStyle = palette.divider;
    ctx.beginPath();
    ctx.moveTo(PAD + 28, cursorY + 162);
    ctx.lineTo(W - PAD - 28, cursorY + 162);
    ctx.stroke();
    ctx.fillStyle = palette.goldAccent;
    ctx.font = '600 11px "Segoe UI", sans-serif';
    ctx.fillText("CLIENT NOTE", col1X, cursorY + 174);
    ctx.fillStyle = palette.textSecondary;
    ctx.font = 'italic 17px Georgia, "Times New Roman", serif';
    const noteLines = wrapText(ctx, `"${order.customer.note.trim()}"`, INNER_W - 60, 1);
    ctx.fillText(noteLines[0] || "", col1X, cursorY + 194);
  }

  cursorY += clientH + 26;

  const tableHeaderH = 48;
  const tableH = tableHeaderH + totalItemsHeight + 12;
  drawRoundedRect(ctx, PAD, cursorY, INNER_W, tableH, 20);
  ctx.fillStyle = palette.panelBg;
  ctx.fill();
  ctx.strokeStyle = palette.panelBorder;
  ctx.stroke();

  ctx.save();
  drawRoundedRect(ctx, PAD, cursorY, INNER_W, tableH, 20);
  ctx.clip();
  ctx.fillStyle = palette.tableHeaderBg;
  ctx.fillRect(PAD, cursorY, INNER_W, tableHeaderH);
  ctx.restore();

  const colItemX = PAD + 28;
  const colQtyX = PAD + INNER_W * 0.62;
  const colUnitX = PAD + INNER_W * 0.78;
  const colAmtX = W - PAD - 28;

  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.textAlign = "left";
  ctx.fillText("FRAGRANCE EDITION & DETAILS", colItemX, cursorY + 18);
  ctx.textAlign = "center";
  ctx.fillText("QTY", colQtyX, cursorY + 18);
  ctx.textAlign = "right";
  ctx.fillText("UNIT PRICE", colUnitX, cursorY + 18);
  ctx.fillText("TOTAL", colAmtX, cursorY + 18);

  let rowY = cursorY + tableHeaderH + 6;
  order.items.forEach((item, idx) => {
    const rh = rowHeights[idx];
    if (idx > 0) {
      ctx.strokeStyle = palette.divider;
      ctx.beginPath();
      ctx.moveTo(PAD + 24, rowY);
      ctx.lineTo(W - PAD - 24, rowY);
      ctx.stroke();
    }
    ctx.textAlign = "left";
    ctx.fillStyle = palette.textPrimary;
    ctx.font = '500 22px Georgia, "Times New Roman", serif';
    ctx.fillText(item.name, colItemX, rowY + 18);
    ctx.fillStyle = palette.textMuted;
    ctx.font = '400 14px "Segoe UI", sans-serif';
    ctx.fillText(`${item.subtitle}  ·  SKU ${item.sku}`, colItemX, rowY + 48);

    let metaY = rowY + 72;
    if (item.giftWrap) {
      ctx.fillStyle = palette.goldAccent;
      ctx.font = '500 13px "Segoe UI", sans-serif';
      ctx.fillText("✦ Complimentary Luxury Gift Wrap Included", colItemX, metaY);
      metaY += 24;
    }
    if (item.kind === "gift-card" && item.giftCardMeta) {
      const m = item.giftCardMeta;
      ctx.fillStyle = palette.textSecondary;
      ctx.font = 'italic 14px Georgia, "Times New Roman", serif';
      ctx.fillText(
        `To: ${m.recipientName}  ·  From: ${m.senderName}  ·  ${m.deliveryFormat}`,
        colItemX,
        metaY
      );
    }

    ctx.textAlign = "center";
    ctx.fillStyle = palette.textPrimary;
    ctx.font = '500 18px "Segoe UI", sans-serif';
    ctx.fillText(`× ${item.quantity}`, colQtyX, rowY + 26);

    ctx.textAlign = "right";
    ctx.fillStyle = palette.textSecondary;
    ctx.font = '400 16px "Segoe UI", sans-serif';
    ctx.fillText(formatLkr(item.unitPriceLkr), colUnitX, rowY + 27);

    ctx.fillStyle = palette.goldBright;
    ctx.font = '600 19px "Segoe UI", sans-serif';
    ctx.fillText(formatLkr(item.unitPriceLkr * item.quantity), colAmtX, rowY + 25);

    rowY += rh;
  });

  cursorY += tableH + 26;

  const summaryH = 166;
  drawRoundedRect(ctx, PAD, cursorY, INNER_W, summaryH, 22);
  ctx.fillStyle = palette.panelBg;
  ctx.fill();
  ctx.strokeStyle = palette.pillBorder;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  const sumLabelX = PAD + 32;
  const sumValX = W - PAD - 32;
  ctx.textAlign = "left";
  ctx.fillStyle = palette.textMuted;
  ctx.font = '500 14px "Segoe UI", sans-serif';
  ctx.fillText("BOUTIQUE SUBTOTAL", sumLabelX, cursorY + 24);
  ctx.fillText("LUXURY GIFT PRESENTATION", sumLabelX, cursorY + 56);
  ctx.textAlign = "right";
  ctx.fillStyle = palette.textPrimary;
  ctx.font = '500 16px "Segoe UI", sans-serif';
  ctx.fillText(formatLkr(order.subtotalLkr), sumValX, cursorY + 23);
  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 14px "Segoe UI", sans-serif';
  ctx.fillText("COMPLIMENTARY", sumValX, cursorY + 56);

  ctx.strokeStyle = palette.pillBorder;
  ctx.beginPath();
  ctx.moveTo(PAD + 28, cursorY + 90);
  ctx.lineTo(W - PAD - 28, cursorY + 90);
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 14px "Segoe UI", sans-serif';
  ctx.fillText("ESTIMATED ORDER TOTAL", sumLabelX, cursorY + 114);
  ctx.fillStyle = palette.textMuted;
  ctx.font = '400 12.5px "Segoe UI", sans-serif';
  ctx.fillText("Confirmed personally via WhatsApp concierge · Zero online card charge", sumLabelX, cursorY + 136);

  ctx.textAlign = "right";
  ctx.fillStyle = goldGradient;
  ctx.font = '600 40px Georgia, "Times New Roman", serif';
  ctx.fillText(formatLkr(order.subtotalLkr), sumValX, cursorY + 106);

  const footerY = H - 188;
  drawGoldWaxSeal(ctx, W - PAD - 82, footerY + 60, 62, false);

  ctx.textAlign = "left";
  ctx.fillStyle = palette.textPrimary;
  ctx.font = 'italic 26px Georgia, "Times New Roman", serif';
  ctx.fillText("“More than a perfume… A piece of Sri Lanka.”", PAD + 8, footerY + 16);

  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 13px "Segoe UI", sans-serif';
  ctx.fillText(
    `WHATSAPP CONCIERGE   ·   ${siteConfig.contact.location.toUpperCase()}`,
    PAD + 8,
    footerY + 62
  );

  ctx.fillStyle = palette.textMuted;
  ctx.font = '400 13px "Segoe UI", sans-serif';
  ctx.fillText(
    "Present this CEYLORA invoice card on WhatsApp to finalize delivery & gift ribbon preferences.",
    PAD + 8,
    footerY + 88
  );
  ctx.fillText(
    `MAISON CEYLORA  ·  ${siteConfig.siteUrl.replace(/^https?:\/\//, "")}`,
    PAD + 8,
    footerY + 112
  );

  ctx.restore();
  return canvas;
}

export async function renderInvoiceCardToBlob(
  order: InvoiceOrderSnapshot,
  theme: InvoiceThemeId = "official-template"
): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // ignore font loading timeout
    }
  }

  const canvas =
    theme === "noir-gold"
      ? await renderNoirGoldCanvas(order)
      : await renderOfficialTemplateCanvas(order);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to encode invoice PNG blob"));
    }, "image/png");
  });
}
