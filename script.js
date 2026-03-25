const PAINT_RATE = 19;
const WATER_RATE = 21;

function formatIndianCurrency(amount) {
  if (isNaN(amount)) return "₹0";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function initQuoteTool() {
  const needPaint = document.getElementById("needPaint");
  const needWater = document.getElementById("needWater");
  const paintGroup = document.getElementById("paintAreaGroup");
  const waterGroup = document.getElementById("waterAreaGroup");
  const quotePaintArea = document.getElementById("quotePaintArea");
  const quoteWaterArea = document.getElementById("quoteWaterArea");
  const quoteName = document.getElementById("quoteName");
  const generateBtn = document.getElementById("generateQuoteBtn");
  const copyBtn = document.getElementById("copyQuoteBtn");
  const quoteOutput = document.getElementById("quoteOutput");

  if (!needPaint || !needWater || !paintGroup || !waterGroup || !generateBtn || !quoteOutput) {
    return;
  }

  function syncVisibility() {
    paintGroup.classList.toggle("quote-area-hidden", !needPaint.checked);
    waterGroup.classList.toggle("quote-area-hidden", !needWater.checked);
  }

  needPaint.addEventListener("change", syncVisibility);
  needWater.addEventListener("change", syncVisibility);
  syncVisibility();

  generateBtn.addEventListener("click", () => {
    const wantPaint = needPaint.checked;
    const wantWater = needWater.checked;

    if (!wantPaint && !wantWater) {
      quoteOutput.innerHTML =
        '<p class="quote-error">Please select at least one: Painting or Waterproofing.</p>';
      if (copyBtn) copyBtn.disabled = true;
      return;
    }

    const paintSq = wantPaint ? Number(quotePaintArea?.value) : 0;
    const waterSq = wantWater ? Number(quoteWaterArea?.value) : 0;

    if (wantPaint && (!paintSq || paintSq <= 0)) {
      quoteOutput.innerHTML =
        '<p class="quote-error">Please enter a valid painting area in square feet.</p>';
      if (copyBtn) copyBtn.disabled = true;
      return;
    }

    if (wantWater && (!waterSq || waterSq <= 0)) {
      quoteOutput.innerHTML =
        '<p class="quote-error">Please enter a valid waterproofing area in square feet.</p>';
      if (copyBtn) copyBtn.disabled = true;
      return;
    }

    let paintTotal = 0;
    let waterTotal = 0;
    const lines = [];

    if (wantPaint) {
      paintTotal = paintSq * PAINT_RATE;
      lines.push(
        `<div class="quote-line"><span>Painting — ${paintSq.toLocaleString("en-IN")} sq. ft. × ₹${PAINT_RATE}</span><strong>${formatIndianCurrency(paintTotal)}</strong></div>`
      );
    }

    if (wantWater) {
      waterTotal = waterSq * WATER_RATE;
      lines.push(
        `<div class="quote-line"><span>Waterproofing — ${waterSq.toLocaleString("en-IN")} sq. ft. × ₹${WATER_RATE}</span><strong>${formatIndianCurrency(waterTotal)}</strong></div>`
      );
    }

    const grandTotal = paintTotal + waterTotal;
    const name = (quoteName?.value || "").trim();
    const nameLine = name
      ? `<p class="quote-meta"><strong>Customer:</strong> ${escapeHtml(name)}</p>`
      : "";

    const dateStr = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });

    quoteOutput.innerHTML = `
      <div class="quote-document">
        <p class="quote-brand">RAMJNP COLORING AND WATER PROFING</p>
        <p class="quote-sub">Surat · Estimated quote (not final)</p>
        <p class="quote-meta"><strong>Date:</strong> ${escapeHtml(dateStr)}</p>
        ${nameLine}
        <div class="quote-divider"></div>
        ${lines.join("")}
        <div class="quote-divider"></div>
        <div class="quote-total-line">
          <span>Estimated total</span>
          <strong>${formatIndianCurrency(grandTotal)}</strong>
        </div>
        <p class="quote-note">
          This is an indicative estimate only. Final amount depends on site visit, surface condition,
          and materials selected. Call <a href="tel:8707275790">+91 87072 75790</a> or email
          <a href="mailto:ramjnp21@gmail.com">ramjnp21@gmail.com</a> to book a meeting.
        </p>
      </div>
    `;

    if (copyBtn) copyBtn.disabled = false;
  });

  copyBtn?.addEventListener("click", async () => {
    const text = quoteOutput.innerText || quoteOutput.textContent || "";
    if (!text.trim()) return;
    try {
      await navigator.clipboard.writeText(text);
      const prev = copyBtn.textContent;
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = prev;
      }, 2000);
    } catch {
      copyBtn.textContent = "Copy failed";
      setTimeout(() => {
        copyBtn.textContent = "Copy quote";
      }, 2000);
    }
  });
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

function initYear() {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function scrollNavLinksSmoothly() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const href = link.getAttribute("href");
      if (!href || href === "#" || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initQuoteTool();
  initYear();
  scrollNavLinksSmoothly();
});
