import { siteConfig } from "@/config/site";
import { formatLkr } from "@/data/store";
import type { CartItem, OrderCustomerDetails } from "@/context/StoreContext";

export type InvoiceThemeId = "noir-gold" | "ceylon-ivory";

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
  maxLines = 3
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
      if (lines.length >= maxLines - 1) break;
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
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Center petal
  ctx.beginPath();
  ctx.moveTo(24, 3);
  ctx.bezierCurveTo(21.6, 8.2, 21.2, 14.5, 24, 21.5);
  ctx.bezierCurveTo(26.8, 14.5, 26.4, 8.2, 24, 3);
  ctx.stroke();

  // Inner left petal
  ctx.beginPath();
  ctx.moveTo(24, 21.5);
  ctx.bezierCurveTo(18.5, 17.8, 15.2, 12.6, 15.6, 7.5);
  ctx.bezierCurveTo(19.6, 9.8, 22.3, 14.6, 24, 21.5);
  ctx.stroke();

  // Inner right petal
  ctx.beginPath();
  ctx.moveTo(24, 21.5);
  ctx.bezierCurveTo(29.5, 17.8, 32.8, 12.6, 32.4, 7.5);
  ctx.bezierCurveTo(28.4, 9.8, 25.7, 14.6, 24, 21.5);
  ctx.stroke();

  // Outer left petal
  ctx.beginPath();
  ctx.moveTo(23.5, 21.5);
  ctx.bezierCurveTo(15.5, 21, 9.5, 17.8, 6.5, 13.5);
  ctx.bezierCurveTo(11.8, 13.6, 17.6, 16.4, 23.5, 21.5);
  ctx.stroke();

  // Outer right petal
  ctx.beginPath();
  ctx.moveTo(24.5, 21.5);
  ctx.bezierCurveTo(32.5, 21, 38.5, 17.8, 41.5, 13.5);
  ctx.bezierCurveTo(36.2, 13.6, 30.4, 16.4, 24.5, 21.5);
  ctx.stroke();

  // Base arc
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

  // Soft outer glow
  const aura = ctx.createRadialGradient(0, 0, radius * 0.4, 0, 0, radius * 1.45);
  aura.addColorStop(0, "rgba(226, 184, 102, 0.32)");
  aura.addColorStop(1, "rgba(226, 184, 102, 0)");
  ctx.fillStyle = aura;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 1.45, 0, Math.PI * 2);
  ctx.fill();

  // Scalloped metallic wax outer rim
  const lobes = 24;
  ctx.beginPath();
  for (let i = 0; i <= lobes * 8; i++) {
    const angle = (i / (lobes * 8)) * Math.PI * 2;
    const wave = Math.sin(angle * lobes) * 2.6;
    const r = radius + wave;
    const px = Math.cos(angle) * r;
    const py = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  const sealGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
  sealGrad.addColorStop(0, "#F6E2B0");
  sealGrad.addColorStop(0.42, "#D2A354");
  sealGrad.addColorStop(0.75, "#A97831");
  sealGrad.addColorStop(1, "#E5C17B");
  ctx.fillStyle = sealGrad;
  ctx.fill();

  ctx.strokeStyle = isLight ? "rgba(122, 82, 24, 0.5)" : "rgba(255, 244, 214, 0.55)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Recessed inner stamp disc
  const innerGrad = ctx.createRadialGradient(-10, -10, 4, 0, 0, radius * 0.8);
  innerGrad.addColorStop(0, "#BA883B");
  innerGrad.addColorStop(0.7, "#8F6122");
  innerGrad.addColorStop(1, "#704916");
  ctx.fillStyle = innerGrad;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.78, 0, Math.PI * 2);
  ctx.fill();

  // Inner embossed gold ring
  ctx.strokeStyle = "rgba(250, 232, 186, 0.75)";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.7, 0, Math.PI * 2);
  ctx.stroke();

  // Mini Lotus Crest in center
  drawLotusCrest(ctx, 0, -24, 1.15, "#F9E7BC");

  // Embossed Seal Text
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

