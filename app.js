const industries = {
  clinic: {
    packageName: "Premium Consultation Engine",
    headline: "Book more high-value consultations in 30 days.",
    customerNoun: "consultations",
    journey: "treatment journey",
    deliverables: [
      "Conversion page for signature treatments",
      "Google-ready offer angle and follow-up script",
      "Lead routing flow for reception teams",
      "Weekly optimization note with next actions",
    ],
  },
  home: {
    packageName: "Booked Jobs Growth Kit",
    headline: "Turn urgent local searches into profitable booked jobs.",
    customerNoun: "booked jobs",
    journey: "home service enquiry",
    deliverables: [
      "Fast quote page for high-margin jobs",
      "Local search ad hook and call script",
      "Missed-call recovery and SMS follow-up",
      "Weekly job-value report for the owner",
    ],
  },
  fitness: {
    packageName: "Trial Membership Sprint",
    headline: "Fill the calendar with qualified trial members.",
    customerNoun: "trial members",
    journey: "fitness goal",
    deliverables: [
      "Challenge page for local prospects",
      "Lead magnet and new-member nurture flow",
      "Trainer handoff checklist",
      "Weekly conversion review and retention prompts",
    ],
  },
  beauty: {
    packageName: "Premium Booking System",
    headline: "Make your best treatment the easiest appointment to book.",
    customerNoun: "bookings",
    journey: "beauty booking",
    deliverables: [
      "Treatment offer page with deposit CTA",
      "Instagram DM reply and reminder script",
      "No-show reduction sequence",
      "Weekly booking mix and upsell report",
    ],
  },
};

const state = {
  industry: "clinic",
};

const currency = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const els = {
  clientName: document.querySelector("#clientName"),
  marketName: document.querySelector("#marketName"),
  leads: document.querySelector("#leads"),
  closeRate: document.querySelector("#closeRate"),
  jobValue: document.querySelector("#jobValue"),
  setupFee: document.querySelector("#setupFee"),
  retainer: document.querySelector("#retainer"),
  doneForYou: document.querySelector("#doneForYou"),
  guarantee: document.querySelector("#guarantee"),
  toast: document.querySelector("#toast"),
};

const textTargets = {
  packagePriceLabel: document.querySelector("#packagePriceLabel"),
  retainerLabel: document.querySelector("#retainerLabel"),
  roiLabel: document.querySelector("#roiLabel"),
  leadsValue: document.querySelector("#leadsValue"),
  closeRateValue: document.querySelector("#closeRateValue"),
  jobValueLabel: document.querySelector("#jobValueLabel"),
  setupFeeLabel: document.querySelector("#setupFeeLabel"),
  retainerRangeLabel: document.querySelector("#retainerRangeLabel"),
  previewMarket: document.querySelector("#previewMarket"),
  previewHeadline: document.querySelector("#previewHeadline"),
  previewClient: document.querySelector("#previewClient"),
  newCustomersLabel: document.querySelector("#newCustomersLabel"),
  monthlyRevenueLabel: document.querySelector("#monthlyRevenueLabel"),
  paybackLabel: document.querySelector("#paybackLabel"),
  packageName: document.querySelector("#packageName"),
  packageCopy: document.querySelector("#packageCopy"),
  deliverablesList: document.querySelector("#deliverablesList"),
  investmentLabel: document.querySelector("#investmentLabel"),
  upsideLabel: document.querySelector("#upsideLabel"),
  confidenceLine: document.querySelector("#confidenceLine"),
  annualUpsideLabel: document.querySelector("#annualUpsideLabel"),
  firstYearCostLabel: document.querySelector("#firstYearCostLabel"),
  valueGapLabel: document.querySelector("#valueGapLabel"),
  messageAsset: document.querySelector("#messageAsset"),
  hookAsset: document.querySelector("#hookAsset"),
  guaranteeAsset: document.querySelector("#guaranteeAsset"),
  readinessPill: document.querySelector("#readinessPill"),
};

function numberValue(id) {
  return Number(els[id].value);
}

function formatGBP(value) {
  return currency.format(Math.round(value)).replace("£", "GBP ");
}

function getMetrics() {
  const leads = numberValue("leads");
  const closeRate = numberValue("closeRate");
  const jobValue = numberValue("jobValue");
  const setupFee = numberValue("setupFee");
  const retainer = numberValue("retainer");
  const customers = Math.max(1, Math.round(leads * (closeRate / 100)));
  const monthlyRevenue = customers * jobValue;
  const firstYearCost = setupFee + retainer * 12;
  const annualUpside = monthlyRevenue * 12;
  const valueGap = Math.max(0, annualUpside - firstYearCost);
  const roi = firstYearCost > 0 ? annualUpside / firstYearCost : 0;
  const paybackDays = monthlyRevenue > 0 ? Math.max(1, Math.ceil((setupFee / monthlyRevenue) * 30)) : 30;

  return {
    leads,
    closeRate,
    jobValue,
    setupFee,
    retainer,
    customers,
    monthlyRevenue,
    firstYearCost,
    annualUpside,
    valueGap,
    roi,
    paybackDays,
  };
}

function getProposalText() {
  const metrics = getMetrics();
  const industry = industries[state.industry];
  const client = els.clientName.value.trim() || "your business";
  const market = els.marketName.value.trim() || "your local market";

  return `${industry.packageName} for ${client}

Goal: ${industry.headline}
Market: ${market}

Projected result:
- ${metrics.customers} new ${industry.customerNoun} per month
- ${formatGBP(metrics.monthlyRevenue)} monthly revenue upside
- ${formatGBP(metrics.annualUpside)} annual upside
- ${metrics.roi.toFixed(1)}x projected ROI

Investment:
- ${formatGBP(metrics.setupFee)} setup
- ${formatGBP(metrics.retainer)} per month

Includes:
${industry.deliverables.map((item) => `- ${item}`).join("\n")}`;
}

