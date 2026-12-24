// CareBridge Web — shared application state & UI logic.
// Exports App (with App.page) so index.html, site-actions.js, site.js, and
// bridge/bridge-actions.js all use the exact same directory data and validation rules.

const CENTERS = [
  {
    id: "lagos-crescent-clinic",
    name: "Crescent Community Health Clinic",
    city: "Surulere, Lagos",
    category: "clinic",
    categoryLabel: "Primary Clinic",
    costTier: "free",
    costLabel: "Free (No fee)",
    walkInsWelcome: true,
    wheelchairAccessible: true,
    languages: ["English", "Yoruba", "Pidgin"],
    hours: "Mon–Sat 08:00–17:00",
    daysOpen: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    services: ["General Consultation", "Blood Pressure & Malaria Screening", "Basic Wound Care", "Health Screenings"],
    address: "14 Bode Thomas Way, Surulere, Lagos (Demo)",
    notes: "Bring a photo ID if available; walk-ins seen first-come, first-served."
  },
  {
    id: "abuja-unity-maternal",
    name: "Unity Maternal & Child Wellness Hub",
    city: "Wuse II, Abuja",
    category: "maternal_care",
    categoryLabel: "Maternal & Child Care",
    costTier: "free",
    costLabel: "Free (No fee)",
    walkInsWelcome: true,
    wheelchairAccessible: true,
    languages: ["English", "Hausa", "Pidgin"],
    hours: "Mon–Fri 08:00–16:30, Sat 09:00–13:00",
    daysOpen: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    services: ["Antenatal Checkups", "Child Immunization", "Nutrition Counseling", "Postnatal Support"],
    address: "28 Aminu Kano Crescent, Wuse II, Abuja (Demo)",
    notes: "Dedicated quiet nursing room and step-free entrance."
  },
  {
    id: "yaba-essential-pharmacy",
    name: "Yaba Essential Care Pharmacy",
    city: "Yaba, Lagos",
    category: "pharmacy",
    categoryLabel: "Community Pharmacy",
    costTier: "sliding_scale",
    costLabel: "Subsidized (Sliding scale)",
    walkInsWelcome: true,
    wheelchairAccessible: true,
    languages: ["English", "Yoruba", "Igbo"],
    hours: "Mon–Sat 08:30–19:00",
    daysOpen: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    services: ["Subsidized Generic Medications", "Insulin Cold-Chain Pickup", "Pharmacist Counseling"],
    address: "52 Herbert Macaulay Way, Yaba, Lagos (Demo)",
    notes: "Bring your written prescription for subsidized refills."
  },
  {
    id: "kano-barakah-pantry",
    name: "Barakah Community Food & Nutrition Pantry",
    city: "Nassarawa, Kano",
    category: "food_aid",
    categoryLabel: "Food & Nutrition Aid",
    costTier: "free",
    costLabel: "Free (No fee)",
    walkInsWelcome: true,
    wheelchairAccessible: false,
    languages: ["Hausa", "English"],
    hours: "Tue, Thu, Sat 09:00–15:00",
    daysOpen: ["Tue", "Thu", "Sat"],
    services: ["Halal Staple Food Packs", "Infant & Maternal Nutrition Kits", "Clean Water Filters"],
    address: "9 Lamido Road, Nassarawa, Kano (Demo)",
    notes: "100% halal-certified pantry packs; curb-side handoff available on request."
  },
  {
    id: "ikeja-bridge-clinic",
    name: "Ikeja Bridge Family Medical Post",
    city: "Ikeja, Lagos",
    category: "clinic",
    categoryLabel: "Primary Clinic",
    costTier: "sliding_scale",
    costLabel: "Subsidized (Sliding scale)",
    walkInsWelcome: false,
    wheelchairAccessible: true,
    languages: ["English", "Yoruba", "Pidgin"],
    hours: "Mon–Fri 08:30–17:30",
    daysOpen: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    services: ["General Consultation", "Diabetes & Asthma Follow-Up", "Lab Diagnostics"],
    address: "19 Obafemi Awolowo Way, Ikeja, Lagos (Demo)",
    notes: "Appointment recommended for lab diagnostics; fee waivers available for seniors."
  },
  {
    id: "enugu-greenhill-aid",
    name: "GreenHill Community Aid & Pantry",
    city: "Independence Layout, Enugu",
    category: "food_aid",
    categoryLabel: "Food & Nutrition Aid",
    costTier: "free",
    costLabel: "Free (No fee)",
    walkInsWelcome: true,
    wheelchairAccessible: true,
    languages: ["English", "Igbo", "Pidgin"],
    hours: "Mon, Wed, Fri 09:00–16:00",
    daysOpen: ["Mon", "Wed", "Fri"],
    services: ["Family Food Parcels", "Hygiene & First-Aid Kits", "Social Benefit Navigation"],
    address: "7 Okpara Avenue, Enugu (Demo)",
    notes: "Wheelchair ramp at main gate; bring reusable bags if possible."
  },
  {
    id: "ph-harbor-mobile",
    name: "Harbor Mobile Health Outreach Van",
    city: "Port Harcourt, Rivers",
    category: "mobile_unit",
    categoryLabel: "Mobile Outreach Unit",
    costTier: "free",
    costLabel: "Free (No fee)",
    walkInsWelcome: true,
    wheelchairAccessible: false,
    languages: ["English", "Pidgin", "Igbo"],
    hours: "Wed & Sat 09:00–15:30",
    daysOpen: ["Wed", "Sat"],
    services: ["Vision & Dental Screening", "Routine Immunizations", "Blood Sugar Checks"],
    address: "Rotating Civic Square & Market Stops, Port Harcourt (Demo)",
    notes: "Outdoor tent setup; shaded seating provided for elders."
  },
  {
    id: "ibadan-salam-pharmacy",
    name: "Salam Neighborhood Access Pharmacy",
    city: "Bodija, Ibadan",
    category: "pharmacy",
    categoryLabel: "Community Pharmacy",
    costTier: "sliding_scale",
    costLabel: "Subsidized (Sliding scale)",
    walkInsWelcome: true,
    wheelchairAccessible: true,
    languages: ["Yoruba", "English"],
    hours: "Mon–Sat 08:00–18:00",
    daysOpen: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    services: ["Essential Medicines", "Blood Pressure Checks", "Medication Adherence Guides"],
    address: "31 Awolowo Avenue, Bodija, Ibadan (Demo)",
    notes: "Free blood pressure checks daily; sliding scale applies to listed essential drugs."
  }
];

