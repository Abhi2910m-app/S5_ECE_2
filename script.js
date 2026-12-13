/**
 * North India: Desert to Snow — Voyage Adventures
 * Vanilla JavaScript Implementation
 * Features:
 *  - Destination Slider with Ken Burns effect, rotating thumbnails, progress bar timer, swipe & keyboard controls
 *  - Dynamic Day-by-Day Accordion Rendering from structured data
 *  - "Open all days" / "Close all days" bulk toggle
 *  - Safe fallback gradients and accessibility enhancements
 */

// =============================================================================
// 1. DESTINATION SLIDES DATA (Top of file for easy editing)
// =============================================================================
const slides = [
  {
    name: "Ahmedabad",
    tag: "Gujarat · Day 2",
    desc: "Shafts of quiet golden light piercing five subterranean tiers of carved stone, where ancient stillness lingers in cool depths and the river ripples under an amber dusk.",
    bgImage: "images/hero-ahmedabad.jpg",
    thumbImage: "images/adalaj-stepwell.jpg",
    fallbackGradient: "linear-gradient(135deg, #1b263b, #0d1b2a)"
  },
  {
    name: "Jaisalmer",
    tag: "Rajasthan · Days 3–4",
    desc: "Endless golden dunes undulating beneath a fiery sunset, where a living fortress glows like molten bronze against the sky before yielding to a starlit desert wilderness.",
    bgImage: "images/hero-jaisalmer.jpg",
    thumbImage: "images/jaisalmer-fort.jpg",
    fallbackGradient: "linear-gradient(135deg, #463f3a, #1a1a1a)"
  },
  {
    name: "Delhi",
    tag: "Delhi · Days 5 and 10",
    desc: "Colossal red sandstone ramparts and soaring marble domes framed by ancient neem trees, where centuries of royal memory awaken beneath warm lantern-lit night skies.",
    bgImage: "images/hero-delhi.jpg",
    thumbImage: "images/delhi.jpg",
    fallbackGradient: "linear-gradient(135deg, #582f0e, #1a0f05)"
  },
  {
    name: "Manali",
    tag: "Himachal · Day 6",
    desc: "Towering cedar pines shrouded in ethereal mountain mist, whispering winds through tiered wooden pagodas, and jagged ridgelines dusted with crisp alpine snow.",
    bgImage: "images/hero-manali.jpg",
    thumbImage: "images/manali-hadimba-temple.jpg",
    fallbackGradient: "linear-gradient(135deg, #1d2d44, #0b131f)"
  },
  {
    name: "Kasol & Grahan",
    tag: "Himachal · Days 7–9",
    desc: "Colossal snow-capped peaks scraping dramatic clouds above emerald valleys, roaring turquoise glacial waters, and secluded timber cabins resting in mountain solitude.",
    bgImage: "images/hero-kasol-grahan.jpg",
    thumbImage: "images/kasol-grahan.jpg",
    fallbackGradient: "linear-gradient(135deg, #283618, #0e1608)"
  },
  {
    name: "Agra",
    tag: "Uttar Pradesh · Day 11",
    desc: "Pristine white marble aglow in the soft warmth of golden hour, reflecting pastel apricot skies across quiet river horizons like an immortal poem carved in stone.",
    bgImage: "images/hero-agra.jpg",
    thumbImage: "images/agra-taj-mahal.jpg",
    fallbackGradient: "linear-gradient(135deg, #3d5a80, #182738)"
  }
];