function updateDeliverables(items) {
  textTargets.deliverablesList.innerHTML = "";
  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    textTargets.deliverablesList.append(li);
  });
}

function updateUI() {
  const metrics = getMetrics();
  const industry = industries[state.industry];
  const client = els.clientName.value.trim() || "your business";
  const market = els.marketName.value.trim() || "your local market";
  const launchType = els.doneForYou.checked ? "done-for-you" : "guided";
  const guaranteeText = els.guarantee.checked
    ? "Launch with a 30-day lead sprint and keep optimizing until the first qualified enquiries arrive."
    : "Launch with weekly optimization so the owner can see what changed and why.";
  const readiness = metrics.roi >= 5 && metrics.paybackDays <= 14 ? "Ready to sell" : "Needs pricing check";

  textTargets.packagePriceLabel.textContent = formatGBP(metrics.setupFee);
  textTargets.retainerLabel.textContent = formatGBP(metrics.retainer);
  textTargets.roiLabel.textContent = `${metrics.roi.toFixed(1)}x`;
  textTargets.leadsValue.textContent = metrics.leads;
  textTargets.closeRateValue.textContent = `${metrics.closeRate}%`;
  textTargets.jobValueLabel.textContent = formatGBP(metrics.jobValue);
  textTargets.setupFeeLabel.textContent = formatGBP(metrics.setupFee);
  textTargets.retainerRangeLabel.textContent = formatGBP(metrics.retainer);
  textTargets.previewMarket.textContent = `${market} growth system`;
  textTargets.previewHeadline.textContent = industry.headline;
  textTargets.previewClient.textContent = `Built for ${client}`;
  textTargets.newCustomersLabel.textContent = metrics.customers;
  textTargets.monthlyRevenueLabel.textContent = formatGBP(metrics.monthlyRevenue);
  textTargets.paybackLabel.textContent = `${metrics.paybackDays} days`;
  textTargets.packageName.textContent = industry.packageName;
  textTargets.packageCopy.textContent = `A ${launchType} offer page, ad angle, follow-up flow, and lead routing system designed to turn local ${industry.journey} intent into ${industry.customerNoun}.`;
  textTargets.investmentLabel.textContent = `${formatGBP(metrics.setupFee)} setup + ${formatGBP(metrics.retainer)}/mo`;
  textTargets.upsideLabel.textContent = formatGBP(metrics.monthlyRevenue);
  textTargets.confidenceLine.textContent = `Based on ${metrics.leads} leads at ${metrics.closeRate}% close rate.`;
  textTargets.annualUpsideLabel.textContent = formatGBP(metrics.annualUpside);
  textTargets.firstYearCostLabel.textContent = formatGBP(metrics.firstYearCost);
  textTargets.valueGapLabel.textContent = formatGBP(metrics.valueGap);
  textTargets.messageAsset.textContent = `I built you a clear path to ${metrics.customers} new high-value ${industry.customerNoun} a month without changing your core offer.`;
  textTargets.hookAsset.textContent = `${market} buyers are already searching. Make your best ${industry.journey} the obvious next step.`;
  textTargets.guaranteeAsset.textContent = guaranteeText;
  textTargets.readinessPill.textContent = readiness;
  textTargets.readinessPill.style.borderColor =
    readiness === "Ready to sell" ? "rgba(43, 224, 163, 0.36)" : "rgba(240, 123, 97, 0.45)";
  textTargets.readinessPill.style.color = readiness === "Ready to sell" ? "var(--primary)" : "var(--coral)";

  updateDeliverables(industry.deliverables);
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("is-visible");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => els.toast.classList.remove("is-visible"), 1800);
}

async function copyText(type) {
  const copyMap = {
    proposal: getProposalText(),
    message: textTargets.messageAsset.textContent,
    hook: textTargets.hookAsset.textContent,
    guarantee: textTargets.guaranteeAsset.textContent,
  };

  try {
    await navigator.clipboard.writeText(copyMap[type]);
    showToast("Copied to clipboard");
  } catch {
    showToast("Copy blocked by browser");
  }
}

function resetUI() {
  state.industry = "clinic";
  els.clientName.value = "Rochdale Dental Studio";
  els.marketName.value = "Greater Manchester";
  els.leads.value = 38;
  els.closeRate.value = 24;
  els.jobValue.value = 850;
  els.setupFee.value = 1500;
  els.retainer.value = 349;
  els.doneForYou.checked = true;
  els.guarantee.checked = true;

  document.querySelectorAll(".segment").forEach((button) => {
    const active = button.dataset.industry === "clinic";
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  updateUI();
  showToast("Studio reset");
}

document.querySelectorAll(".segment").forEach((button) => {
  button.addEventListener("click", () => {
    state.industry = button.dataset.industry;
    document.querySelectorAll(".segment").forEach((item) => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    updateUI();
  });
});

document.querySelectorAll("input").forEach((input) => {
  input.addEventListener("input", updateUI);
  input.addEventListener("change", updateUI);
});

document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", () => copyText(button.dataset.copy));
});

document.querySelector("#sendButton").addEventListener("click", () => copyText("proposal"));
document.querySelector("#resetButton").addEventListener("click", resetUI);

updateUI();