const DEFAULT_CHECKLIST = [
  { id: "photo-id", label: "Photo ID or community card (if available)", done: false },
  { id: "prescriptions", label: "Current medications or prescription notes", done: false },
  { id: "questions", label: "Written list of questions or accessibility needs", done: false },
  { id: "reusable-bag", label: "Reusable bag or small cooler (for food aid / cold-chain meds)", done: false }
];

const VISIT_TYPES = {
  general_consultation: "General Consultation",
  maternal_checkup: "Maternal / Child Checkup",
  medication_pickup: "Medication / Prescription Pickup",
  nutrition_support: "Food & Nutrition Package",
  screening_immunization: "Health Screening / Immunization"
};

const TIME_SLOTS = [
  "09:00-11:00",
  "11:30-13:30",
  "14:00-16:00",
  "16:30-18:00"
];

class CareBridgePage {
  constructor() {
    this.planIds = [];
    this.checklist = DEFAULT_CHECKLIST.map((item) => ({ ...item }));
    this.version = 0;
    this.appointments = [];
    this.nextRef = 1001;
    this.filters = { search: "", category: "all", cost: "all", access: "all" };
  }

  catalogIds() {
    return CENTERS.map((c) => c.id);
  }

  checklistIds() {
    return this.checklist.map((c) => c.id);
  }

  findCenter(id) {
    return CENTERS.find((c) => c.id === id) || null;
  }

  getState() {
    const planCenters = this.planIds
      .map((id) => this.findCenter(id))
      .filter(Boolean)
      .map((c) => ({ id: c.id, name: c.name, city: c.city, costLabel: c.costLabel, hours: c.hours }));

    return {
      today: App.today(),
      directory: App.directoryState(),
      carePlan: {
        version: this.version,
        centers: planCenters,
        checklist: this.checklist.map((item) => ({ ...item }))
      },
      latestAppointment: this.appointments.length > 0
        ? { ...this.appointments[this.appointments.length - 1] }
        : null,
      pageFacts: typeof document !== "undefined" ? App.factsIn(document) : {}
    };
  }

  addToCarePlan(centerId) {
    const center = this.findCenter(centerId);
    if (!center) {
      return { ok: false, field: "centerId", reason: `Unknown center id "${centerId}". Choose an id from the directory.` };
    }
    if (!this.planIds.includes(centerId)) {
      this.planIds.push(centerId);
      this.version += 1;
      this.renderWorkspace();
    }
    return {
      ok: true,
      added: { id: center.id, name: center.name },
      carePlan: this.getState().carePlan
    };
  }