async function renderInvoiceCardCanvas(
  order: InvoiceOrderSnapshot,
  theme: InvoiceThemeId = "noir-gold"
): Promise<HTMLCanvasElement> {
  const isLight = theme === "ceylon-ivory";
  const W = 1240;
  const PAD = 64;
  const INNER_W = W - PAD * 2;

  // Calculate dynamic row heights so any number of items fits with generous breathing room
  const rowHeights = order.items.map((item) => {
    let h = 88;
    if (item.giftWrap) h += 26;
    if (item.kind === "gift-card" && item.giftCardMeta) h += 44;
    return h;
  });
  const totalItemsHeight = rowHeights.reduce((a, b) => a + b, 0);
  const noteExtra = order.customer.note.trim() ? 66 : 0;

  // Dynamic card height
  const H = Math.max(1420, 1020 + totalItemsHeight + noteExtra);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Canvas 2D context unavailable");
  }

  // Wait for custom web fonts if loaded
  if (typeof document !== "undefined" && document.fonts) {
    try {
      await document.fonts.ready;
    } catch {
      // continue with fallback serif/sans
    }
  }

  // Palette Tokens
  const palette = isLight
    ? {
        bgTop: "#FAF5EC",
        bgMid: "#F3E9D8",
        bgBot: "#EAE0CE",
        panelBg: "rgba(255, 252, 246, 0.78)",
        panelBorder: "rgba(184, 145, 78, 0.34)",
        tableHeaderBg: "rgba(184, 145, 78, 0.14)",
        textPrimary: "#21160E",
        textSecondary: "#5A4230",
        textMuted: "#7E644E",
        goldAccent: "#9C6A28",
        goldBright: "#B68036",
        divider: "rgba(155, 114, 58, 0.24)",
        pillBg: "rgba(156, 106, 40, 0.12)",
        pillBorder: "rgba(156, 106, 40, 0.42)",
      }
    : {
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
  goldGradient.addColorStop(0, isLight ? "#B88438" : "#F8E5B8");
  goldGradient.addColorStop(0.35, isLight ? "#8F5D1E" : "#D8AC5E");
  goldGradient.addColorStop(0.7, isLight ? "#C18D3F" : "#F2D594");
  goldGradient.addColorStop(1, isLight ? "#86551B" : "#B8883C");

  // 1. Luxury Card Base Clip & Background
  ctx.save();
  drawRoundedRect(ctx, 0, 0, W, H, 40);
  ctx.clip();

  const bgGrad = ctx.createLinearGradient(0, 0, W, H);
  bgGrad.addColorStop(0, palette.bgTop);
  bgGrad.addColorStop(0.5, palette.bgMid);
  bgGrad.addColorStop(1, palette.bgBot);
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Warm Golden Ambient Caustic Glows
  const topGlow = ctx.createRadialGradient(W * 0.5, 160, 20, W * 0.5, 160, 560);
  topGlow.addColorStop(
    0,
    isLight ? "rgba(218, 174, 96, 0.24)" : "rgba(226, 176, 90, 0.24)"
  );
  topGlow.addColorStop(1, "rgba(226, 176, 90, 0)");
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, H);

  const bottomGlow = ctx.createRadialGradient(
    W * 0.84,
    H - 200,
    20,
    W * 0.84,
    H - 200,
    460
  );
  bottomGlow.addColorStop(
    0,
    isLight ? "rgba(155, 79, 46, 0.12)" : "rgba(168, 92, 46, 0.22)"
  );
  bottomGlow.addColorStop(1, "rgba(168, 92, 46, 0)");
  ctx.fillStyle = bottomGlow;
  ctx.fillRect(0, 0, W, H);

  // Subtle Giant Background Lotus Watermark
  ctx.save();
  ctx.globalAlpha = isLight ? 0.055 : 0.045;
  drawLotusCrest(ctx, W / 2, H * 0.36, 11, palette.goldAccent);
  ctx.restore();

  // Subtle Diagonal Glass Sheen Band
  const sheenGrad = ctx.createLinearGradient(0, 0, W, H * 0.6);
  sheenGrad.addColorStop(0, isLight ? "rgba(255,255,255,0.22)" : "rgba(255,248,232,0.05)");
  sheenGrad.addColorStop(0.5, "rgba(255,255,255,0)");
  sheenGrad.addColorStop(1, isLight ? "rgba(255,255,255,0.12)" : "rgba(255,248,232,0.03)");
  ctx.fillStyle = sheenGrad;
  ctx.fillRect(0, 0, W, H);

  // 2. Double Metallic Gold Foil Frame + Corner Flourishes
  drawRoundedRect(ctx, 20, 20, W - 40, H - 40, 28);
  ctx.strokeStyle = goldGradient;
  ctx.lineWidth = 2.2;
  ctx.stroke();

  drawRoundedRect(ctx, 34, 34, W - 68, H - 68, 20);
  ctx.strokeStyle = palette.divider;
  ctx.lineWidth = 1;
  ctx.stroke();

  const cornerColor = isLight ? "rgba(162, 114, 46, 0.55)" : "rgba(238, 200, 126, 0.58)";
  drawCornerFlourish(ctx, 48, 48, 1, 1, cornerColor);
  drawCornerFlourish(ctx, W - 48, 48, -1, 1, cornerColor);
  drawCornerFlourish(ctx, 48, H - 48, 1, -1, cornerColor);
  drawCornerFlourish(ctx, W - 48, H - 48, -1, -1, cornerColor);

  // 3. Brand Header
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
  cursorY += 36;

  // Ornamental Center Divider
  ctx.strokeStyle = palette.divider;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(PAD + 80, cursorY);
  ctx.lineTo(W / 2 - 22, cursorY);
  ctx.moveTo(W / 2 + 22, cursorY);
  ctx.lineTo(W - PAD - 80, cursorY);
  ctx.stroke();

  ctx.fillStyle = palette.goldAccent;
  ctx.beginPath();
  ctx.moveTo(W / 2, cursorY - 6);
  ctx.lineTo(W / 2 + 7, cursorY);
  ctx.lineTo(W / 2, cursorY + 6);
  ctx.lineTo(W / 2 - 7, cursorY);
  ctx.closePath();
  ctx.fill();
  cursorY += 34;

  // 4. Invoice Reference & Status Liquid Glass Bar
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

  // Right status pill
  const pillW = 248;
  const pillH = 38;
  const pillX = W - PAD - pillW - 28;
  const pillY = cursorY + (metaH - pillH) / 2;
  drawRoundedRect(ctx, pillX, pillY, pillW, pillH, 19);
  ctx.fillStyle = palette.pillBg;
  ctx.fill();
  ctx.strokeStyle = palette.pillBorder;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = palette.goldBright;
  ctx.font = '600 12px "Segoe UI", sans-serif';
  ctx.fillText("✦  DEMO ORDER CONFIRMED", pillX + pillW / 2, pillY + pillH / 2 + 1);
  ctx.textBaseline = "top";

  cursorY += metaH + 24;

  // 5. Client & Delivery Card
  const clientH = 156 + noteExtra;
  drawRoundedRect(ctx, PAD, cursorY, INNER_W, clientH, 20);
  ctx.fillStyle = palette.panelBg;
  ctx.fill();
  ctx.strokeStyle = palette.panelBorder;
  ctx.lineWidth = 1.2;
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

  // Horizontal divider inside client box
  ctx.strokeStyle = palette.divider;
  ctx.lineWidth = 1;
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

  // 6. Itemized Table Container
  const tableHeaderH = 48;
  const tableH = tableHeaderH + totalItemsHeight + 12;
  drawRoundedRect(ctx, PAD, cursorY, INNER_W, tableH, 20);
  ctx.fillStyle = palette.panelBg;
  ctx.fill();
  ctx.strokeStyle = palette.panelBorder;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Table header strip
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
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(PAD + 24, rowY);
      ctx.lineTo(W - PAD - 24, rowY);
      ctx.stroke();
    }

    // Item Title
    ctx.textAlign = "left";
    ctx.fillStyle = palette.textPrimary;
    ctx.font = '500 22px Georgia, "Times New Roman", serif';
    ctx.fillText(item.name, colItemX, rowY + 18);

    // Subtitle & SKU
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

    // Qty
    ctx.textAlign = "center";
    ctx.fillStyle = palette.textPrimary;
    ctx.font = '500 18px "Segoe UI", sans-serif';
    ctx.fillText(`× ${item.quantity}`, colQtyX, rowY + 26);

    // Unit price
    ctx.textAlign = "right";
    ctx.fillStyle = palette.textSecondary;
    ctx.font = '400 16px "Segoe UI", sans-serif';
    ctx.fillText(formatLkr(item.unitPriceLkr), colUnitX, rowY + 27);

    // Line total
    ctx.fillStyle = palette.goldBright;
    ctx.font = '600 19px "Segoe UI", sans-serif';
    ctx.fillText(formatLkr(item.unitPriceLkr * item.quantity), colAmtX, rowY + 25);

    rowY += rh;
  });

  cursorY += tableH + 26;

  // 7. Totals Summary Bar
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

  // Gold divider before Grand Total
  ctx.strokeStyle = palette.pillBorder;
  ctx.lineWidth = 1.2;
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

  // 8. Authentic Gold Wax Seal & Editorial Footer
  const footerY = H - 188;
  drawGoldWaxSeal(ctx, W - PAD - 82, footerY + 60, 62, isLight);

  ctx.textAlign = "left";
  ctx.fillStyle = palette.textPrimary;
  ctx.font = 'italic 26px Georgia, "Times New Roman", serif';
  ctx.fillText("“More than a perfume… A piece of Sri Lanka.”", PAD + 8, footerY + 16);

  ctx.fillStyle = palette.goldAccent;
  ctx.font = '600 13px "Segoe UI", sans-serif';
  ctx.fillText(
    `WHATSAPP CONCIERGE: ${siteConfig.contact.whatsappDisplay}   ·   ${siteConfig.contact.location.toUpperCase()}`,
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
  theme: InvoiceThemeId = "noir-gold"
): Promise<Blob> {
  const canvas = await renderInvoiceCardCanvas(order, theme);
  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to encode invoice PNG blob"));
    }, "image/png");
  });
}