// =============================================================================
// 1B. STAYS DATA (Single Source of Truth for #stays & Day-by-Day Accordions)
// =============================================================================
const staysData = [
  {
    id: "jaisalmer",
    stayNumber: "Stay 01",
    dayIndex: 2,
    dayLabel: "Day 3",
    city: "Jaisalmer",
    name: "Rojani Resort — A Luxury of Desert",
    type: "Luxury Desert Camp · Quad Sharing",
    locationNote: "Jaisalmer - Sam - Dhanana Rd, Sam, Rajasthan 345001",
    highlights: "Check in by 12:00 for pool party, camel & sunset jeep safari, folk music, campfire and gala dinner.",
    photos: [
      "images/rojani-1.jpg",
      "images/rojani-2.jpg",
      "images/rojani-3.jpg"
    ],
    websiteUrl: "https://www.rojaniresort.com/",
    mapUrl: "https://www.google.co.in/maps/place/Rojani+Resort+A+luxury+of+desert/@26.8384111,70.5296631,15z/data=!3m1!4b1!4m9!3m8!1s0x3947dc1395555555:0x9d173759a3b203ac!5m2!4m1!1i2!8m2!3d26.8384115!4d70.5399414!16s%2Fg%2F11g8bwqd3d?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D"
  },
  {
    id: "manali",
    stayNumber: "Stay 02",
    dayIndex: 5,
    dayLabel: "Day 6",
    city: "Manali",
    name: "Apple Bud Chalet (Apple Bud Cottages & Hotel)",
    type: "Mountain Hotel · Grandeur Rooms · Quad Sharing",
    locationNote: "Kanyal Rd, Rangri, Simsa Village, Manali, Himachal Pradesh 175131",
    highlights: "Check-in after Kullu arrival; visit Hadimba Temple, Tibetan Monastery and Mall Road before dinner at the hotel.",
    photos: [
      "images/manali-1.jpg",
      "images/manali-2.jpg",
      "images/manali-3.jpg"
    ],
    websiteUrl: "https://www.applebudcottagesandhotel.com/",
    mapUrl: "https://www.google.co.in/maps/place/Apple+Bud+Chalet+(A+Unit+of+Apple+Bud+Cottages+%26+Hotel+Manali)/@32.221622,77.1886796,17z/data=!3m1!4b1!4m9!3m8!1s0x39048806ccbb0e8f:0x8b280383fd7fc502!5m2!4m1!1i2!8m2!3d32.221622!4d77.1886796!16s%2Fg%2F12hrzj999?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D"
  },
  {
    id: "kasol",
    stayNumber: "Stay 03",
    dayIndex: 6,
    dayLabel: "Day 7",
    city: "Kasol",
    name: "Himtrek Riverside Camps, Kasol",
    type: "Riverside Camp · Alpine Tents · Quad Sharing",
    locationNote: "Hurludhar, Manikaran Rd (Parvati Riverbank), Kasol, Himachal Pradesh 175105",
    highlights: "Camp by the river with evening campfire & barbecue; main luggage room is kept here during the Grahan trek.",
    photos: [
      "images/kasol-1.jpg",
      "images/kasol-2.jpg",
      "images/kasol-3.jpg"
    ],
    websiteUrl: "https://himtrekstays.com/st_hotel/himtrek-riverside-camps-kasol/",
    mapUrl: "https://www.google.co.in/maps/place/Himtrek+riverside+Camps,+Kasol/@32.0093169,77.294048,17z/data=!4m21!1m11!3m10!1s0x390487d73208784d:0xe522001d2b5e65e9!2sHimtrek+riverside+Camps,+Kasol!5m2!4m1!1i2!8m2!3d32.0093169!4d77.294048!10e1!16s%2Fg%2F11df0p_xn3!3m8!1s0x390487d73208784d:0xe522001d2b5e65e9!5m2!4m1!1i2!8m2!3d32.0093169!4d77.294048!16s%2Fg%2F11df0p_xn3?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D"
  },
  {
    id: "grahan",
    stayNumber: "Stay 04",
    dayIndex: 7,
    dayLabel: "Day 8",
    city: "Grahan",
    name: "Krishna Homestay, Grahan",
    type: "Village Homestay · Quad Sharing",
    locationNote: "Grahan Village (2,300 m) · 7 km off-road + 500 m walk from Kasol",
    highlights: "Authentic Himalayan village homestay with mountain-view lounge, dining hall, lunch, Silukutty trek & bonfire.",
    photos: [
      "images/grahan-1.jpg",
      "images/grahan-2.jpg",
      "images/grahan-3.jpg"
    ],
    mapUrl: "",
    noLinksLabel: "Remote mountain village stay · Guided walk from off-road drop"
  },
  {
    id: "delhi",
    stayNumber: "Stay 05",
    dayIndex: 9,
    dayLabel: "Day 10",
    city: "Delhi",
    name: "The Pearl — A Royal Residency",
    type: "City Hotel · Superior Rooms · Quad Sharing",
    locationNote: "Block 7A, 7A/43 Opp Chanana Market Circle, WEA, Karol Bagh, New Delhi 110005",
    highlights: "Base for Qutub Minar, Lotus Temple, Sarojini Market, Jama Masjid and next-morning departure to Agra.",
    photos: [
      "images/delhi-1.jpg",
      "images/delhi-2.jpg",
      "images/delhi-3.jpg"
    ],
    websiteUrl: "https://www.hotelthepearl.in/",
    mapUrl: "https://www.google.co.in/maps/place/The+Pearl-A+Royal+Residency/@28.6456447,77.1811518,17z/data=!3m1!4b1!4m9!3m8!1s0x390d0298320463cf:0xb596eb81cbcd6f01!5m2!4m1!1i2!8m2!3d28.6456447!4d77.1837267!16s%2Fg%2F1tf_lplc?entry=ttu&g_ep=EgoyMDI2MTIwNy4wIKXMDSoASAFQAw%3D%3D"
  }
];