  updateCarePlan({ removeCenterIds = [], checklistUpdates = [] } = {}) {
    if (!Array.isArray(removeCenterIds) || !Array.isArray(checklistUpdates)) {
      return { ok: false, reason: "removeCenterIds and checklistUpdates must be arrays." };
    }
    for (const id of removeCenterIds) {
      if (!this.findCenter(id)) {
        return { ok: false, field: "removeCenterIds", reason: `Unknown center id "${id}".` };
      }
    }
    for (const upd of checklistUpdates) {
      if (!upd || typeof upd.id !== "string" || typeof upd.done !== "boolean") {
        return { ok: false, field: "checklistUpdates", reason: "Each checklist update needs string id and boolean done." };
      }
      if (!this.checklist.some((item) => item.id === upd.id)) {
        return { ok: false, field: "checklistUpdates", reason: `Unknown checklist item "${upd.id}".` };
      }
    }

    let changed = false;
    if (removeCenterIds.length > 0) {
      const removeSet = new Set(removeCenterIds);
      const next = this.planIds.filter((id) => !removeSet.has(id));
      if (next.length !== this.planIds.length) {
        this.planIds = next;
        changed = true;
      }
    }
    for (const upd of checklistUpdates) {
      const item = this.checklist.find((entry) => entry.id === upd.id);
      if (item && item.done !== upd.done) {
        item.done = upd.done;
        changed = true;
      }
    }
    if (changed) {
      this.version += 1;
      this.renderWorkspace();
    }
    return {
      ok: true,
      changed,
      carePlan: this.getState().carePlan
    };
  }

  checkAppointmentRequest(args) {
    if (!args || typeof args !== "object") {
      return { ok: false, reason: "Appointment details are required." };
    }
    const center = this.findCenter(args.centerId);
    if (!center) {
      return { ok: false, field: "centerId", reason: `Unknown center id "${args.centerId}".` };
    }
    const visitorName = typeof args.visitorName === "string" ? args.visitorName.trim() : "";
    if (!visitorName || visitorName.length > 80) {
      return { ok: false, field: "visitorName", reason: "Please provide a visitor name (1 to 80 characters)." };
    }
    if (!Object.hasOwn(VISIT_TYPES, args.visitType)) {
      return { ok: false, field: "visitType", reason: "Please choose a valid visit type." };
    }
    const preferredDate = typeof args.preferredDate === "string" ? args.preferredDate.trim() : "";
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
      return { ok: false, field: "preferredDate", reason: "Preferred date must be in YYYY-MM-DD format." };
    }
    const todayDate = App.today().date;
    if (preferredDate < todayDate) {
      return { ok: false, field: "preferredDate", reason: `Preferred date (${preferredDate}) cannot be in the past (today is ${todayDate}).` };
    }
    if (!TIME_SLOTS.includes(args.preferredSlot)) {
      return { ok: false, field: "preferredSlot", reason: `Choose one of the available slots: ${TIME_SLOTS.join(", ")}.` };
    }
    if (typeof args.expectedVersion === "number" && args.expectedVersion !== this.version) {
      return {
        ok: false,
        field: "expectedVersion",
        reason: `Your Care Plan changed (current version is ${this.version}, got ${args.expectedVersion}). Read the latest directory state and try again.`
      };
    }
    const notes = typeof args.notes === "string" ? args.notes.trim().slice(0, 200) : "";
    return {
      ok: true,
      center,
      visitorName,
      visitType: args.visitType,
      visitTypeLabel: VISIT_TYPES[args.visitType],
      preferredDate,
      preferredSlot: args.preferredSlot,
      notes
    };
  }

  requestAppointment(args) {
    const check = this.checkAppointmentRequest(args);
    if (!check.ok) {
      return { ok: false, field: check.field, reason: check.reason };
    }
    const ref = `CB-${this.nextRef++}`;
    const record = {
      ok: true,
      referenceCode: ref,
      centerId: check.center.id,
      centerName: check.center.name,
      city: check.center.city,
      costLabel: check.center.costLabel,
      visitorName: check.visitorName,
      visitType: check.visitType,
      visitTypeLabel: check.visitTypeLabel,
      preferredDate: check.preferredDate,
      preferredSlot: check.preferredSlot,
      notes: check.notes || "None",
      simulated: true,
      status: "Demo request recorded in this browser tab only"
    };
    this.appointments.push(record);
    this.version += 1;
    this.renderWorkspace();
    this.renderAppointmentFeedback(record);
    return record;
  }

  // ---- DOM Rendering ----
  initDOM() {
    if (typeof document === "undefined") return;
    const grid = document.getElementById("directory-grid");
    if (!grid) return;

    // Populate center dropdown
    const select = document.getElementById("appt-center");
    if (select && select.options.length === 0) {
      for (const c of CENTERS) {
        const opt = document.createElement("option");
        opt.value = c.id;
        opt.textContent = `${c.name} (${c.city})`;
        select.appendChild(opt);
      }
    }

    // Set default date to tomorrow
    const dateInput = document.getElementById("appt-date");
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date(Date.now() + 86400000);
      dateInput.value = tomorrow.toISOString().slice(0, 10);
      dateInput.min = App.today().date;
    }

    // Filter listeners
    const searchEl = document.getElementById("filter-search");
    const catEl = document.getElementById("filter-category");
    const costEl = document.getElementById("filter-cost");
    const accessEl = document.getElementById("filter-access");

    const syncFilters = () => {
      this.filters.search = (searchEl?.value || "").trim().toLowerCase();
      this.filters.category = catEl?.value || "all";
      this.filters.cost = costEl?.value || "all";
      this.filters.access = accessEl?.value || "all";
      this.renderDirectory();
    };

    searchEl?.addEventListener("input", syncFilters);
    catEl?.addEventListener("change", syncFilters);
    costEl?.addEventListener("change", syncFilters);
    accessEl?.addEventListener("change", syncFilters);

    // Appointment form submit
    const form = document.getElementById("appointment-form");
    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = this.requestAppointment({
        centerId: document.getElementById("appt-center").value,
        visitorName: document.getElementById("appt-name").value,
        visitType: document.getElementById("appt-type").value,
        preferredDate: document.getElementById("appt-date").value,
        preferredSlot: document.getElementById("appt-slot").value,
        notes: document.getElementById("appt-notes").value,
        expectedVersion: this.version
      });
      if (!result.ok) {
        this.renderAppointmentError(result.reason);
      }
    });

    this.renderDirectory();
    this.renderWorkspace();
  }

  renderDirectory() {
    if (typeof document === "undefined") return;
    const grid = document.getElementById("directory-grid");
    const countBadge = document.getElementById("directory-count");
    if (!grid) return;

    const filtered = CENTERS.filter((c) => {
      if (this.filters.category !== "all" && c.category !== this.filters.category) return false;
      if (this.filters.cost !== "all" && c.costTier !== this.filters.cost) return false;
      if (this.filters.access === "wheelchair" && !c.wheelchairAccessible) return false;
      if (this.filters.access === "walkin" && !c.walkInsWelcome) return false;
      if (this.filters.search) {
        const hay = `${c.name} ${c.city} ${c.categoryLabel} ${c.services.join(" ")} ${c.languages.join(" ")} ${c.notes}`.toLowerCase();
        if (!hay.includes(this.filters.search)) return false;
      }
      return true;
    });

    if (countBadge) {
      countBadge.textContent = `Showing ${filtered.length} of ${CENTERS.length} centers`;
    }

    grid.innerHTML = "";
    if (filtered.length === 0) {
      const empty = document.createElement("p");
      empty.style.color = "var(--muted)";
      empty.textContent = "No community centers match those filters. Try clearing one filter above.";
      grid.appendChild(empty);
      return;
    }

    for (const c of filtered) {
      const card = document.createElement("article");
      card.className = "center-card";

      const inPlan = this.planIds.includes(c.id);
      const badgeClass = c.costTier === "free" ? "badge badge-free" : "badge badge-sliding";

      card.innerHTML = `
        <div class="card-top">
          <div>
            <h3>${c.name}</h3>
            <p class="center-meta">${c.categoryLabel} &bull; ${c.city}</p>
          </div>
          <span class="${badgeClass}">${c.costLabel}</span>
        </div>
        <div class="tag-list">
          ${c.walkInsWelcome ? '<span class="tag">Walk-ins welcome</span>' : '<span class="tag">Appointment advised</span>'}
          ${c.wheelchairAccessible ? '<span class="tag">Wheelchair accessible</span>' : '<span class="tag">Curbside assist</span>'}
          <span class="tag">${c.languages.join(", ")}</span>
        </div>
        <p class="center-details"><strong>Services:</strong> ${c.services.join(", ")}</p>
        <p class="center-details"><strong>Hours:</strong> ${c.hours}<br><strong>Address:</strong> ${c.address}</p>
        <div class="card-actions">
          <button type="button" class="btn btn-sm ${inPlan ? "btn-secondary" : "btn-primary"}" data-plan-btn="${c.id}">
            ${inPlan ? "In Care Plan ✓" : "+ Add to Care Plan"}
          </button>
          <button type="button" class="btn btn-sm btn-secondary" data-book-btn="${c.id}">
            Select for Demo Booking
          </button>
        </div>
      `;

      card.querySelector(`[data-plan-btn="${c.id}"]`).addEventListener("click", () => {
        if (this.planIds.includes(c.id)) {
          this.updateCarePlan({ removeCenterIds: [c.id] });
        } else {
          this.addToCarePlan(c.id);
        }
        this.renderDirectory();
      });

      card.querySelector(`[data-book-btn="${c.id}"]`).addEventListener("click", () => {
        const select = document.getElementById("appt-center");
        if (select) {
          select.value = c.id;
          document.getElementById("workspace")?.scrollIntoView({ behavior: "smooth" });
          document.getElementById("appt-name")?.focus();
        }
      });

      grid.appendChild(card);
    }
  }

  renderWorkspace() {
    if (typeof document === "undefined") return;
    const planList = document.getElementById("plan-list");
    const checklistEl = document.getElementById("checklist");
    if (planList) {
      planList.innerHTML = "";
      if (this.planIds.length === 0) {
        const li = document.createElement("li");
        li.className = "plan-item";
        li.innerHTML = `<span class="plan-item-sub">No centers saved yet. Click "+ Add to Care Plan" above or ask the AI assistant to add one for you.</span>`;
        planList.appendChild(li);
      } else {
        for (const id of this.planIds) {
          const c = this.findCenter(id);
          if (!c) continue;
          const li = document.createElement("li");
          li.className = "plan-item";
          li.innerHTML = `
            <div>
              <div class="plan-item-title">${c.name}</div>
              <div class="plan-item-sub">${c.city} &bull; ${c.hours} &bull; ${c.costLabel}</div>
            </div>
            <button type="button" class="btn btn-sm btn-secondary" data-remove-plan="${c.id}">Remove</button>
          `;
          li.querySelector(`[data-remove-plan="${c.id}"]`).addEventListener("click", () => {
            this.updateCarePlan({ removeCenterIds: [c.id] });
            this.renderDirectory();
          });
          planList.appendChild(li);
        }
      }
    }

    if (checklistEl) {
      checklistEl.innerHTML = "";
      for (const item of this.checklist) {
        const label = document.createElement("label");
        label.className = "check-row";
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = item.done;
        box.addEventListener("change", () => {
          this.updateCarePlan({ checklistUpdates: [{ id: item.id, done: box.checked }] });
        });
        const span = document.createElement("span");
        span.textContent = item.label;
        label.append(box, span);
        checklistEl.appendChild(label);
      }
    }
  }

  renderAppointmentFeedback(record) {
    if (typeof document === "undefined") return;
    const el = document.getElementById("appointment-feedback");
    if (!el) return;
    el.innerHTML = `
      <div class="notice-box">
        <strong>Demo Request Confirmed (${record.referenceCode})</strong><br>
        ${record.visitorName} &mdash; ${record.visitTypeLabel} at <strong>${record.centerName}</strong><br>
        Date: ${record.preferredDate} (${record.preferredSlot}) &bull; ${record.costLabel}<br>
        <em>Simulated demo confirmation only; no external booking was sent.</em>
      </div>
    `;
  }

  renderAppointmentError(reason) {
    if (typeof document === "undefined") return;
    const el = document.getElementById("appointment-feedback");
    if (!el) return;
    el.innerHTML = `<div class="notice-box error"><strong>Could not submit:</strong> ${reason}</div>`;
  }
}

export class App {
  static CENTERS = CENTERS;
  static VISIT_TYPES = VISIT_TYPES;
  static TIME_SLOTS = TIME_SLOTS;
  static page = new CareBridgePage();

  static today() {
    const now = new Date();
    const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    return {
      date: now.toISOString().slice(0, 10),
      dayOfWeek: days[now.getDay()],
      timeUtc: now.toISOString().slice(11, 16)
    };
  }

  static directoryState() {
    return CENTERS.map((c) => ({ ...c, services: [...c.services], languages: [...c.languages], daysOpen: [...c.daysOpen] }));
  }

  static factsIn(doc) {
    if (!doc || typeof doc.querySelectorAll !== "function") return {};
    const facts = {};
    for (const el of doc.querySelectorAll("[data-fact]")) {
      const key = el.getAttribute("data-fact");
      const text = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (key && text) {
        facts[key] = text;
      }
    }
    return facts;
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => App.page.initDOM());
  } else {
    App.page.initDOM();
  }
}