const staysById = Object.fromEntries(staysData.map((s) => [s.id, s]));

// =============================================================================
// 2. DAY BY DAY ITINERARY DATA
// =============================================================================
const daysData = [
  {
    dayLabel: "Day 1",
    title: "Kozhikode to Ahmedabad",
    tag: "On the rails",
    meta: "Train: 16336 Gandhidham Express · Wed, 20 Jan 2027 · Kozhikode 00:10 (Day 1) to Ahmedabad Jn 06:40 (Day 2) · Est. 30h 29m, night on board",
    bullets: [
      "Report at Kozhikode in good time; tickets for 16336 Gandhidham Express are booked and confirmed for the whole group.",
      "Est. 30h 29m journey up the Konkan coast; keep belongings secure."
    ],
    tip: "Pack for the berth, not the suitcase: keep a small bag with toiletries, a blanket or shawl, snacks and regular medication; the rest goes under the berth.",
    meals: { breakfast: false, lunch: false, dinner: false }
  },
  {
    dayLabel: "Day 2",
    title: "Ahmedabad",
    tag: "Gujarat",
    meta: "Train: 20492 SBIB JSM Superfast Express · Thu, 21 Jan 2027 · Sabarmati BG 22:05 to Jaisalmer 11:50 (Day 3) · Est. 13h 45m, night on board",
    bullets: [
      "Arrive at Ahmedabad Jn at 06:40 and check in to the hotel to freshen up.",
      "Morning: industrial visit.",
      "Sabarmati Ashram, the Gandhis’ home from 1917 to 1930.",
      "Adalaj Stepwell, five storeys cut into the earth in 1499 by Queen Rudabai, 18 km from the city.",
      "Sabarmati Riverfront promenades and gardens, then board 20492 SBIB JSM Superfast Express at Sabarmati BG (22:05)."
    ],
    tip: "Today is a full day between two trains; keep what you need for the day and the next night in one small bag.",
    meals: { breakfast: true, lunch: false, dinner: true }
  },
  {
    dayLabel: "Day 3",
    title: "Jaisalmer, into the dunes",
    tag: "Rajasthan",
    stayId: "jaisalmer",
    meta: "Stay 1: luxury desert camp on the dunes, arrive by 12:00",
    bullets: [
      "Transfer to the camp, check in and enjoy the pool party.",
      "Camel safari across the golden dunes.",
      "Jeep safari at sunset and sunset over the Thar at Sam Sand Dunes.",
      "Evening: Rajasthani folk music and dance, campfire, gala dinner and an Arabian night."
    ],
    tip: "A cap or scarf, sunglasses and closed shoes help; the desert cools fast, so keep a layer for the campfire.",
    meals: { breakfast: false, lunch: true, dinner: true }
  },
  {
    dayLabel: "Day 4",
    title: "Jaisalmer, the Golden City",
    tag: "Rajasthan",
    meta: "Train: 14088 Runicha Express · Sat, 23 Jan 2027 · Jaisalmer 19:00 to Delhi Cantt 09:34 (Day 5) · Est. 14h 34m, night on board",
    bullets: [
      "Check out of the camp after breakfast.",
      "Kuldhara, the abandoned village on the edge of the desert.",
      "Jaisalmer Fort, a living fort, then Gadisar Lake, a 14th-century reservoir.",
      "Free time in the Golden City, then the 19:00 train."
    ],
    tip: "Homes, shops and temples are still in use inside the fort; keep to the lanes and keep the group together.",
    meals: { breakfast: true, lunch: false, dinner: true }
  },
  {
    dayLabel: "Day 5",
    title: "Delhi, then the road north",
    tag: "Delhi",
    meta: "Road: Delhi to Manali by bus, about 500 km, about 12 hours, overnight",
    bullets: [
      "Arrive at Delhi Cantt at 09:34; freshen up at the hotel, then check out.",
      "Red Fort, India Gate and Jama Masjid.",
      "Evening bus to Manali, with dinner at Murthal, famous for its highway dhabas."
    ],
    tip: "The longest day of the trip; nap when you can and keep water and snacks within reach.",
    meals: { breakfast: false, lunch: true, dinner: true }
  },
  {
    dayLabel: "Day 6",
    title: "Manali",
    tag: "Himachal",
    stayId: "manali",
    meta: "Stay 2: hotel in Manali; Kullu to Manali 40 km, 1.5 hrs",
    bullets: [
      "Arrive in Kullu by morning and have breakfast.",
      "Optional paragliding and river rafting at your own expense, weather permitting.",
      "Drive to Manali and check in to the hotel.",
      "After lunch: Hadimba Temple, a wooden pagoda in a cedar grove, and the Tibetan Monastery.",
      "Shopping on Mall Road, then dinner at the hotel."
    ],
    tip: "Paragliding and rafting are paid on the spot and only run when the weather allows.",
    meals: { breakfast: true, lunch: true, dinner: true }
  },
  {
    dayLabel: "Day 7",
    title: "Manali to Kasol",
    tag: "Himachal",
    stayId: "kasol",
    meta: "Stay 3: riverside camp, Kasol; Manali to Kasol 75 km, 2.5 hrs",
    bullets: [
      "Check out after breakfast.",
      "Through the Atal Tunnel to Sissu or Koksar in the Lahaul valley (about 3,100 m), depending on weather.",
      "Solang Valley for views and adventure activities; optional Jogini Waterfall trek.",
      "Back through Manali to Kasol and the camp by the Parvati River.",
      "Evening campfire with a barbecue by the river."
    ],
    tip: "Bad weather can close the Atal Tunnel at short notice; if so, alternative routes or activities are planned the same day.",
    meals: { breakfast: true, lunch: false, dinner: true }
  },
  {
    dayLabel: "Day 8",
    title: "Grahan",
    tag: "Himachal",
    stayId: "grahan",
    meta: "Stay 4: village homestay; Kasol to Grahan, 7 km off-road plus a 500 m walk",
    bullets: [
      "Check out after breakfast; big bags stay in the luggage room at Kasol.",
      "Off-road vehicle provided both ways, then a 500 m walk to the village (about 2,300 m).",
      "Check in, lunch and rest.",
      "Trek to Silukutty Waterfall, then visit Pulgi village.",
      "Evening bonfire in the village."
    ],
    tip: "Only a day bag goes up; take a warm layer and shoes with good grip.",
    meals: { breakfast: true, lunch: true, dinner: true }
  },
  {
    dayLabel: "Day 9",
    title: "Kasol",
    tag: "Himachal",
    meta: "Road: Kasol to Delhi by bus, about 550 km, 11–12 hrs, overnight",
    bullets: [
      "Return to Kasol by off-road vehicle after breakfast.",
      "Walk through Kasol, the Hippie Market and Israeli food (not included).",
      "Manikaran Sahib Gurudwara and a bath in its natural hot springs.",
      "Short trek to Chalal, then a DJ session with the group.",
      "The bus leaves for Delhi after the DJ session."
    ],
    tip: "Pick up everything from the luggage room before the evening.",
    meals: { breakfast: true, lunch: false, dinner: true }
  },
  {
    dayLabel: "Day 10",
    title: "Delhi",
    tag: "Delhi",
    stayId: "delhi",
    meta: "Stay 5: hotel in Delhi",
    bullets: [
      "Reach Delhi by morning; freshen up and have breakfast (rooms are limited at that hour).",
      "Qutub Minar and the Lotus Temple.",
      "Shopping at Sarojini Market.",
      "Jama Masjid and its food street: Aslam Chicken, Qureshi Kebab and Karim’s.",
      "Delhi by night, then the hotel."
    ],
    tip: "Go hungry and go as a group; agree a meeting time and place before splitting up.",
    meals: { breakfast: true, lunch: true, dinner: false }
  },
  {
    dayLabel: "Day 11",
    title: "Agra",
    tag: "Uttar Pradesh",
    meta: "Road: Delhi to Agra 250 km, 4–5 hrs; drop at Hazrat Nizamuddin station",
    bullets: [
      "Check out after breakfast and drive to Agra.",
      "Taj Mahal, built by Shah Jahan for Mumtaz Mahal, and Agra Fort.",
      "Shopping at the factory outlets (marble, leather, souvenirs; bargaining is expected).",
      "Drive back to Delhi and drop at the station for the early-morning train."
    ],
    tip: "The Taj is closed on Fridays; if Day 11 is a Friday the visit has to move. An electric vehicle covers the last stretch to the gate; keep tickets and ID handy.",
    meals: { breakfast: true, lunch: true, dinner: true }
  },
  {
    dayLabel: "Days 12–14",
    title: "Delhi to Kozhikode",
    tag: "On the rails",
    meta: "Train: 12618 Mangladweep Express (Mangala Lakshadweep Exp) · Sun, 31 Jan 2027 · Hazrat Nizamuddin Jn 05:35 (Day 12) to Kozhikode 02:02 (Day 14) · Est. 44h 27m, two nights on board",
    bullets: [
      "Board 12618 Mangladweep Express at Hazrat Nizamuddin Jn at 05:35 on Day 12 (Sun, 31 Jan 2027).",
      "Day 13 on board, south through the length of the country (Est. 44h 27m total journey).",
      "Arrive at Kozhikode at 02:02 on Day 14. The tour ends."
    ],
    tip: "Thank you for travelling with Voyage Adventures.",
    meals: { breakfast: false, lunch: false, dinner: false }
  }
];

// =============================================================================
// 3. STAYS & DAY BY DAY ACCORDION RENDERERS
// =============================================================================
function renderStayActionHtml(stay) {
  const parts = [];
  if (stay.mapUrl) {
    parts.push(`<a class="btn-stay-map" href="${stay.mapUrl}" target="_blank" rel="noopener noreferrer">&#128205; Tap to open in Google Maps &#8599;</a>`);
  }
  if (stay.websiteUrl) {
    parts.push(`<a class="btn-stay-website" href="${stay.websiteUrl}" target="_blank" rel="noopener noreferrer">&#127760; Official Website &#8599;</a>`);
  }
  if (parts.length > 0) {
    return parts.join("");
  }
  if (stay.noLinksLabel) {
    return `<span class="stay-map-pending">&#127956;&#65039; ${stay.noLinksLabel}</span>`;
  }
  return `<span class="stay-map-pending">&#128205; Google Maps link coming soon</span>`;
}

function renderStayPhotosHtml(stay, compact = false) {
  if (!Array.isArray(stay.photos) || stay.photos.length === 0) return "";
  const imgs = stay.photos.slice(0, 3).map((src, i) =>
    `<img src="${src}" alt="${stay.name} photo ${i + 1}" loading="lazy">`
  ).join("");
  return `<div class="${compact ? "day-stay-thumbs" : "stay-photos-grid"}">${imgs}</div>`;
}

function renderStays() {
  const container = document.getElementById("stays-container");
  if (!container) return;

  container.innerHTML = staysData.map((s) => `
    <article class="stay-card" id="stay-${s.id}">
      <div>
        <div class="stay-card-top">
          <span class="stay-num-badge">${s.stayNumber}</span>
          <a class="stay-day-link" href="#day-card-${s.dayIndex}" data-open-day="${s.dayIndex}">${s.dayLabel} &#8628;</a>
        </div>
        <h3>${s.name}</h3>
        <p class="stay-type">${s.type}</p>
        <p class="stay-location">${s.locationNote}</p>
        <p class="stay-desc">${s.highlights}</p>
        ${renderStayPhotosHtml(s, false)}
      </div>
      <div class="stay-card-footer">
        ${renderStayActionHtml(s)}
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-open-day]").forEach((link) => {
    link.addEventListener("click", () => {
      const idx = link.getAttribute("data-open-day");
      const dayEl = document.getElementById(`day-card-${idx}`);
      if (dayEl) {
        dayEl.open = true;
      }
    });
  });
}

function renderItinerary() {
  const container = document.getElementById("days-container");
  if (!container) return;

  const html = daysData.map((d, idx) => {
    const bulletsHtml = d.bullets.map((b) => `<li>${b}</li>`).join("");
    const stay = d.stayId ? staysById[d.stayId] : null;
    const stayHtml = stay ? `
      <div class="day-stay-box">
        <div class="day-stay-info">
          <div class="day-stay-eyebrow">&#128719; Overnight Stay &middot; ${stay.stayNumber}</div>
          <h4 class="day-stay-title">${stay.name} (${stay.city})</h4>
          <p class="day-stay-meta">${stay.type} &mdash; ${stay.locationNote}</p>
          ${renderStayPhotosHtml(stay, true)}
        </div>
        <div class="day-stay-actions">
          ${renderStayActionHtml(stay)}
          <a class="day-stay-all-link" href="#stay-${stay.id}">All stays &uarr;</a>
        </div>
      </div>
    ` : "";

    const mealChipsHtml = [
      { name: "Breakfast", included: d.meals.breakfast },
      { name: "Lunch", included: d.meals.lunch },
      { name: "Dinner", included: d.meals.dinner }
    ].map(m => {
      const cls = m.included ? "meal-chip is-included" : "meal-chip";
      const txt = m.included ? m.name : `${m.name} not included`;
      return `<i class="${cls}">${txt}</i>`;
    }).join("");

    return `
      <details class="day-accordion" id="day-card-${idx}">
        <summary>
          <span class="day-num">${d.dayLabel}</span>
          <span class="day-title">${d.title}</span>
          <span class="accordion-icon" aria-hidden="true">+</span>
          <span class="day-tag">${d.tag}</span>
        </summary>
        <div class="accordion-body">
          <ul class="day-bullets">
            ${bulletsHtml}
          </ul>
          <div class="info-box">${d.meta}</div>
          ${stayHtml}
          <p class="tip-box"><b>Good to know:</b> ${d.tip}</p>
          <div class="meal-chips" aria-label="Meals included">
            ${mealChipsHtml}
          </div>
        </div>
      </details>
    `;
  }).join("");

  container.innerHTML = html;

  // Set up Toggle All Days button
  const toggleBtn = document.getElementById("toggle-all-days");
  if (toggleBtn) {
    let allOpen = false;
    toggleBtn.addEventListener("click", () => {
      allOpen = !allOpen;
      const accordions = container.querySelectorAll("details.day-accordion");
      accordions.forEach((el) => {
        el.open = allOpen;
      });
      toggleBtn.textContent = allOpen ? "Close all days" : "Open all days";
    });
  }
}

// =============================================================================
// 4. HERO DESTINATION SLIDER
// =============================================================================
function initDestinationSlider() {
  const sliderEl = document.getElementById("hero-slider");
  if (!sliderEl) return;

  const bgsContainer = document.getElementById("slider-bgs");
  const copyContainer = document.getElementById("slider-copy");
  const tagEl = document.getElementById("slider-tag");
  const titleEl = document.getElementById("slider-title");
  const descEl = document.getElementById("slider-desc");
  const thumbsContainer = document.getElementById("slider-thumbs");
  const counterEl = document.getElementById("slider-counter");
  const prevBtn = document.getElementById("slider-prev-btn");
  const nextBtn = document.getElementById("slider-next-btn");
  const progressBar = document.getElementById("slider-progress-bar");

  let currentIndex = 0;
  const totalSlides = slides.length;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Build background layers with image + fallback gradient
  slides.forEach((slide) => {
    const bgDiv = document.createElement("div");
    bgDiv.className = "slider-bg-layer";
    // Compound background: big format image loaded first, fallback gradient behind it
    bgDiv.style.backgroundImage = `url("${slide.bgImage || slide.image}"), ${slide.fallbackGradient}`;
    bgsContainer.appendChild(bgDiv);
  });

  const bgLayers = bgsContainer.children;

  function renderSlide(index, isFirstLoad = false) {
    currentIndex = (index + totalSlides) % totalSlides;

    // 1. Cross-fade background layers
    Array.from(bgLayers).forEach((layer, i) => {
      if (i === currentIndex) {
        layer.classList.add("is-active");
      } else {
        layer.classList.remove("is-active");
      }
    });

    // 2. Animate and update copy
    copyContainer.classList.remove("is-animating");
    if (!isFirstLoad && !prefersReducedMotion) {
      void copyContainer.offsetWidth; // Trigger reflow to restart CSS animation
      copyContainer.classList.add("is-animating");
    }

    const current = slides[currentIndex];
    tagEl.textContent = current.tag;
    titleEl.textContent = current.name;
    descEl.textContent = current.desc;

    // 3. Counter display (01 / 06)
    const formattedCur = String(currentIndex + 1).padStart(2, "0");
    const formattedTotal = String(totalSlides).padStart(2, "0");
    counterEl.textContent = `${formattedCur} / ${formattedTotal}`;

    // 4. Render rotated thumbnails of OTHER slides (next slide is always first)
    thumbsContainer.innerHTML = "";
    for (let offset = 1; offset < totalSlides; offset++) {
      const targetIndex = (currentIndex + offset) % totalSlides;
      const targetSlide = slides[targetIndex];

      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      thumbBtn.className = "slider-thumb-card";
      thumbBtn.style.backgroundImage = `url("${targetSlide.thumbImage || targetSlide.image}"), ${targetSlide.fallbackGradient}`;
      thumbBtn.setAttribute("aria-label", `Show destination: ${targetSlide.name}`);
      thumbBtn.innerHTML = `<span>${targetSlide.name}</span>`;

      thumbBtn.addEventListener("click", () => {
        goToSlide(targetIndex);
      });

      thumbsContainer.appendChild(thumbBtn);
    }
    thumbsContainer.scrollLeft = 0;

    // 5. Reset progress bar animation
    if (!prefersReducedMotion && progressBar) {
      progressBar.classList.remove("is-running");
      void progressBar.offsetWidth; // Reflow
      progressBar.classList.add("is-running");
    }
  }

  function goToSlide(targetIndex) {
    renderSlide(targetIndex);
  }

  function nextSlide() {
    goToSlide(currentIndex + 1);
  }

  function prevSlide() {
    goToSlide(currentIndex - 1);
  }

  // Event Listeners for Controls
  if (nextBtn) nextBtn.addEventListener("click", nextSlide);
  if (prevBtn) prevBtn.addEventListener("click", prevSlide);

  // Auto-advance on progress bar completion
  if (progressBar) {
    progressBar.addEventListener("animationend", () => {
      if (!prefersReducedMotion) {
        nextSlide();
      }
    });
  }

  // Keyboard navigation (Left / Right arrow keys)
  sliderEl.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    }
  });

  // Touch Swipe Gesture Support (50px threshold)
  let touchStartX = null;
  let touchStartY = null;

  sliderEl.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  sliderEl.addEventListener(
    "touchend",
    (e) => {
      if (touchStartX === null || touchStartY === null) return;
      const touchEndX = e.changedTouches[0].clientX;
      const touchEndY = e.changedTouches[0].clientY;

      const deltaX = touchEndX - touchStartX;
      const deltaY = touchEndY - touchStartY;

      // Ensure horizontal swipe is dominant and above 50px threshold
      if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        if (deltaX < 0) {
          nextSlide(); // Swiped left -> next
        } else {
          prevSlide(); // Swiped right -> prev
        }
      }

      touchStartX = null;
      touchStartY = null;
    },
    { passive: true }
  );

  // Initial render
  renderSlide(0, true);
}

// =============================================================================
// 5. MOBILE & STICKY NAVIGATION MENU TOGGLE
// =============================================================================
function initNavigationMenu() {
  const toggleBtn = document.getElementById("menu-toggle-btn");
  const drawer = document.getElementById("mobile-nav-drawer");
  const closeBtn = document.getElementById("mobile-nav-close");
  if (!toggleBtn || !drawer) return;

  function openMenu() {
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggleBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggleBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  toggleBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);

  // Close when clicking outside panel
  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) {
      closeMenu();
    }
  });

  // Close when pressing Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeMenu();
    }
  });

  // Close automatically when any drawer nav link is clicked
  const drawerLinks = drawer.querySelectorAll("a");
  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });
}

// =============================================================================
// 6. DARK & LIGHT THEME TOGGLER
// =============================================================================
function initThemeToggle() {
  const toggleBtns = document.querySelectorAll(".theme-toggle-btn");
  if (!toggleBtns.length) return;

  const sunSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>`;
  const moonSvg = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

  // Check saved preference or system preference
  const savedTheme = localStorage.getItem("voyage_theme");
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  let activeTheme = savedTheme ? savedTheme : (systemPrefersDark ? "dark" : "light");

  function applyTheme(theme) {
    activeTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("voyage_theme", theme);

    toggleBtns.forEach((btn) => {
      const isDark = theme === "dark";
      btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      btn.setAttribute("title", isDark ? "Switch to light mode" : "Switch to dark mode");

      const icon = btn.querySelector(".theme-icon");
      if (icon) {
        icon.innerHTML = isDark ? sunSvg : moonSvg;
      }

      const label = btn.querySelector(".theme-label");
      if (label) {
        label.textContent = isDark ? "Light" : "Dark";
      }
    });
  }

  // Set initial theme
  applyTheme(activeTheme);

  // Bind click handlers to all toggle buttons (desktop + drawer)
  toggleBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const nextTheme = activeTheme === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
    });
  });

  // Listen for OS system theme changes if user hasn't explicitly saved a choice
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem("voyage_theme")) {
      applyTheme(e.matches ? "dark" : "light");
    }
  });
}

// =============================================================================
// 7. DOM CONTENT LOADED ENTRY POINT
// =============================================================================
document.addEventListener("DOMContentLoaded", () => {
  renderStays();
  renderItinerary();
  initDestinationSlider();
  initNavigationMenu();
  initThemeToggle();
});
