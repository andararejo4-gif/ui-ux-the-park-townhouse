# Project Progress Log (`progress.md`)

> **Handover Protocol for AI Agents:**
> - When starting a new session, read the **3 to 5 most recent entries** below to grasp the current status.
> - If historical context before the last 5 entries is required by the user, read the full log **once** and cache the findings in conversation memory.
> - Whenever changes or tasks are completed, append a new numbered entry at the bottom following this format.

---

### [2026-11-21] Progress #01: RTK (Rust Token Killer) Installation & Integration
- **Context & Objective**: Reduce token consumption by 60–90% on terminal/Git commands in Antigravity.
- **Key Changes Implemented**:
  - Downloaded and placed `rtk.exe` (v1.2.1) in `C:\Users\ASUS\.gemini\antigravity\bin\rtk.exe` and `C:\Users\ASUS\AppData\Roaming\npm\rtk.exe`.
  - Configured global Antigravity plugin at `C:\Users\ASUS\.gemini\config\plugins\rtk/`.
  - Added native `PreToolUse` lifecycle hook (`rtk hook antigravity`) in `hooks.json` to automatically rewrite commands to `rtk <command>`.
  - Created global skill at `~/.gemini/config/skills/rtk/SKILL.md`.
  - Enabled plugin and permission grant in `~/.gemini/config/config.json`.
- **Status**: Completed & Verified (tested with `rtk git status` saving 43.3% tokens on first run).

---

### [2026-11-21] Progress #02: Global Anti-Slop Skills Suite Installation
- **Context & Objective**: Install the complete anti-slop rules suite ([miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop)) globally for UI, copywriting, and code hygiene.
- **Key Changes Implemented**:
  - Cloned repository and installed 6 modular skills to `~/.gemini/config/skills/`:
    - `antislop`: Core filter, purpose test, delivery gate.
    - `antislop-ui`: Visual, layout, color, component, and motion hygiene.
    - `antislop-copywriting`: Elimination of hype, fake metrics, and generic AI copywriting.
    - `antislop-human`: Accessibility, WCAG contrast standards, focus states.
    - `antislop-layoutmobile`: Responsive breakpoints, reflow, and tap target sizing.
    - `antislop-code`: AI comment cleanup without modifying executable code.
  - Configured global plugin at `~/.gemini/config/plugins/anti-slop/` and enabled it in `config.json`.
- **Status**: Completed & Verified.

---

### [2026-11-21] Progress #03: Mandatory Global Architecture & Workflow Rules
- **Context & Objective**: Enforce strict standards for code verification, auto-push to GitHub, Clean Architecture, code hygiene, UI design, and mobile layout.
- **Key Changes Implemented**:
  - Configured global rule files across `~/.gemini/config/plugins/rtk/rules/AGENTS.md`, `~/.gemini/config/GEMINI.md`, and `~/.gemini/config/rules/AGENTS.md`.
  - **Rule 1 (Auto-Push & Health Check)**: Automatic industry-standard code verification (lint, typecheck, tests, build) + automatic push to GitHub via RTK upon task completion without waiting for user prompts.
  - **Rule 2 (Token Optimization)**: All Git/GitHub interactions routed through RTK.
  - **Rule 3 (Clean Architecture & /antislop-code)**: Strict layer decoupling (Domain, Use Cases, Repositories/Adapters, Presentation/Infra) + zero AI-slop comments.
  - **Rule 4 (UI/UX Standards via /antislop-ui)**: Bespoke human craftsmanship, restrained dose caps (max 1-2 glass/glow elements), no generic AI templates or fake metrics.
  - **Rule 5 (Mobile Layout via /antislop-layoutmobile)**: Strict ban on top navbars or slidebars/sidebars on mobile. Mandatory Mobile Bottom Bar with scroll clearance calculations (`calc(var(--bottom-bar-height) + env(safe-area-inset-bottom))`) and 44x44px min tap targets.
- **Status**: Completed & Verified.

---

### [2026-11-21] Progress #04: Progress Logging Protocol & Session Handover Setup
- **Context & Objective**: Ensure structured logging of all progress in `progress.md` with session startup read rules and single-read caching for historical lookups.
- **Key Changes Implemented**:
  - Added Rule 6 (`Project Tracking, Session Handover & Caching`) to all global rules files (`AGENTS.md` and `GEMINI.md`).
  - Standardized the rule: AI must read the last 3–5 entries in `progress.md` at session start.
  - Established the single-read caching rule: when reading earlier entries beyond the last 5, perform the read only once and retain the context in memory.
  - Initialized `progress.md` with all four foundational milestones.
- **Status**: Active & in effect across all sessions.

---

### [2026-11-21] Progress #05: Caveman (Medium Mode) Installation & Global Integration
- **Context & Objective**: Eliminate conversational fluff and compress output tokens across all sessions without compromising established architectural and workflow rules.
- **Key Changes Implemented**:
  - Installed Caveman skill at `~/.gemini/config/skills/caveman/SKILL.md` and plugin at `~/.gemini/config/plugins/caveman/`.
  - Enabled plugin globally in `~/.gemini/config/config.json`.
  - Added Rule 7 (`High-Density Communication & Token Compression - Caveman Medium Mode`) to all global rule files (`AGENTS.md` and `GEMINI.md`).
  - Enforced strict non-destructive boundary: code logic, Clean Architecture, auto-push to GitHub via RTK, `/antislop` standards, and `progress.md` protocol remain 100% intact.
- **Status**: Completed & Active globally.

---

### [2026-11-21] Progress #06: Leaflet Radius Analyzer & Interactive Location Popup in Room 03
- **Context & Objective**: Replace static SVG map in Room 03 (Ruang Peta) with interactive Leaflet map matching design mockup (Image 1 & 2) with active radius analysis, cluster focus, facility comparison list, and location detail popup cards.
- **Key Changes Implemented**:
  - Downloaded and integrated Leaflet v1.9.4 locally to `assets/leaflet/` (`leaflet.css`, `leaflet.js`).
  - Implemented dynamic Radius Analysis Header ("ANALISIS RADIUS AKTIF", active badge, and facility count).
  - Implemented interactive 6-tier radius selector (`500 m`, `1 km`, `3 km`, `5 km`, `10 km`, `25 km`) with responsive Leaflet green radius circle overlays.
  - Implemented 4 cluster focus filters (`Semua (3)`, `Nagoya`, `Osaka`, `Tokyo`) and custom HTML DivIcons for clusters and facilities.
  - Built interactive Location Detail Card overlay matching Image 2 with category badge, travel estimate pill (`↗ ~3.2 km · 8 mnt berkendara`), icon, title, description, and selling point ("Nilai jual:").
  - Added full split-view modal (`#radiusAnalysisModal`) for side-by-side desktop exploration.
- **Status**: Completed & Verified.

---

### [2026-11-21] Progress #07: Fix Leaflet Tile Provider (CartoDB Voyager), Side-by-Side Modal, & Bottom Bar Removal
- **Context & Objective**: Address tile error 403 ("Access blocked" OSM volunteer policy), fix vertical stacking in analysis modal, and remove mobile bottom bar per user request.
- **Key Changes Implemented**:
  - Replaced tile source with CartoDB Voyager raster tiles (`https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png`) with Cloudflare global CDN, completely eliminating 403 blocks and hazard caution overlays.
  - Eliminated media query `column-reverse` on `.radius-modal-window`; enforced strict side-by-side (`flex-direction: row`) split view (left 350px sidebar, right flex map) mirroring design mockup.
  - Removed `.mobile-bottom-bar` and all corresponding CSS/JS references per user instruction.
  - Recalibrated pin coordinates and responsive zoom levels (`500m`: 16, `1km`: 15, `3km`: 14, `5km`: 13.5, `10km`: 12, `25km`: 10.5) with `setView` and `invalidateSize` to prevent pin collisions.
- **Status**: Completed & Verified.

---

### [2026-11-21] Progress #08: Focus Map Navigation to Bottom Distance Chips & Streamline Room 03 Layout
- **Context & Objective**: Clean up Room 03 (Ruang Peta) by removing cluttered radius filter panels/modals that broke mobile viewport layout, and wiring interactive location navigation exclusively to the 3 bottom distance chips (`Sudirman 1 mnt`, `Gelora Merdeka 2 mnt`, `Alun-Alun 3 mnt`) per user request.
- **Key Changes Implemented**:
  - Removed `.map-analysis-header` and `.map-filters-panel` from `#room-3` in `index.html`, eliminating layout overflow and vertical scrolling.
  - Removed `#radiusAnalysisModal` to prevent DOM clutter and accidental modal triggers.
  - Bound the 3 bottom distance chips (`Sudirman 1 mnt`, `Gelora Merdeka 2 mnt`, `Alun-Alun 3 mnt`) directly to `openFacilityDetail(id, this)`.
  - Added active chip state (`.dist-chip.is-active`) with emerald glowing borders and high-contrast text.
  - Linked chip interaction to smooth Leaflet animation (`parkMap.flyTo(latLng, 15.5)`) and marker highlighting (`.facility-pin-divicon.is-active-pin`).
  - Integrated location detail card overlay (`#mapLocationCard`) matching design mockup Image 2 (category, time pill, title, description, and selling point).
  - Maintained zero mobile bottom bar and strict zero-scroll fit within 844px mobile viewport.
- **Status**: Completed & Verified (verified with Node.js syntax & DOM tests).


---

### [2026-11-21] Progress #09: Expand Map Distance Chips to All 8 Locations & Compact Popup Card
- **Context & Objective**: Accommodate all facility destinations displayed on the map into the bottom selection strip, and prevent the location popup card from dominating/obscuring the Leaflet map view.
- **Key Changes Implemented**:
  - Expanded `.distance-chips` in `index.html` from 3 hardcoded spots to all 8 map destinations: `Sudirman (1 mnt)`, `Gelora Merdeka (2 mnt)`, `Alun-Alun (3 mnt)`, `SMAN 1 (5 mnt)`, `RSUD Soekarno (6 mnt)`, `Stasiun (7 mnt)`, `RS Indriati (12 mnt)`, and `Pakuwon Mall (14 mnt)`.
  - Configured `.distance-chips` as a smooth horizontal scrolling strip (`overflow-x: auto; scrollbar-width: none; flex-wrap: nowrap`) with 46px min-height touch targets per Rule 5.
  - Re-engineered `.map-location-card` into a sleek, low-profile floating card (~95px height max): reduced padding (8px 10px), compact 22px icon, 13px bold title, 2-line truncated description, single-line selling point, and 22px close button.
  - Added slight latitude offset (`-0.0025`) in `parkMap.flyTo` to guarantee target pins stay centered in the upper 70% of the map view without any overlap from the popup card.
  - Added auto-scroll (`targetChip.scrollIntoView({ behavior: 'smooth', inline: 'center' })`) so active chips smoothly center into thumb reach when clicked or when corresponding pins on the map are tapped.
- **Status**: Completed & Verified (verified with Node.js syntax & DOM checks).


---

### [2026-11-21] Progress #10: Switch to Esri World Street Map Tiles & Fix Horizontal Page Shift on Chip Click
- **Context & Objective**: Resolve CARTO "API KEY REQUIRED" watermark displayed on tiles when viewing Pakuwon Mall/Solo Baru, and fix horizontal viewport shifting that clipped the left side of the mobile screen when clicking right-most chips.
- **Key Changes Implemented**:
  - Replaced CartoDB Voyager tiles with official, unwatermarked Esri World Street Map raster tiles (`https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}`), eliminating all "API KEY REQUIRED" diagonal warnings and 403 blocks.
  - Replaced native `scrollIntoView()` on `.dist-chip` with localized container scrolling `chipsContainer.scrollTo({ left: scrollPos, behavior: 'smooth' })`, preventing browser viewport/document horizontal auto-scrolling.
  - Dynamically calibrated zoom level based on facility distance (`targetZoom = item.distance > 5 ? 14.5 : 15.5`) so regional spots like Pakuwon Mall maintain optimal regional context with zero pin clipping.
- **Status**: Completed & Verified (tested via Node.js).


---

### [2026-11-21] Progress #11: Fix Text Truncation in Location Popup Card
- **Context & Objective**: Resolve text ellipsis truncation (`d...`) in the selling point and description of the location detail card overlay.
- **Key Changes Implemented**:
  - Removed `white-space: nowrap` and `text-overflow: ellipsis` on `.map-card-selling-text` and `.map-card-title`, enabling natural multi-line text wrapping.
  - Set `align-items: flex-start` with top-aligned pin icon on `.map-card-selling-point` so icons align cleanly with the first line of wrapped text.
  - Removed `-webkit-line-clamp: 2` on `.map-card-desc` to ensure the full description and selling points are 100% visible and unclipped.
- **Status**: Completed & Verified.


---

### [2026-11-21] Progress #12: Synchronize Room 01 Arch Hero Image with Opening Door Interior Preview
- **Context & Objective**: Align the arch hero visual card in Room 01 (Pintu Depan) with the interior room visual revealed when the double doors open in the opening animation.
- **Key Changes Implemented**:
  - Replaced `assets/drive/house.jpeg` (exterior townhouse facade) on `#heroArchImg` in `index.html` with `assets/drive/dalam-6.png` (warm living interior).
  - Updated descriptive alt tag to *"Interior Ruangan The Park Townhouse"*, ensuring seamless visual continuity from the door opening sequence into Room 01.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #13: Room 04 Interactive Denah Customizer, 360° Interior Panorama & Responsive Site Plan
- **Context & Objective**: Implement comprehensive customization and interactive visualization in Room 04 (`04 / 07 · RUANG RUMAH`): 360° touch/mouse draggable interior panorama, room renaming and function customizer with locked exterior facade policy, conditional button progression, and interactive site plan matching reference images.
- **Key Changes Implemented**:
  - **Scrollable Room 04**: Enabled vertical scrolling on `#room-4.room-rumah-section` (`overflow-y: auto`) while preserving fixed viewport boundaries on other rooms.
  - **360° Interior Panorama Viewer**: Implemented `#house360Frame` and `#panoramaTrack` supporting pointer drag (mouse & touch) and rotation buttons (`rotatePanorama`) with dynamic interior textures synchronized with chosen unit (Nagoya, Tokyo, Osaka).
  - **Interior Denah & Room Renaming Customizer**: Added architectural floorplan view (`assets/drive/denah-custom.jpg`) with scale markers, locked facade estate policy banner (`🔒 Fasad Luar Tetap`), customizable room name inputs with quick preset chips (Master Suite, Studio/Library, Gym/Yoga, Zen Garden), denah specification summary, and optional add-ons checklist.
  - **Conditional Progression Button**: Configured `#btnNextToRoom5` (`Intip Kehidupan Bersama →`) to remain hidden initially with `#navHintLocked` active; clicking `✓ Simpan Desain Ruangan & Selesaikan Kustomisasi` validates choices, shows a success badge, unlocks `#btnNextToRoom5` with a pulse animation, and smoothly scrolls to it.
  - **Interactive Responsive Site Plan**: Integrated cluster site plan diagrams for Nagoya, Tokyo, and Osaka (`assets/drive/siteplan-*.jpg`), featuring interactive clickable lot markers on the site plan overlay and quick selector pill chips displaying live lot status (`Tersedia`, `Booked`, `Hook`), land area, recommended unit, and pricing.
- **Status**: Completed & Verified (verified DOM bindings and JS syntax).

---

### [2026-11-22] Progress #14: Site Plan Exact Coordinate Pins, Double Unlock Progression & Center Fade In
- **Context & Objective**: Calibrate site plan pins to exact locations from official images, switch denah layouts to high-res architectural renders (`denah-tipe60.jpg` & `denah-tipe110.jpg`), enforce dual-requirement unlock (Site Plan selection + Room customization saved), enhance 360 viewer with idle auto-rotation & angle degrees, and implement center radial fade-in from Ruang Peta to Ruang Rumah.
- **Key Changes Implemented**:
  - **Center Radial Fade In Transition (`is-center-fade-in`)**: Implemented `@keyframes centerFadeIn` expanding outward from center (`scale: 0.68 -> 1`, `clip-path: circle(0%) -> circle(150%)`, blur removal) for transition from Room 03 to Room 04.
  - **High-Res Denah Switcher**: Placed `assets/drive/denah-tipe60.jpg` and `assets/drive/denah-tipe110.jpg`; `selectDenahType()` dynamically toggles between 3-bedroom (Tipe 60/80) and 4-bedroom/3-car (Tipe 110) layouts and displays `#roomInputRow4` accordingly.
  - **Site Plan Exact Coordinate Pins**: Calibrated pin coordinates matching the site plan images for Tokyo (`B.1`–`B.7`), Nagoya (`A.01`–`A.08`, `B.02`–`B.07`), and Osaka (`A.1`–`A.9`) with active pulsing badge styling.
  - **Double Unlock Progression Gate**: Wired `hasSelectedSiteplanLot` and `hasSavedRoomCustomization`; `#btnNextToRoom5` (`Intip Kehidupan Bersama →`) is revealed ONLY when both requirements are fulfilled, with `#navHintLocked` dynamically explaining whichever step remains incomplete.
  - **360° Interior Panorama Enhanced**: Added live compass degree readout (`#panoAngleBadge`), quick angle presets (`Ruang Tamu`, `Kamar Utama`, `Dapur & Tangga`), and idle continuous gentle panning.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #15: Cinematic Center Fade-In with Warm Light Bloom & Multi-Stage Blur Dissipation
- **Context & Objective**: Enhance the Room 03 (Ruang Peta) to Room 04 (Ruang Rumah) transition with ultra-smooth easing, warm golden center light bloom, and multi-stage depth-of-field blur dissipation.
- **Key Changes Implemented**:
  - **Ultra-Smooth Center Radial Fade In**: Replaced basic cubic bezier with a refined luxury easing `cubic-bezier(0.2, 0.9, 0.28, 1)` across 1.25s duration, transitioning scale smoothly from `0.86` to `1` with radial clip-path expansion from `circle(8%)` to `circle(150%)`.
  - **Warm Golden Light Bloom (`#centerLightBloom`)**: Added radial lens bloom element radiating warm amber light (`rgba(255, 248, 225, 0.95)` through `rgba(245, 207, 135, 0.72)`) expanding from `50% 48%` to mimic natural daylight flooding the room upon entrance.
  - **Multi-Stage Photographic Blur & Brightness**: Engineered a 5-step keyframe curve (`20px blur` + `1.75x brightness` + `1.3x saturation` -> `10px blur` -> `3.5px blur` -> `0.8px blur` -> `0px crisp focus`), coupled with golden motes burst (`natureFX.burstMotes`) for seamless visual warmth.
  - **Soft Vignetted Map Exit (`is-exiting-fade`)**: Configured Room 03 exit with smooth scale `1.04` and `14px blur` over 0.85s for gentle cross-dissolve.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #16: Room 04 Compact Addons Grid, Auto-Scroll Section Transitions & Site Plan Confirmation Button
- **Context & Objective**: Refine Room 04 layout and interaction flow per user feedback: compact 2-column addons checklist without text wrapping, interactive navigation pills to jump/scroll to customizer or site plan, explicit site plan lot confirmation button, and auto-scroll transitions after saving.
- **Key Changes Implemented**:
  - **Sleek 2-Column Addons Grid**: Re-architected `.addons-grid` into a clean 2-column layout (`grid-template-columns: repeat(2, 1fr)`) with compact items (38px height, 14px checkboxes, 9.5px font) eliminating vertical clutter and awkward text breaks.
  - **Quick Section Nav Pills (`.room4-nav-pills`)**: Added navigation pills (`#btnJumpCustomizer`, `#btnJumpSiteplan`) above the customizer card with frosted glass style and active green accent for quick jumping between room customization and site plan selection.
  - **Section Auto-Scroll Transitions (`scrollToRoom4Section`)**: Created smooth localized scrolling within `#room-4` (`room4.scrollTo({ top: target.offsetTop - 12, behavior: 'smooth' })`) with focus highlight glow animation (`@keyframes sectionFocusGlow`). Saving room customization automatically smooth-scrolls down to the site plan section.
  - **Explicit Site Plan Save Button (`#btnSaveSiteplan`)**: Integrated `✓ Konfirmasi & Simpan Kavling [ID]` button with active confirmation state and dynamic text update upon lot selection.
  - **Streamlined Dual Progression**: Updated `checkUnlockProgress()` so `#btnNextToRoom5` (`Intip Kehidupan Bersama →`) unlocks once both room customization and site plan lot are explicitly confirmed.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #17: Refined Room 04 Frame Spacing, Full-Width Addons Stack & Navigation Pills Removal
- **Context & Objective**: Clean up Room 04 layout per user feedback: remove navigation pills (`📐 Kustomisasi Ruang` and `🗺️ Pilih Site Plan`), restore a spacious full-width 1-column stack for "Opsi Item Tambahan" to prevent text truncation, and balance inter-frame spacing throughout Room 04.
- **Key Changes Implemented**:
  - **Removed Navigation Pills**: Deleted `.room4-nav-pills` from `index.html` and cleaned up CSS/JS handlers, allowing the natural flow between 360 viewer, specs, customizer, and site plan.
  - **Full-Width Addons List**: Redesigned `.addons-grid` as a clean 1-column stack (`flex-direction: column`) with `min-height: 46px` touch targets; aligned checkbox and full title on the left (`.addon-main`) and styled emerald price pills (`.addon-price`) on the right with zero truncation or awkward line wrapping.
  - **Optimized Inter-Frame Geometry & Spacing**: Calibrated `.room-section.room-rumah-section` with `gap: 18px` and `padding: 4px 16px 56px`, providing clean visual separation between consecutive cards and ample clearance above the bottom navigation controls.
  - **Enhanced Save Button & Card Margins**: Added 8px top margin and 44px touch height to `#btnSaveCustom` and `#btnSaveSiteplan` with tactile press states.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #18: Toned Light Bloom, Room 05 Facility Carousel, 3 Payment Schemes, Drone Finale & Storytelling Landing Page
- **Context & Objective**: Fulfill user requirements across visual softness, interactive facilities, multi-scheme payment simulation, full drone view in Room 07, door closing animation transition, and a complete storytelling landing page with bottom navigation and saved configuration bookmark.
- **Key Changes Implemented**:
  - **Toned Down Fade-In Brightness & Warm Ambient Bloom**: Softened `@keyframes centerFadeIn` brightness from `1.75` to `1.15` and calibrated `.center-light-bloom` with warm amber gradients (`rgba(245, 230, 200, 0.45)`) eliminating eye strain.
  - **Room 05 Interactive Facility Frame & 5-Second Auto-Scroll**: Built multi-image facility slideshow (Clubhouse & Pool, Avenue Gate RFID, Gym & Lounge, Playground & Garden) with auto-scrolling every 5 seconds, active dots, photo counters, and smooth scroll to top upon tapping the facility trigger card.
  - **Room 06 Three Payment Options (Cash Keras, Cash Bertahap, KPR)**: Implemented 3 interactive scheme tabs:
    - *Cash Keras*: Booking fee Rp 5 Juta + pelunasan 1 bulan.
    - *Cash Bertahap (Cash Tempo)*: 12 & 24 bulan, DP 40% (booking fee Rp 5 Juta include ke dalam DP 40%), cicilan 0% developer.
    - *KPR Bank*: DP 30% (slider 10-40%), booking fee Rp 5 Juta, tenor 5-25 tahun slider, bunga 8% anuitas.
  - **Room 07 Aerial Drone Finale**: Upgraded hero frame to `assets/drive/aerial-drone.jpeg` showcasing the entire The Park Townhouse Sukoharjo complex from above.
  - **Door Closing Animation & Exit Sequence (`finishTourAndExit`)**: Added realistic wooden double doors swing-shut sequence (`rotateY(0deg)`), backward camera zoom out to grand gate exterior, poetic farewell, and seamless fade into the Landing Page.
  - **Comprehensive Storytelling Landing Page (`#landingPageView`)**:
    - **Header & Bookmark**: Top brand navbar with golden bookmark icon (`#landingBookmarkBtn`) displaying the user's saved dream configuration drawer, and 360 tour revisit pill.
    - **Bottom Navigation Bar (Rule 5 Compliant)**: 4 destinations with 44x44px touch targets (`Beranda`, `Surat Cinta`, `Site Plan`, `Fasilitas`) with safe-area clearance.
    - **Beranda**: 30-unit modern Japandi catalog, filter chips (Tipe, LT, Range Harga, Posisi), and detailed inventory cards for Nagoya (A.01-B.07), Tokyo (B.1-B.7), Osaka (A.1-A.9).
    - **Surat Cinta**: Poetic, heartwarming open letter from the architectural team emphasizing sanctuary, family peace, and slow living over hard-selling.
    - **Site Plan**: Interactive cluster maps, lot pins, and live statistics.
    - **Fasilitas**: The Park Clubhouse (177,25 m²), Andara Imperial Super App interactive smartphone demo (Smart Lock, QR Tamu, Booking, IPL, SOS), and Andara Manajemen Hospitality.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #19: Surat Cinta Transformation into 99 Keunggulan Deluxe Storytelling Magazine
- **Context & Objective**: Transform the "Surat Cinta" tab from a basic text block into an engaging, interactive magazine layout featuring the official 22-page document *"THE PARK TOWNHOUSE 99 KEUNGGULAN · SUKOHARJO"*.
- **Key Changes Implemented**:
  - **Architectural Prologue Letter**: Rebuilt with official wax seal emblem (`logo-tpt.png`), headline *"Sebuah alamat. Begitu banyak arti."* (18 November 2026), thoughtful slow-living prose, and heartfelt architect signature.
  - **Klaster Philosophy Triptych**: Crafted 3 visual cards highlighting the distinct characters of Nagoya (dekat clubhouse di Jl. Tentara Pelajar), Osaka (koridor Jend. Sudirman), and Tokyo (enclave privat 7 unit).
  - **Interactive 11 Themes & 99 Keunggulan Explorer**:
    - Implemented 11 navigable chips (`01–09 Dekat Kehidupan` through `91–99 Memilih Tenang`) with smooth auto-scroll.
    - Built theme showcase card featuring atmospheric photography banners (`alun-alun.jpg`, `clubhouse.png`, `dalam-6.png`, `gate.png`, `house.jpeg`, `aerial-drone.jpeg`), poetic quote, 9 numbered points per theme (`01.` to `99.`), and previous/next theme pagination.
  - **Tipe Gold vs Diamond Architectural Comparison**: Added interactive switcher between Gold (LB 60–75 m², 3KT/2KM/1+1 Garasi) and Diamond (LB 80–110 m², 4KT/3KM/2+1 Garasi) with architectural floor plan previews (`denah-tipe60.jpg`, `denah-tipe110.jpg`).
  - **Official Nov–Des 2026 Price Matrix**: Created interactive cluster tabs (Nagoya, Tokyo, Osaka) displaying exact inventory breakdowns, Cash Keras, Cash Tempo 12/24 bulan, and Bank KPR estimates.
  - **3 Langkah Bersahaja & WhatsApp Direct Consultation**: Framed steps (*"Bicarakan Pilihan"*, *"Lihat dan Pahami"*, *"Tentukan Langkah"*) and direct WhatsApp link to Mr. Andara (0882-0073-92379) at Marketing Gallery.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #20: Full Emoji Removal & Dynamic Cumulative 99 Keunggulan Counter Progression
- **Context & Objective**: Eliminate all decorative emojis across facilities, apps, hints, and navigation, and replace the static step counter with a dynamic cumulative `x/99` keunggulan progression reflecting real architectural points unlocked at each stage (e.g., jumping by 22 points in Room 4).
- **Key Changes Implemented**:
  - **Zero Emoji Policy**: Replaced all emojis across Room 05 facility chips, Super App phone mockups, bottom navigation tabs, bookmark drawers, and hint tags with clean, bespoke inline SVG vector icons and crisp typography.
  - **Dynamic Cumulative 99 Keunggulan Counter (`setKeunggulanCount`, `animateKeunggulanCounter`)**:
    - Room 01: 3/99 (Prolog & Nilai Perdana)
    - Room 02: 12/99 (+9 poin Karakter 3 Klaster)
    - Room 03: 21/99 (+9 poin Akses Pusat Sukoharjo & Layanan)
    - Room 04: 43/99 (+22 poin Desain Japandi & Tata Ruang)
    - Room 04 Kustomisasi & Kavling: 49/99 & 55/99 (+6 poin Fleksibilitas & SHM)
    - Room 05: 73/99 (+18 poin Clubhouse & Rekreasi) & up to 85/99 on facility tap
    - Room 06: 90/99 (+11 poin 3 Skema Pembayaran & Legalitas) & up to 94/99 on scheme change
    - Room 07: 99/99 (Semua 99 Keunggulan Terbuka Penuh)
  - **Smooth Number Rolling Animation & Golden Glow Pulse**: Built cubic easing number counter animation on `#cardsCountLabel` with pulse glow (`@keyframes pillGlowPulse`).
  - **Floating Notification Toast (`#keunggulanFloatingToast`)**: Displays sleek toasts (`+22 Keunggulan (Desain Japandi & Tata Ruang 22 Poin)`) whenever new points unlock.
  - **Comprehensive Unlocked Modal**: Tapping `#openCardsModalBtn` opens an interactive modal with live progress percentage, list of unlocked items from the official document, and a shortcut to the full Surat Cinta magazine.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #21: Luminous Japandi White Palette, 4K Atmosphere Showcase & Dedicated Product Cards
- **Context & Objective**: Transform the post-configuration landing page (`#landingPageView`) into an elegant, luminous Japandi white/off-white background (`#fbfaf7`), strictly preserving the brand color palette (deep forest green `#16241c`, sand/gold `#b39255`, emerald `#2e7d32`), adding a 4K Atmosphere & Video Showcase, dedicated luxury Product Cards, authentic photo gallery, and floor plan preview modal.
- **Key Changes Implemented**:
  - **Luminous Japandi White Color Palette**:
    - Replaced all dark landing backgrounds with clean `#fbfaf7` (was `#0e1712`).
    - Styled all cards (`.landing-video-card`, `.product-card-item`, `.catalog-filters-card`, `.cluster-showcase-card`, `.unit-inventory-card`, `.surat-hero-card`, `.theme-showcase-box`, `.siteplan-page-card`, `.facility-showcase-box`, `.hospitality-showcase-box`, `.estate-footer-card`, `.saved-config-drawer`) with crisp white `#ffffff` surfaces, warm borders (`#e8e2d5` / `#e0d8c7`), and subtle elevation shadows (`0 4px 18px rgba(22, 36, 28, 0.05)`).
    - Preserved high WCAG text contrast with deep forest green `#16241c` headings, charcoal `#2c3830` body copy, warm sand/gold `#b39255` badges/prices, and rich emerald `#2e7d32` status chips.
  - **Cinematic 4K Atmosphere Showcase (`#landingVideoCard`)**:
    - Built responsive 16:9 interactive video viewport (`#videoViewportFrame`) with scene switcher: Scene 01 (Peta Drone Kawasan), Scene 02 (Avenue Grand Gate), Scene 03 (Fasad Senja Japandi), Scene 04 (Interior Hangat), Scene 05 (Clubhouse & Pool).
    - Added play/pause toggle (`toggleLandingVideoPlay`) with automated 5-second scene rotation and live status pills.
  - **Dedicated Luxury Product Cards (`#productShowcaseSection`)**:
    - Implemented 3 bespoke cards:
      - *Tipe Gold (Nagoya)*: LB 75 m² / LT 60–63 m², 3 KT, 2 KM, 1+1 Garasi, Cash Keras Rp 650 Jt, Cash Tempo 24 bln Rp 30,5 jt/bln, KPR Rp 4,2 jt/bln.
      - *Tipe Diamond (Tokyo)*: LB 80 m² / LT 80 m², 3–4 KT, 2–3 KM, 1+1 Garasi, Cash Keras Rp 679 Jt, Cash Tempo 24 bln Rp 31,9 jt/bln, KPR Rp 4,4 jt/bln.
      - *Tipe Royal Diamond (Osaka)*: LB 110 m² / LT 90–125 m², 4 KT, 3 KM, 2+1 Garasi (muat 3 mobil), Cash Keras Rp 895 Jt, Cash Tempo 24 bln Rp 42,1 jt/bln, KPR Rp 5,8 jt/bln.
    - Each card features direct order actions and "Lihat Denah" previews.
  - **Architectural Floor Plan Preview Modal (`#denahSpecModal`)**:
    - Added high-resolution interactive floor plan modal displaying official blueprints (`denah-tipe60.jpg`, `denah-tipe110.jpg`) with architectural room dimensions and instant unit reservation CTA.
  - **Authentic Estate Photography Gallery (`#visualGallerySection`)**:
    - Curated 6 real-estate photography tiles showcasing aerial drone angles, grand gate security, clubhouse, open-plan living rooms, master bedrooms, and Sukoharjo city proximity.
  - **Mandatory Bottom Bar Navigation Update**:
    - Re-styled fixed Bottom Navigation Bar to crisp white `#ffffff` with `#e8e2d5` border-top, keeping full Rule 5 compliance (`calc(68px + env(safe-area-inset-bottom))` clearance and 44x44px touch targets).
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #22: Comprehensive Official Beranda Homepage Architecture & Room 05 Chip Hygiene
- **Context & Objective**: Fulfill user request #10 by reconstructing `#panelBeranda` to precisely match the official The Park Townhouse website structure with all 17 interactive sections, Leaflet interactive map with POIs, Master Plan lot inspector, live investment ROI simulator, dynamic KPR calculator, and eliminating the horizontal overflow in Room 05 facility chips.
- **Key Changes Implemented**:
  - **Room 05 Facility Chips Fix**:
    - Updated `.facility-chips-grid` to `grid-template-columns: repeat(2, minmax(0, 1fr))` with `gap: 6px`.
    - Set `.facility-chip` to `min-width: 0; width: 100%; box-sizing: border-box; overflow: hidden; justify-content: flex-start; gap: 5px; padding: 6px 7px`.
    - Set `.facility-chip .f-name` to `flex: 1; min-width: 0; text-overflow: ellipsis; white-space: nowrap; font-size: 10px`.
    - Set `.facility-chip .f-count` to `font-size: 8px; flex-shrink: 0; margin-left: auto; padding: 1px 4px`.
    - Fully resolved the right-edge cutoffs on narrow mobile screens (Image 2).
  - **Official Beranda Homepage Architecture (17 Full Sections)**:
    1. *Running Marquee Ticker Bar*: `PRESALE EXCLUSIVE • PROMO CASH KERAS DISKON MAKSIMAL • BOOKING RP 5 JUTA • HANYA 30 UNIT • SHM PECAH SEMPURNA (Nagoya)`.
    2. *Hero Presale Header*: `PRESALE EXCLUSIVE · 14 JULI 2026`, Japanese subtitle `「和モダン • 贅沢な暮らし」`, 4 metric badges (Rp 400 Jt, 30 Unit, 177 m², ± 100 m), and compact 16:9 atmosphere showcase with play/pause and 5 scenes.
    3. *Nilai Lebih Investasi*: 4 pillar cards (30 Unit, 88 Keunggulan, 18% Capital Gain, Booking 5 Jt).
    4. *Lokasi & Radius (Interactive Leaflet Map & 17 POIs)*: `#berandaLeafletMap` with cluster tabs (Nagoya, Osaka, Tokyo), 8 category filter pills (Semua, Olahraga, Ibadah, Pendidikan, Kesehatan, Pemerintahan, Rekreasi, Belanja), interactive POI list with distance tags and click-to-flyTo, plus Google Maps & 88 Alasan link actions.
    5. *Master Plan Interaktif*: Cluster selector tabs, lot status filters (Semua 9, Tersedia 9, Booking 0, Terjual 0), compass `UTARA`, interactive lots A.01–A.09, and dynamic lot inspector drawer.
    6. *Hidup Lebih Nyaman*: 4 feature cards (ROW 7m, One Gate RFID, CCTV 24H, RTH) + E-Brochure PDF download.
    7. *Clubhouse & Andara Imperial Super App*: Interactive smartphone preview with 6 modules (Smart Lock, QR Tamu, Booking, Tagihan, Lapor, Darurat) and live feedback toast.
    8. *Media Sosial Resmi*: Instagram, TikTok, Facebook, YouTube, and WhatsApp sales links.
    9. *11 Pilar Keunggulan*: 11 cards detailing Japandi design, legalitas SHM, kawasan bebas banjir, capital gain, dsb.
    10. *Simulasi Investasi & Sewa*: Interactive tabs (Tipe 60 The Oasis vs Tipe 80 The Imperial) with live ROI breakdown (Rp 674.655.879 ROI, 135% total, 27.1% p.a., 6.9% yield).
    11. *Tipe Unit (Katalog Hunian)*: Dedicated luxury product cards for Tipe Gold, Tipe Diamond, Tipe Royal Diamond with direct order actions and "Lihat Denah" floor plan modal.
    12. *Fasilitas Premium 6-Grid*: Clubhouse 2 Lantai, Swimming Pool, Gym Center, Mini Golf 9 Hole, Game Station 4K, One Gate Security.
    13. *Semua Tentang The Park Townhouse*: 5 interactive tabs (Tentang Kami, Spesifikasi Material, Progres Lapangan, Cara Pembelian, Promo Presale).
    14. *Kalkulator KPR Interaktif*: Real-time mortgage formula calculation with property price slider, DP % slider, tenor dropdown, and interest rate dropdown.
    15. *Testimoni "Kata Mereka"*: 3 verified buyer testimonials with 5-star ratings.
    16. *Pusat Informasi (FAQ Accordion)*: 5 collapsible Q&A items with category filters (Legalitas, Pembayaran, Fasilitas).
    17. *Final CTA & Bank Partner Badges*: "Kunci Kavling Anda Hari Ini - Booking Rp 5 Juta" with Bank Mandiri, BCA, BRI, BNI, BTN Syariah, BSI badges and Estate Footer.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #23: Interactive "Buka Pintu" Trigger Before Opening Sequence
- **Context & Objective**: Implement an interactive "Buka Pintu" (Open Door) button at the start of the opening sequence. Instead of playing the opening door animation automatically on load, pause in a standby state (`waiting`) with closed double wooden doors and a prominent golden CTA button, animating only when the user taps it.
- **Key Changes Implemented**:
  - **Interactive Button Markup (`index.html`)**: Added `#btnOpenDoor` with custom architectural door vector icon, "Buka Pintu" text, and directional arrow.
  - **Standby & Pulse Styling (`styles.css`)**:
    - Created `.btn-open-door` with warm champagne gradient, subtle border, and `@keyframes pulseOpenDoor` breathing glow.
    - Updated `[data-stage='waiting']` selectors for `.opening-brand`, `.door-portal-wrap`, and `.opening-caption` so the entrance foyer is visible while awaiting interaction.
    - Added auto-hide transitions on `.btn-open-door.is-hidden` when opening commences.
  - **Animation Orchestration (`app.js`)**:
    - Built `prepareOpeningStandby()` to hold the opening overlay in waiting mode with gentle ambient dust.
    - Built `startDoorOpeningSequence()` to trigger spark bursts, warm seam glow, and perspective door swinging upon button tap.
    - Wired `#replayOpeningBtn` to re-enter standby state, allowing replay of the interactive door opening experience.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #24: Scope Breakdown-Row Typography & Fix Room 06 Contrast
- **Context & Objective**: Resolve text visibility bug in Room 06 (Ruang Hitung) shown in user screenshot `media_1795321881955_f6837185.png`, where `Booking Fee (Tanda Jadi)` and `Pelunasan (Bulan ke-1)` rows appeared dark gray and their values (`Rp 5.000.000`, `Rp 645.000.000`) were rendered dark green on dark green background, making them invisible.
- **Root Cause**:
  - The generic `.breakdown-row` selector introduced for the white Beranda investment calculator on line 7322 (`color: #425047; border-bottom: 1px dashed #e8e2d5;` and `.breakdown-row strong { color: #16241c; }`) globally cascaded and overrode the dark-theme Room 06 payment breakdown rows.
- **Key Changes Implemented**:
  - **Scoped Beranda Investment Rows**: Renamed selector to `.invest-breakdown-list .breakdown-row` and `.invest-breakdown-list .breakdown-row strong`, isolating light theme styles strictly to Beranda.
  - **Explicit High-Contrast Room 06 Styling**:
    - Scoped to `.calc-breakdown-list .breakdown-row`: set `color: rgba(243, 239, 230, 0.88)`, `border-bottom: none`.
    - Scoped `.calc-breakdown-list .breakdown-row strong`: set `color: #f3efe6` (clean luminous white) with `font-weight: 600`.
    - Maintained `.calc-breakdown-list .breakdown-row.is-total strong`: set `color: #e5d3af` (warm gold).
    - Preserved `.calc-breakdown-list .breakdown-row.is-highlight strong`: set `color: #81c784` (emerald green).
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #25: Soften Buka Pintu Button Styling & Remove Icons
- **Context & Objective**: Address user feedback on the "Buka Pintu" button (`media_1795322198683_f10c9b96.png`) to eliminate excessive light/halo glow and remove icons/arrows, displaying solely the clean text "Buka Pintu".
- **Key Changes Implemented**:
  - **Removed All Icons (`index.html`)**: Deleted door icon SVG and directional arrow `→`, leaving clean `<button class="btn-open-door"><span>Buka Pintu</span></button>`.
  - **Soft Natural Lighting (`styles.css`)**:
    - Removed `@keyframes pulseOpenDoor` and wide colored box-shadow halo.
    - Set soft, understated natural shadow (`0 3px 12px rgba(0, 0, 0, 0.22)`) with a warm matte Japandi sand palette (`#d8c6a2` default, `#dfceab` hover).
    - Preserved 44px mobile touch target ergonomics and subtle active click feedback.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #26: Align Room 01 Headline Typography with Room 02 Room-Title Style
- **Context & Objective**: Match the typography style of "Ada rumah. Ada rasa pulang." in Room 01 (`media_1795322341695_b6026304.png`) to the exact style of "Pagi seperti apa yang ingin Anda bangun?" (`.room-title`).
- **Key Changes Implemented**:
  - **Typography Alignment (`styles.css` & `index.html`)**:
    - Changed `.hero-headline` font size from `36px` to `24px`.
    - Set `line-height` to `1.14` and `margin-bottom: 8px` (matching `.room-title`).
    - Removed custom `-0.01em` letter spacing to preserve natural serif rendering.
    - Added `.room-title` class to `<h1 class="room-title hero-headline">` in Room 01.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #27: Visual Overlay Stacking, Dark Navbar, Surat Cinta Scroll Fix, and Real Interactive Siteplan
- **Context & Objective**: Address comprehensive user design & interaction feedback:
  1. Room 05: Remove "2 Foto" badges and auto-rotate hint caption; clean up visual overlay layout (`Clubhouse di Nagoya` + `177,25 m² · Tanpa Membership Terpisah`).
  2. Room 06 & Room 05 Visual Overlay Collision (`media_1795323251633_111b183d.jpg`): Fix horizontal tag/sub collision by switching `.room-visual-overlay` to vertical column stack.
  3. Beranda Hero: Remove Japanese text `「和モダン • 贅沢な暮らし」`.
  4. Beranda Video Showcase: Remove `SINEMA KAWASAN · 4K ATMOSPHERE` badge and `Jeda Sinema (5 dtk)` status text; fix video toggle error.
  5. Surat Cinta Theme 11 Error (`media_1795323445372_98d132be.jpg`): Replace viewport-displacing `scrollIntoView` with contained `scroller.scrollTo`, preventing mobile horizontal jumps when clicking theme chips.
  6. Landing Navbar: Remove `Tur 360` button and style navbar with opening background (`#16241c`) with matching gold/cream typography and bookmark button.
  7. Beranda Lokasi & Radius: Upgrade Leaflet map with concentric radar circles (1 km, 2.5 km) and updated 99 Keunggulan copy.
  8. Beranda Master Plan: Replace generic 3x3 box grid with the real interactive site plan from Room 04 (`siteplan-map-container`, dynamic clickable lot markers, lot quick pills, full inspector card, and cluster metrics).
- **Key Changes Implemented**:
  - **`index.html`**:
    - Cleaned Room 05 chips and removed all `<span class="f-count">2 Foto</span>` and `.facility-hint-tag`.
    - Removed `btn-tour-pill` from `.landing-navbar`.
    - Removed `.eyebrow-jp` and video showcase badges.
    - Updated copy from 88 to 99 Keunggulan (`99 Alasan Lokasi Ini Sempurna`).
    - Replaced `#secMasterPlan` layout with Room 04 site plan architecture.
  - **`styles.css`**:
    - Restructured `.room-visual-overlay` to `display: flex; flex-direction: column; justify-content: flex-end; align-items: flex-start; gap: 6px;` with subtle text shadow.
    - Styled `.landing-navbar` in dark forest green `#16241c` with gold accents and border `rgba(229, 211, 175, 0.2)`.
    - Added global viewport containment (`overflow-x: hidden` / `max-width: 100%`) against mobile horizontal shifting.
  - **`app.js`**:
    - Replaced `c.scrollIntoView` in `renderSuratTheme` and `switchLandingVideoScene` with container-isolated `scroller.scrollTo`.
    - Sanitized `toggleLandingVideoPlay` to run cleanly without referencing deleted DOM nodes.
    - Added concentric radar circles (1 km, 2.5 km) to `initBerandaLeafletMap`.
    - Implemented `renderBerandaMasterplanSiteplan`, `switchBerandaLotCluster`, and `selectBerandaLot` linked to `SITEPLAN_DATA`.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #28: Surat Cinta Mobile Reflow & Deluxe Interactive Payment Calculator
- **Context & Objective**: Fulfill user request on the Surat Cinta magazine page:
  1. Reflow layout according to `/antislop-layoutmobile`: fluid typography (`clamp()`), stack 3-column cluster triptych grid on mobile, ensure min 44x44px touch targets on all interactive selectors, and apply bottom safe area clearance (`calc(var(--bottom-bar-height) + env(safe-area-inset-bottom))`) so no content is obscured behind the Mobile Bottom Bar.
  2. Implement the deluxe interactive **Kalkulator Pembayaran** at the bottom of Surat Cinta:
     - 30 unit selector across Nagoya, Osaka, and Tokyo (`B.02 — 63 m² (nagoya)`, etc.).
     - Launch stage selector (`Pra-Launch`, `Soft-Launch`, `Grand-Launch`).
     - Payment scheme selector (`Cash Keras`, `Cash Bertahap 12 Bulan`, `Cash Bertahap 24 Bulan`, `KPR Bank Mitra`).
     - Conditional KPR sliders (Tenor 5–25 years, Interest rate 5–11% p.a).
     - Live calculations: Harga Jual, Booking Fee (Rp 5 Juta mengurangi DP), DP 40%/30%, DP Netto Disetor, Sisa Dibiayai, Total Pembayaran Unit.
     - Milestone timeline (DP H+7/H+14, Sisa Bayar H+30/cicilan/akad, BAST serah terima).
     - Dual CTA buttons: `[Pesan Unit Ini]` and `[Pilih Kavling]`.
     - Additional costs breakdown (Di Luar Harga Jual): PPN 11%, BPHTB 5% (with Sukoharjo NPOPTKP Rp 60 Jt deduction), Notaris & Balik Nama Rp 15 Jt, Total Tambahan, and Estimasi Total Keseluruhan.
     - 4-Scheme dynamic comparison cards for the selected unit and stage.
- **Key Changes Implemented**:
  - **`index.html`**:
    - Added `#sectionKalkulatorPembayaran` and `.surat-calc-container` with complete semantic parameter controls, calculation results, additional costs breakdown, and comparison cards.
  - **`styles.css`**:
    - Added mobile-first reflow rules for Surat Cinta (`.surat-magazine-container`, `.cluster-triptych-card`, `.surat-hero-card`).
    - Styled `.surat-calc-container` with clean Japandi luxury aesthetics, high-contrast typography, 44px minimum tap targets, fluid grid stacking, and bottom bar clearance.
  - **`app.js`**:
    - Defined `SURAT_CALC_UNITS` (30 units with base pricing).
    - Implemented `recalculateSuratPayment()`, `setSuratCalcStage()`, `setSuratCalcScheme()`, `onSuratKprSliderChange()`, and `orderSuratCalculatedUnit()`.
    - Integrated automatic calculation initialization on tab activation and page load.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #29: Website Content Realignment to Surat Cinta Storytelling Tone
- **Context & Objective**: Transform all content across the website (corresponding to `theparktownhouse.com`) from aggressive, pushy sales copy ("Diskon Maksimal", "Kunci Kavling Sekarang", "Promo Terbatas") into warm, reflective, narrative storytelling inspired by the *Surat Cinta* voice ("Sebuah alamat, begitu banyak arti", "Ruang untuk meletakkan lelah", "Menemukan ritme yang sesuai").
- **Key Changes Implemented**:
  - **Marquee Ticker (`index.html`)**: Replaced hard-selling promo text with a warm, story-driven manifesto: *"SEBUAH ALAMAT • BEGITU BANYAK ARTI • 30 KELUARGA TERPILIH DALAM KETENANGAN JAPANDI MODERN • KORIDOR EMAS SUKOHARJO • RUANG UNTUK PULANG DAN MELETAKKAN LELAH • SHM PECAH SEMPURNA • DUA LANTAI DENGAN GARASI DALAM • FASILITAS BERSAMA TANPA BIAYA TERPISAH •"*.
  - **Hero & Philosophy**: Subtitle re-anchored to the core human need: *"Barangkali rumah yang Anda cari bukan yang paling banyak menarik perhatian, melainkan ruang untuk meletakkan lelah, membesarkan tawa bersama orang terdekat, dan menyambut hari dengan ritme yang lebih tertata."* Metric cells renamed to *"Keluarga Bertetangga"* and *"Clubhouse Bersama"*.
  - **Master Plan & Kenyamanan**: Section headers rewritten to invite exploration (*"Temukan Ritme Klaster yang Sesuai"*, *"Ketenangan yang Mengalir di Setiap Sudut"*).
  - **Jaminan & Perlindungan**: Renamed the 5th transparency tab from "Promo Presale" to "Jaminan Kenyamanan", outlining honest handover standards (SHM, kanopi carport, smart lock, water supply).
  - **Catatan Perjalanan Menuju Pulang**: Replaced sales testimonials with authentic, heartfelt resident reflections on safety, fresh air, low-density peace, and split SHM title certainty.
  - **Final CTA Banner**: Transformed from high-pressure urgency into a thoughtful invitation: *"Menemukan Rumah yang Terasa Tepat untuk Dijalani: Membeli rumah adalah keputusan sakral keluarga. Anda tidak harus merasa terdesak..."* with gentle button *"Mulai Percakapan dengan Mr. Andara"*.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #30: Deluxe Master Plan UI & High-Contrast Japandi Site Plan Polish
- **Context & Objective**: Address user complaint ("kenapa jelek" in `media_1795325770551_cd28f273.jpg`) regarding washed-out and unstyled elements in the Beranda Master Plan section (`#secMasterPlan`).
- **Root Cause**:
  - `.kavling-pill-btn`, `.kavling-detail-card`, and `.siteplan-stats-grid` originally inherited dark-theme rules (`color: rgba(243, 239, 230, 0.85)` and `color: #ffffff`) designed for Room 04, rendering unreadable pale text and invisible lot titles on Beranda's white card background.
  - `.kavling-specs-grid` and `.kavling-spec-cell` lacked CSS definitions, collapsing lot specifications into unformatted, stacked plain text lines.
  - The lot reservation CTA button rendered as a pale beige pill without proper luxury styling.
- **Key Changes Implemented**:
  - **High-Contrast Scoped Styling (`#secMasterPlan` in `styles.css`)**:
    - Re-engineered `#secMasterPlan .kavling-pill-btn` with crisp `#16241c` text, `#fbfaf7` background, and `1.5px solid #dcd4c3` borders (min 44x44px touch targets). Active pill features solid `#16241c` background with bold white text.
    - Implemented `.kavling-specs-grid` as an elegant 2-column card grid with `#ffffff` backgrounds, subtle borders, high-contrast dark forest green values (`#16241c`), and rich gold price accents (`#936e28`).
    - Styled `#secMasterPlan .kavling-title` with serif typography in dark `#16241c`, making selected lot names crystal clear.
    - Replaced pale beige button with deluxe full-width `.btn-order-kavling` in deep forest green `#16241c` with white typography, smooth hover elevation, and directional arrow.
    - Re-styled `#secMasterPlan .siteplan-stats-grid` with warm off-white `#fbfaf7` container, crisp borders, uppercase labels, and dark `#16241c` figures replacing the muddy gray background.
    - Added floating gold UTARA compass badge over `#berandaSiteplanMapContainer`.
  - **Dynamic Lot Selection & Status Handlers (`app.js`)**:
    - Updated `selectBerandaLot` to apply semantic status classes (`status-available`, `status-booked`, `status-sold`).
    - Enhanced `orderInspectedLot` to pass dynamic lot prices accurately to `openOrderModal`.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #31: Deluxe Layout Architecture for Katalog Produk Utama & Fasilitas Kawasan
- **Context & Objective**: Refactor and polish the UI layout for **KATALOG PRODUK UTAMA** (Pilihan Tipe Produk Hunian: Gold, Diamond, Royal Diamond) and **FASILITAS KAWASAN** (Fasilitas Eksklusif Penghuni: Clubhouse, Infinity Pool, Gym, Mini Golf, Game Station, One Gate Security).
- **Key Changes Implemented**:
  - **Katalog Produk Utama (`.product-showcase-section`, `.product-card-item`)**:
    - Structured bespoke product cards with status chips (`Ready & Indent`, `Eksklusif Intim`, `Grand Luxury`) and cluster tags.
    - Linked high-resolution authentic local renders (`house.jpeg`, `dalam-6.png`, `housee.jpeg`) with 16:9 ratio and frosted dimensional tags (`LB 75 m² · LT 60–63 m²`, etc.).
    - Built a structured 4-item specification grid (`.product-features-row`) with distinct tiles for Kamar Tidur, Kamar Mandi, Garasi (1+1 to 3 mobil), and 2 Lantai.
    - Styled dedicated financial breakdown boxes (`.product-pricing-box`) highlighting bold gold Cash Keras prices (`#936e28`, font-size 18px), Cash Tempo 24 bulan, and Bank KPR estimates.
    - Added dual tactile CTAs: secondary outline `[Lihat Denah ↗]` and rich forest green `[Pesan Unit →]`.
  - **Fasilitas Kawasan (`.facilities-six-grid`, `.facility-six-card`)**:
    - Re-architected 6-item facility grid into a clean, responsive 2-column layout (collapsing cleanly on narrow viewports with zero horizontal overflow).
    - Linked real assets for all 6 amenities (`clubhouse.png`, `clubhousee.png`, `room-bersama.jpg`, `housee.jpeg`, `dalam-12.png`, `gate.png`).
    - Added floating category badges (`.f-six-tag`) and numbered serial tags (`01` to `06`), paired with crisp typography and subtle card lift on hover.
  - **Modal & Consultation Handlers (`app.js`)**:
    - Defined `openDenahSpecModal(typeTitle, imgPath)` to dynamically populate architectural blueprint modals (`denah-tipe60.jpg`, `denah-tipe80.jpg`, `denah-tipe110.jpg`).
    - Defined `openOrderModal(clusterOrType, lotCode, price)` to initiate direct WhatsApp VIP consultations with pre-populated unit and pricing data.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #32: Condensed Storytelling Prologue in Surat untuk Calon Penghuni
- **Context & Objective**: Condense the prologue letter in the Surat Cinta section per user request ("jangan terlalu panjang, ringkas aja"), removing wall-of-text fatigue while preserving its heartfelt poetic resonance and warm Japandi architectural essence.
- **Key Changes Implemented**:
  - **Distilled 2-Paragraph Structure (`index.html`)**:
    - Retained the salutation *"Untuk Anda yang ingin menemukan tempat pulang"*.
    - Consolidated paragraph 1 into a concise human-centric reflection on finding peace and order in daily life (*"Barangkali rumah yang Anda inginkan sederhana: ruang untuk meletakkan lelah, berkumpul bersama orang terdekat, dan lingkungan yang membuat keseharian mengalir tenang"*).
    - Preserved the core pullquote: *"Semoga Anda menemukan bukan hanya rumah yang menarik untuk dilihat, tetapi rumah yang terasa tepat untuk dijalani."*
    - Consolidated paragraph 2 into a focused summary of Japandi two-story architecture, enclosed garage, and the 3 distinct cluster characters (Nagoya near clubhouse, Osaka city corridor, Tokyo private serenity).
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #33: Deluxe Visual Overhaul for 3 Klaster Triptych Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Upgrade the 3 Cluster Triptych philosophy cards in Surat Cinta into an interactive visual showcase per user request.
- **Key Changes Implemented**:
  - **Visual Header & Local Assets (`index.html`)**:
    - Embedded dedicated photograph headers for each cluster: Nagoya ([clubhouse.png](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/assets/drive/clubhouse.png)), Osaka ([housee.jpeg](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/assets/drive/housee.jpeg)), and Tokyo ([dalam-6.png](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/assets/drive/dalam-6.png)).
    - Added floating luxury tag badges (`KLASTER 01`, `KLASTER 02`, `KLASTER 03`) and building area tags (`LB 75–80 m²`, `LB 110 m²`, `LB 80 m²`).
  - **Semantic Hierarchy & Badges (`styles.css`)**:
    - Created high-contrast unit availability pills: `14 Unit Tersedia` (emerald), `9 Unit Eksklusif` (purple/gold), and `7 Unit Terbatas` (amber).
    - Styled cluster titles in serif `#16241c` with warm description copy.
    - Added location/character tags (`Jl. Tentara Pelajar · Clubhouse`, `Koridor Jl. Jend. Sudirman`, `Zen Enclave · 7 Unit Privat`) and direct interactive link buttons `[Peta Kawasan →]` switching the site plan view seamlessly to that cluster.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #34: Alignment of Opening, Visual Overlays, Navbar, and Master Plan with Ruang 4/7 Architecture
- **Context & Objective**: Address the 6 visual refinement requests:
  1. Soften door button glow and eliminate symbols on 'Buka Pintu'.
  2. Synchronize typography of 'Ada rumah. Ada rasa pulang.' with Room 2 title style.
  3. Clean stacked layout for Room 5 and Room 6 visual tags to eliminate horizontal text overlap.
  4. Match navbar background with opening theme (#0c2318) and ensure no Tur 360 button.
  5. Harmonize Beranda Leaflet map coordinates and radar circles with Ruang 3 (Ruang Peta) and enforce 99 Keunggulan.
  6. Re-engineer Beranda Master Plan (#secMasterPlan) into the exact elegant architecture of Ruang 4/7 (4-column pill grid, vertical specs card, champagne pill CTA, top & bottom stats).
- **Key Changes Implemented**:
  - **Tombol Buka Pintu (styles.css, index.html)**: Removed pseudo-elements, dimmed box-shadow to 0 2px 8px rgba(0,0,0,0.18), confirmed text is strictly 'Buka Pintu'.
  - **Room 1 Typography (index.html)**: Removed overriding .hero-headline class so 'Ada rumah. Ada rasa pulang.' renders identically to .room-title in Cormorant Garamond serif.
  - **Visual Overlays (styles.css)**: Enforced column flex direction, tag pill isolation, and distinct sub-label margins for Room 5 and Room 6.
  - **Header Navbar (styles.css, index.html)**: Set .landing-navbar background to #0c2318 (deep forest) and verified absence of Tur 360 button.
  - **Lokasi & Radius (pp.js)**: Aligned map center to SUKOHARJO_CENTER [-7.6833, 110.8405] and configured radar rings.
  - **Beranda Site Plan (index.html, styles.css, pp.js)**: Replaced chunky boxes with the bespoke 4-column pill grid, clean vertical lot specs, and champagne action button matching Ruang 4/7.
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #35: Concentric Group Circles (Circle 1–3) Implementation on Interactive Maps
- **Context & Objective**: Group map destinations into 3 concentric distance tiers (Circle 1–3) per user request:
  1. Circle 1: Radius Inti (≤ 1.0 km) · Jalan Kaki & Aktivitas Harian.
  2. Circle 2: Radius Urban (1.0–2.5 km) · Pusat Layanan Kota & RSUD.
  3. Circle 3: Radius Regional (2.5–4.5 km) · Sentra Solo Baru, Stasiun & Tol.
- **Key Changes Implemented**:
  - **Leaflet Concentric Radar Rings (pp.js)**:
    - Placed 3 distinct concentric radar circles on both Beranda map and Ruang 3 map with high-visibility styling: Gold for Circle 1, Emerald Green for Circle 2, and Forest/Teal for Circle 3, each bound with informative tooltips.
  - **Interactive Circle Region Filter Bar (index.html, styles.css, pp.js)**:
    - Added dedicated filter tabs for Semua Lingkar, Circle 1 (≤ 1.0 km), Circle 2 (1.0–2.5 km), and Circle 3 (2.5–4.5 km).
    - Integrated smooth camera fly-to animations and dynamic ring opacity/border-weight emphasis upon selecting any circle tier.
  - **POI Classification & Badges (pp.js, styles.css)**:
    - Categorized all POIs into their respective circle tiers and added regional destination landmarks for Circle 3 (Stasiun Kereta Sukoharjo, The Park Mall Solo Baru, Akses Tol).
    - Rendered high-contrast semantic .poi-circle-chip badges (c1, c2, c3) on every POI card and colored map circle markers to match their respective circle tier.
  - **Floating Map Legend (index.html, styles.css)**:
    - Updated map overlay legend with dot badges for Pusat Kawasan, Circle 1 (1.0 km), Circle 2 (2.5 km), and Circle 3 (4.5 km).
- **Status**: Completed & Verified.

---

### [2026-11-22] Progress #36: Video Carousel below Navbar, Leaflet Radius Analysis & Authentic Osaka Wedge Siteplan
- **Context & Objective**:
  1. Position cinematic carousel directly beneath navbar with initial display 'assets/drive/dalam-6.png' and 5s auto-rotation.
  2. Implement 'Analisis Radius Aktif' component & OpenStreetMap Leaflet map matching user specification (Image 1 & Image 6).
  3. Enlarge navbar branding logo to 38px and make bookmark button frameless.
  4. Replace Osaka siteplan with 7-lot triangular wedge geometry (B.1–B.7) per Image 10.
- **Key Changes Implemented**:
  - **Video Carousel (index.html, styles.css, app.js)**:
    - Moved .landing-video-card to the top of #panelBeranda directly beneath navbar/marquee ticker.
    - Set initial displayed frame to 'assets/drive/dalam-6.png' (Scene 01 · Interior Hangat Bersahaja).
    - Enabled automatic scene progression interval of 5000ms after initial 500ms delay.
  - **Navbar Refinement (styles.css)**:
    - Enlarged .landing-logo from 28px to 38px for prominent visual brand identity.
    - Made .landing-bookmark-btn completely frameless (transparent background, zero border/shadow) with active gold bookmark icon.
  - **Analisis Radius Aktif & Leaflet Map (index.html, styles.css, app.js)**:
    - Integrated 'Analisis Radius Aktif' header, dynamic active radius badge (default 3 km), and facilities headline (e.g. '4 dari 6 fasilitas').
    - Added radius pills (500 m, 1 km, 3 km, 5 km, 10 km, 25 km) with flyTo camera zooms.
    - Added cluster focus pills (Semua, Nagoya, Osaka, Tokyo).
    - Replaced tiles with OpenStreetMap layer, top-right zoom control (+/-), center home badge with pulse animation, cluster pill badges (Osaka Gold, Nagoya Diamond, Tokyo Emerald), and facility pill badges (RSUD, SMAN 1, Alun-Alun, Stasiun).
  - **Authentic Osaka Triangular Wedge Siteplan (app.js, assets/drive/)**:
    - Replaced Osaka siteplan with authentic clean triangular wedge asset 'assets/drive/siteplan-osaka.jpg'.
    - Configured 7 lots (B.1–B.7) strictly aligned with the triangular wedge geometry from user Image 10.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #37: Conditional Mobile Bottom Navigation Bar (Display Only After Config Saved)
- **Context & Objective**: Display the mobile bottom navigation bar (.landing-bottom-bar) ONLY after the user saves their house/room configuration.
- **Key Changes Implemented**:
  - **Styles (styles.css)**:
    - Set .landing-bottom-bar default state to 'display: none;', opacity: 0, and translateY(100%).
    - Added .landing-bottom-bar.is-visible with 'display: grid !important;', slide-up animation, and full opacity.
    - Adjusted .landing-content-scroll padding to 24px when bottom bar is hidden, dynamically increasing to 'calc(68px + env(safe-area-inset-bottom, 16px))' via .has-saved-config when bottom bar is displayed.
  - **Markup (index.html)**:
    - Added inline 'style="display: none;"' to #landingBottomBar to prevent any layout shift before state initialization.
  - **State Controller (app.js)**:
    - Created checkHasSavedConfiguration() and updateBottomBarVisibility() checking localStorage ('theParkSavedConfig') and session state (window.__hasSavedConfigSession).
    - Added saveCurrentConfigToStorage() syncing unit, lot, pricing, and payment specifications to localStorage.
    - Wired triggers in saveRoomCustomization() (Ruang 4), saveSiteplanChoice() (Ruang 4), openQuickModal('save') (Ruang 7), orderInspectedLot() (Beranda), selectUnitFromLanding(), and initLandingPage().
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #38: Fix Leaflet 403 Access Blocked by Migrating to CARTO Voyager OSM Tiles
- **Context & Objective**: Resolve HTTP 403 Forbidden error on map tiles ("Access blocked: App is not following tile usage policy of OpenStreetMap's tile server") shown in user screenshot.
- **Root Cause**:
  - OpenStreetMap's official server (tile.openstreetmap.org) strictly blocks web/mobile applications and localhost requests that do not adhere to their restricted non-commercial API usage policy.
- **Solution & Implementation**:
  - **Tile Provider Migration (app.js)**:
    - Replaced `https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png` with **CARTO Voyager** (`https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png`).
    - CARTO Voyager uses genuine OpenStreetMap data, allows unrestricted web/app tile requests, loads fast, and has 0% policy block rate.
    - Updated attribution to OpenStreetMap & CARTO.
  - **Layout & Floating Legend Adjustment (index.html, styles.css)**:
    - Moved `.map-floating-legend` to bottom-left (`bottom: 10px; left: 10px;`) to prevent collision with top-right zoom controls (+/-) and facility markers.
    - Embedded the full 'Analisis Radius Aktif' card directly in `#secLokasiRadius`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #39: Calibrate Siteplan Lot Marker Coordinates Across All 3 Clusters
- **Context & Objective**: Align lot overlay markers (.siteplan-lot-marker) with their actual physical footprint in the siteplan illustrations for Nagoya, Osaka, and Tokyo, resolving horizontal pile-up and misaligned pills shown in user images.
- **Key Changes Implemented**:
  - **Nagoya (app.js)**:
    - Shifted Row A (lots A.01–A.09) from horizontal pile (y: 35%) into a clean vertical left column (x: 44.5%, y: 12%–72%).
    - Shifted Row B (lots B.02–B.07) into a vertical right column (x: 62.0%, y: 14%–66.5%) flanking the driveway.
  - **Osaka (app.js)**:
    - Calibrated triangular wedge coordinates: B.1 (44.5%, 26%), B.2 (44.5%, 46%), and B.3 (49.0%, 66%) on the left inward-sloping bank; B.4–B.7 (58.0%, 30%–78%) down the right bank.
  - **Tokyo (app.js)**:
    - Distributed the 7 lots (B.1–B.7) across the single horizontal road row (y: 38%) spanning from x: 13.5% on the left to x: 88.0% on the right, eliminating central cluster pile-up.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #40: Remove Map Watermark & Declutter Ruang 03 Leaflet Markers
- **Context & Objective**: Resolve CARTO Voyager "API KEY REQUIRED - basemaps/apikey" watermark and overlapping markers in `03 / 07 · RUANG PETA` (`parkLeafletMap`) and Beranda (`berandaLeafletMapInstance`).
- **Root Cause**:
  - CARTO Voyager tile service enforced API keys on web referrers, stamping tiles with a diagonal "API KEY REQUIRED" watermark.
  - Markers in Ruang 03 used tightly packed geographic coordinates (< 200m) at low initial zoom (13.5), causing all 9 cluster and facility pills to pile up over the center circle.
- **Key Changes Implemented**:
  - **Tile Provider (app.js)**:
    - Migrated from CARTO Voyager to **Esri World Street Map** (`https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}`), eliminating all watermarks and 403 Forbidden blocks while preserving sharp street and greenery details.
  - **Marker Spatial Distribution & Initial Zoom (app.js)**:
    - Adjusted initial zoom from 13.5 to 14.2 for generous breathing room.
    - Balanced cluster coordinates: Osaka Gold North (-7.6760, 110.8430), Nagoya Diamond East (-7.6835, 110.8480), and Tokyo Emerald West (-7.6830, 110.8350).
    - Spaced facility pins along natural corridors (RSUD, SMAN 1, Alun-Alun, Stasiun, Gelora & Tenis, Jl. Sudirman).
  - **Pill Geometry (app.js, styles.css)**:
    - Reduced marker icon bounds from 110x28 to 95x26 and 90x26 with tighter padding and font sizing for crisp presentation.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #41: Top Autoplay Hero Video Carousel, Scroll-Triggered Navbar & Animated Stat Counters
- **Context & Objective**: Fulfill user requirements for Beranda:
  1. Top cinematic video carousel using authentic videos from Google Drive folder with autoplay, auto-advance, and continuous looping.
  2. Top navbar appears only when the user scrolls down, remaining hidden/seamless when at the top.
  3. Interactive counter animation on key metrics (Rp 400 Jt, 30 Unit, 177 m², ± 100 m) when scrolled into view.
- **Key Changes Implemented**:
  - **Cinematic Top Video Carousel (index.html, styles.css, app.js, assets/videos/)**:
    - Downloaded and curated 4 distinct cinematic MP4 videos from the user's Google Drive folder to `assets/videos/hero_video_[1-4].mp4` (2.5MB–2.9MB).
    - Built `#berandaTopVideoBanner` placed right at the very top of `#panelBeranda`.
    - Integrated multi-segment progress bars (story indicator style) synchronized with video playback (`currentTime / duration`).
    - Configured auto-advance on video `ended` event and infinite looping across all 4 scenes with crossfade transition.
    - Added floating playback controls (Play/Pause, Mute/Unmute, and Next Scene).
  - **Scroll-Triggered Navbar (styles.css, app.js)**:
    - Positioned `.landing-navbar` with `position: absolute`, `transform: translateY(-100%)`, `opacity: 0`, and `pointer-events: none;`.
    - Attached passive scroll listener in `initLandingNavbarScrollTrigger()`; when `scrollTop > 45px`, `.landing-navbar.is-scrolled` slides into view smoothly with glassmorphism backdrop blur.
  - **Dynamic Animated Stat Counters (index.html, styles.css, app.js)**:
    - Embedded `count-up-stat` elements with data targets: `400` (Rp 400 Jt), `30` (30 Unit), `177` (177 m²), and `100` (± 100 m).
    - Created `initMetricsCounterAnimation()` using `IntersectionObserver` to trigger a 1.8s `easeOutCubic` rolling counter animation when the metrics grid enters viewport.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #42: Remove Video Progress Bars & Pause Toggle Buttons
- **Context & Objective**: Clean up video overlay clutter requested by user:
  1. Remove the segmented gold progress bars at the top of the video (`.top-video-progress-row`).
  2. Remove the pause button toggle (`.btn-video-toggle-mini` / `#btnVideoPlayToggle` and `#btnTopVideoPlayPause`).
- **Key Changes Implemented**:
  - **Markup (index.html)**:
    - Removed `#topVideoProgressRow` from `#berandaTopVideoBanner`.
    - Removed `#btnTopVideoPlayPause` from `.top-video-floating-actions`.
    - Removed `.video-head-row` and `#btnVideoPlayToggle` from `#landingVideoCard`.
  - **Styles (styles.css)**:
    - Deleted CSS rules for `.top-video-progress-row`, `.top-progress-track`, `.top-progress-fill`.
    - Deleted CSS rules for `.video-head-row` and `.btn-video-toggle-mini`.
  - **Script (app.js)**:
    - Removed progress bar synchronization logic (`ontimeupdate`, `resetTopProgressBars`) and unused button references.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #43: Transform Prologue Letter into Auto Popup Modal on Surat Cinta Tab
- **Context & Objective**: Display the prologue letter "SURAT UNTUK CALON PENGHUNI" as an automated pop-up modal when the user navigates to the Surat Cinta page, keeping the main page uncluttered with a compact invitation banner to re-open the pop-up anytime.
- **Key Changes Implemented**:
  - **Pop-up Modal Structure (index.html)**:
    - Created `#suratPrologueModal` featuring wax seal header, official document metadata, concise letter body, pullquote, and signature block with close and proceed buttons.
    - Replaced the large static `.surat-hero-card` on `#panelSuratCinta` with `.surat-compact-banner` containing a gold "Buka Surat untuk Calon Penghuni" button.
  - **Modal Styling (styles.css)**:
    - Styled `.surat-modal-backdrop` with dark green glassmorphism blur and smooth entrance scale animation (`.surat-modal-card`).
    - Styled `.surat-compact-banner` and `.btn-open-surat-modal` for seamless inline aesthetics.
  - **Controller Logic (app.js)**:
    - Implemented `openSuratPrologueModal()`, `closeSuratPrologueModal()`, and `handleSuratModalBackdropClick()`.
    - Wired `switchLandingTab('SuratCinta')` to trigger `openSuratPrologueModal()` automatically upon entering the page.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #44: Reposition 99 Keunggulan to Top of Surat Cinta Tab
- **Context & Objective**: Place the interactive 99 Keunggulan section (11 Tema Explorer & Showcase) at the very top of the Surat Cinta page (`#panelSuratCinta`) as requested by the user.
- **Key Changes Implemented**:
  - **Layout Re-ordering (index.html)**:
    - Moved `#section99Keunggulan`, `#themeNavScroller`, and `#themeShowcaseBox` to the top position inside `.surat-magazine-container` above the compact letter banner and cluster triptych grid.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #45: Redesign & Elevate Payment Calculator (`#suratPaymentCalculator`)
- **Context & Objective**: Upgrade layout, color palette, and typography of `<div class="surat-calc-container" id="suratPaymentCalculator">` on the Surat Cinta tab to align with the Japandi Modern luxury brand system.
- **Key Changes Implemented**:
  - **Semantic Layout & Structure (index.html, styles.css)**:
    - Restructured `.surat-calc-container` into a responsive 2-column grid on desktop (`min-width: 992px`) and stacked 1-column on mobile.
    - Positioned Parameter Card (`.surat-calc-params-card`) and Additional Costs Card (`.surat-calc-fees-card`) in Column 1.
    - Positioned Live Result Card (`.surat-calc-result-card`) and 4-Scheme Comparison Matrix (`.surat-calc-compare-card`) in Column 2.
  - **Japandi Modern Luxury Color Palette (styles.css)**:
    - Base cards: `#ffffff` & `#fbfaf7` with subtle warm borders `#e8e2d5` and smooth elevation shadows.
    - Primary accent: Deep Forest Green (`#11332a` / `#194639`) for buttons, active pills, and result hero banner.
    - Luxury accents: Warm Gold (`#dfb96d` / `#b39255`) for highlight callouts, active comparison borders, and badges.
  - **Typography & Font Hierarchy (styles.css)**:
    - Applied `var(--font-serif)` to card headings, primary calculation figure (`.calc-hero-amount`), breakdown totals, and comparison monthly instalments.
    - Applied `var(--font-sans)` to inputs, form labels, pills, and descriptions with proper uppercase kickers and tracking.
  - **Form & Interactive Controls (styles.css)**:
    - Custom-styled `.calc-select` dropdown with bespoke chevron icon.
    - Styled stage pills (`.calc-tab-pill`) and scheme buttons (`.calc-scheme-btn`) ensuring minimum 44px–56px touch targets.
    - Styled KPR slider controls with `#11332a` accent and fixed visibility toggle (`.calc-kpr-controls.is-hidden { display: none !important; }`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #46: Remove Video Floating Action Buttons (Mute & Next Scene)
- **Context & Objective**: Remove the floating playback controls (circular mute toggle and next video scene arrow) from the top video banner as requested by the user.
- **Key Changes Implemented**:
  - **Markup (index.html)**:
    - Removed `.top-video-floating-actions` containing `#btnTopVideoMute` and the next-video advance button from `#berandaTopVideoBanner`.
  - **Styles (styles.css)**:
    - Deleted CSS rules for `.top-video-floating-actions` and `.btn-top-video-action`.
  - **Script (app.js)**:
    - Removed unused `toggleTopHeroVideoMute()` and `toggleTopHeroVideoPlay()` helper functions while preserving automated auto-advance on video end.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #47: Seamless Full-Bleed Video Banner & Flush Running Marquee
- **Context & Objective**: Remove horizontal side margins for the top video and marquee frames, and eliminate vertical gap between the video and the running marquee ticker.
- **Key Changes Implemented**:
  - **Structure & Layout (index.html, styles.css)**:
    - Wrapped `.beranda-top-video-banner` and `.marquee-ticker-bar` inside `.beranda-top-hero-unit`.
    - Applied negative margins (`margin-left: -14px; margin-right: -14px; width: calc(100% + 28px);`) to span edge-to-edge with zero side margins.
    - Set `margin-top: -12px;` so video sits flush at the very top of `.landing-content-scroll`.
    - Set `gap: 0;` and removed border-radius on both video and marquee for a flush, seamless joint with zero gap.
    - Updated `.top-video-info-bar` right constraint to `14px` for balanced caption padding now that floating controls are gone.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #48: Remove Video Scene Badge & Pill Frame (`.top-video-badge`)
- **Context & Objective**: Remove the floating "Sinema 01..04" pill badge and its frame overlay from the video banner as requested by the user.
- **Key Changes Implemented**:
  - **Markup (index.html)**:
    - Removed `.top-video-badge` containing `.video-live-dot` and `#topVideoSceneBadge` from `.top-video-info-bar`.
  - **Styles (styles.css)**:
    - Deleted CSS rules for `.top-video-badge` and `.video-live-dot`.
  - **Script (app.js)**:
    - Removed `#topVideoSceneBadge` reference and update logic in `switchTopHeroVideo()`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #49: Remove Atmosphere Showcase Scene Tag & Selector Buttons
- **Context & Objective**: Remove the green scene title (`#videoSceneTag`: "SCENE 04 · FASAD...") and the bottom selector chip buttons (`.video-scene-selector` `#vSceneBtn[0-4]`) from `#landingVideoCard` as requested by user.
- **Key Changes Implemented**:
  - **Markup (index.html)**:
    - Removed `#videoSceneTag` from `.video-caption-bar`.
    - Removed `.video-scene-selector` containing all 5 scene buttons (`#vSceneBtn0` to `#vSceneBtn4`).
  - **Styles (styles.css)**:
    - Deleted CSS rules for `.video-scene-tag`, `.video-scene-selector`, and `.video-scene-btn`.
  - **Script (app.js)**:
    - Cleaned up `switchLandingVideoScene()` to remove DOM updates for `videoSceneTag` and the button active state loop, while maintaining the smooth 5-second automatic atmosphere slideshow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #50: Harmonize Selected Lot Inspector Card (`#berandaLotInspector`)
- **Context & Objective**: Align typography, layout, and color palette of `#berandaLotInspector` with the Japandi Modern luxury brand system.
- **Key Changes Implemented**:
  - **Header Structure & Typography (index.html, styles.css)**:
    - Added `#inspLotTag` (`.kavling-id-title`) connected with `app.js` to render the selected lot's title with `var(--font-serif)`.
    - Styled `.kavling-label` tag with dark green badge (`#2e7d32` on `rgba(46, 125, 50, 0.08)`).
    - Styled `.kavling-status-badge` with rounded pill borders and status-based colors.
  - **Specs Breakdown Box (styles.css)**:
    - Refactored `.kavling-specs-clean` into an elevated breakdown box with `#fbfaf7` background and `#e8e2d5` border.
    - Updated rows with `justify-content: space-between;` and proper label/value styling.
    - Styled `.price-row` with dashed divider and `var(--font-serif)` 18px bold price styling in deep forest green (`#11332a`).
  - **Action Button Harmonization (styles.css)**:
    - Upgraded `.btn-order-kavling-champagne` from pale champagne to deep forest green gradient (`linear-gradient(135deg, #11332a 0%, #1e4d40 100%)`) with white text and elevation shadow matching other primary actions.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #52: Remove Glowing Green Dot from Bookmark Button
- **Context & Objective**: Remove the glowing green notification dot (#bookmarkDotPulse) from the bookmark button (#landingBookmarkBtn) in the top landing header as requested by the user.
- **Key Changes Implemented**:
  - **Markup (index.html)**:
    - Removed <span class="bookmark-dot-pulse" id="bookmarkDotPulse"></span> from inside #landingBookmarkBtn.
  - **Styles (styles.css)**:
    - Deleted CSS rule .bookmark-dot-pulse and its green glow box shadow.
  - **Script (app.js)**:
    - Removed DOM query and visibility toggling for ookmarkDotPulse inside updateBottomBarVisibility().
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #53: Fix Theme Navigation Bar Layout & Button Overlap
- **Context & Objective**: Resolve text wrapping and overlapping between .btn-theme-page buttons and the .theme-page-indicator ("11 dari 11 Tema") in the 11 Keunggulan Theme Explorer navigation.
- **Key Changes Implemented**:
  - **Layout & Spacing (styles.css)**:
    - Added explicit gap: 8px to .theme-nav-actions with clean border separation and margin.
    - Set .btn-theme-page with lex: 1 1 0; min-width: 0; white-space: nowrap; and min-height: 44px (satisfies mobile touch targets).
    - Styled .theme-page-indicator as a dedicated pill container (lex: 0 0 auto; white-space: nowrap;) with soft background and border, preventing collisions.
    - Added responsive @media (max-width: 440px) rule hiding "Tema " label prefix to cleanly display "? Sebelumnya" and "Berikutnya ?".
  - **Markup & Accessibility (app.js)**:
    - Wrapped "Tema " with `<span class="nav-btn-lbl">` and styled indicator with semantic `<strong>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #54: Compact & Responsive Redesign of Surat Cinta Magazine Tab
- **Context & Objective**: Transform the overly large, endlessly vertically scrolling layout of `.surat-magazine-container` (Surat Cinta Tab) into an engaging, compact magazine experience with constrained width and multi-column bento grids.
- **Key Changes Implemented**:
  - **Magazine Layout Constraining (styles.css)**:
    - Added `max-width: 820px; margin: 0 auto; gap: 14px;` to `.surat-magazine-container` preventing giant full-screen stretching on wide monitors.
    - Compacted `.surat-compact-banner` padding (from 20px 18px down to 12px 14px) and title sizing (15px serif).
    - Tightened `.surat-section-header` typography and vertical margins.
  - **11 Tema & 99 Keunggulan Explorer Bento Grid (styles.css)**:
    - Reduced banner image height from 180px to 105px.
    - Transformed single-column 9-point vertical list (`.theme-points-grid`) into a compact multi-column bento grid (`repeat(auto-fit, minmax(215px, 1fr))`), shrinking vertical scroll by over 60%.
    - Compacted `.theme-point-card` padding to 6px 8px and tightened font sizes (head: 10.5px, text: 9.5px).
  - **Cluster Triptych Carousel & 3-Column Layout (styles.css)**:
    - Replaced vertical stack with a 3-column grid (`repeat(3, 1fr)`) on desktop/tablet and smooth horizontal swipeable carousel on mobile (`scroll-snap-type: x mandatory`).
    - Reduced image height from 130px to 85px with tighter typography and button padding.
  - **Compact Technical Specs & Price Matrix (styles.css)**:
    - In `#specDetailDisplay`: capped denah image height at 140px (`object-fit: contain`), refactored features into 2 columns.
    - In `.price-matrix-container`: arranged unit financial plans into 2-column tiles (`minmax(240px, 1fr)`).
  - **3 Langkah Bersahaja & Consultant Card (styles.css)**:
    - Arranged `.steps-triptych-grid` into 3 compact columns (`repeat(3, 1fr)`).
    - Compacted `.consultant-contact-card` with streamlined avatar, details, and side-by-side action buttons.
  - **Compact Payment Calculator (styles.css)**:
    - Converted `.surat-calc-container` into a 2-column grid layout for screens >= 680px.
    - Compacted input heights to 38px, reduced payment breakdown box and comparison cards padding.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #55: Global Harmonization of Typography, Color Palette, Layout & Button Sizing
- **Context & Objective**: Eliminate disparate styling, oversized typography, mismatched color palettes, and bloated buttons across all views (Beranda, Unit, Surat Cinta, Master Plan, and Modals) into a unified, harmonious Japandi Modern design system.
- **Key Changes Implemented**:
  - **Typographic Scale Unification (styles.css)**:
    - Standardized all Section Headings (`.section-card-title`, `.section-title`, `.section-lead-title`, `.cb-name`, `.castle-name`, `.siteplan-cluster-title`) to `16px - 17.5px` with `var(--font-serif)` bold, replacing oversized 22px-30px variants.
    - Standardized Hero/Page Headings to `clamp(17px, 3.2vw, 20px)`.
    - Standardized Card Titles & Unit IDs (`.pillar-title`, `.uic-id`, `.b-unit-id`, `.kavling-id-title`, `.price-unit-id`) to `13px - 14px` bold (eliminating overlap on images).
    - Standardized Highlight Metrics & Large Numbers (`.pillar-num`, `.stat-val`, `.m-val`, `.castle-price-val`, `.cb-p-val`, `.price-val`) to `15px - 16px` bold (replacing oversized 22px-26px numbers).
    - Standardized Eyebrows/Tags to `9px - 10px` uppercase, and Body text to `11px - 11.5px`.
  - **Unified Button System (styles.css)**:
    - Primary Action Buttons (`.btn-primary-forest`, `.btn-order-kavling-champagne`, `.uic-action-btn`, `.btn-card-order`, `.btn-save-siteplan`, `.btn-open-door`): Standardized to compact `38px` height (padding `0 14px-16px`), `11.5px` semi-bold font, `8px` border radius, and deep forest green gradient (`linear-gradient(135deg, #11332a 0%, #1e4d40 100%)`).
    - Secondary/Outline Buttons (`.btn-secondary-link`, `.btn-card-denah`, `.btn-castle-detail`, `.btn-reset-filters`, `.price-tab-pill`, `.spec-tab-btn`): Standardized to `34px - 36px` height, `11px` font, clean neutral surface (`#fbfaf7`), and `1px solid #dcd5c7` border with high-contrast text.
    - Filter/Pill/Chip Buttons (`.cluster-pill-btn`, `.radius-filter-pill`, `.cluster-focus-pill`, `.f-chip`, `.poi-cat-chip`, `.sp-cluster-btn`, `.kavling-pill-btn`): Standardized to `32px - 34px` height (down from bloated 44px), `10.5px - 11px` font, and 6px/pill border radius.
  - **Layout & Card Harmony (styles.css)**:
    - Standardized card border radius to `12px` across `.landing-section-card`, `#secMasterPlan`, `.cluster-block-card`, `.unit-filter-card`, `.unit-hero-header-card`, and `.landing-hero-card`.
    - Standardized content panel max width to `860px; margin: 0 auto; width: 100%;` across `.landing-tab-panel`, `.unit-catalog-page-container`, and `.surat-magazine-container`.
    - Compacted `.b-unit-preview-card` to 160px x 215px and `.cluster-castle-hero-card` to 230px height.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #56: Copywriting Streamlining & Global Button Color Palette Synchronization
- **Context & Objective**: Eliminate wordy and redundant filler text across all post-save views (Beranda, Unit, Surat Cinta, Site Plan, Fasilitas), replace with poetic, user-friendly buyer invitations, and synchronize all button color schemes into a unified palette.
- **Key Changes Implemented**:
  - **Persuasive & Poetic Japandi Copywriting (index.html)**:
    - Streamlined Marquee ticker text to rhythmic, impactful statement ("SEBUAH ALAMAT · BEGITU BANYAK ARTI · 30 HUNIAN JAPANDI MODERN · KORIDOR EMAS SUKOHARJO · SHM PECAH SEMPURNA · RUANG PULANG TEDUH KELUARGA · FASILITAS RESOR EKSKLUSIF").
    - Tightened subtitles and lead copy across Hero, 4 Pilar Investasi, Lokasi & Radius, Unit Showcase, Master Plan, Fasilitas Kawasan, Super App, Media Sosial, 11 Pilar, Simulasi Investasi, Tipe Produk, Tentang Kami, Kalkulator KPR, Testimoni, FAQ, Final CTA Banner, Surat Cinta 11 Tema, 3 Langkah Bersahaja, and Site Plan.
    - Eliminated long-winded boilerplate while preserving warm, emotive Japandi luxury tone that gently invites homebuyers.
  - **Global Button Color Palette Synchronization (styles.css)**:
    - Synchronized all Primary CTA Buttons (`.btn-primary-forest`, `.btn-order-kavling-champagne`, `.uic-action-btn`, `.btn-card-order`, `.btn-open-surat-modal`, `.unit-inv-select-btn`, `.sp-select-lot-btn`, `.btn-surat-modal-proceed`) to consistent deep forest green gradient (`linear-gradient(135deg, #11332a 0%, #1e4d40 100%)`) with white text and clean elevation shadows.
    - Converted outlier `.btn-open-surat-modal` (previously `#dfb96d` gold) and `.unit-inv-select-btn` (previously `#16241c`) to the unified forest green gradient.
    - Synchronized Secondary/Outline Action Buttons (`.btn-secondary-link`, `.btn-card-denah`, `.btn-cluster-explore`, `.btn-schedule-visit`, `.btn-outline-forest.calc-cta-btn`, `.btn-reset-filters`) to consistent clean neutral background (`#fbfaf7`), subtle border (`1px solid #dcd4c3`), and dark forest text (`#16241c`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-22] Progress #57: Full Synchronization & Visual Alignment of Site Plan Tab with Beranda Masterplan
- **Context & Objective**: Re-engineer the dedicated Site Plan tab (`#panelSitePlan`) to exactly mirror the modern, interactive Masterplan component on Beranda (`#secMasterPlan`), ensuring 100% visual and behavioral synchronization.
- **Key Changes Implemented**:
  - **Structure & Markup Alignment (index.html)**:
    - Replaced the outdated, broken `.siteplan-page-card` markup with `.sync-masterplan-card` (`#pageMasterPlan`) matching `#secMasterPlan` 1:1.
    - Added cluster selector pills (`.cluster-pill-tabs`), cluster summary header with green SHM badge, and 4-item top specs box (Kavling, Prasarana, Sarana, RTH).
    - Integrated `.siteplan-map-container` with absolute `.siteplan-compass-badge` ("UTARA"), interactive high-precision markers (`.siteplan-lot-marker`), and smooth lot hover/active states.
    - Added the 4-column quick lot selector pills grid (`.kavling-pills-scroll`, `.kavling-pill-btn`).
    - Integrated the clean frosted inspector card (`.kavling-detail-card.clean-frosted-card`) with structured specs breakdown and synchronized forest green booking CTA (`.btn-order-kavling-champagne`).
    - Added 4-column bottom statistics grid (`.siteplan-stats-grid`).
  - **Style Unification (styles.css)**:
    - Deleted 177 lines of obsolete, conflicting CSS rules (`.siteplan-page-card`, `.sp-cluster-btn`, `.siteplan-display-wrap`, `.sp-selected-lot-box`, etc.).
    - Refactored Masterplan CSS rules to target `.sync-masterplan-card`, enabling instant, unified styling across both Beranda and Site Plan tab with zero duplication.
  - **Bi-directional Synchronization Logic (app.js)**:
    - Updated `renderBerandaMasterplanSiteplan` to simultaneously render and populate data for both Beranda and Site Plan tab elements.
    - Updated `selectBerandaLot` to sync marker active states, selector pills active states, and inspector cards across both views concurrently.
    - Synced `switchBerandaLotCluster` and `switchLandingSiteplan` so changing cluster on either page seamlessly updates both views.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #58: Engaging Micro-Animations & Ergonomic Enhancement for Mobile Bottom Navigation Bar
- **Context & Objective**: Implement delightful, user-friendly micro-animations and physical spring dynamics on the mobile bottom navigation bar (`#landingBottomBar`) to keep homebuyers engaged while exploring project destinations.
- **Key Changes Implemented**:
  - **Dynamic Tab Pop & Spring Micro-Interactions (styles.css & app.js)**:
    - Added `@keyframes tabPopBounce` with spring physics (`cubic-bezier(0.34, 1.56, 0.64, 1)`) triggered whenever a tab is tapped or activated.
    - Added organic capsule backdrop highlight (`.bottom-nav-tab::before`) and animated jewel gradient indicator pill (`.bottom-nav-tab::after`) that scales and illuminates smoothly when a tab becomes active.
    - Elevated active icon (`.b-icon`) with overshoot float (`translateY(-2px) scale(1.12)`), thickened SVG stroke, and subtle forest green drop shadow.
    - Added snappy tactile haptic press feedback (`:active { transform: scale(0.92); }`).
  - **5-Column Layout & Touch Target Ergonomics (styles.css)**:
    - Configured `grid-template-columns: repeat(5, 1fr)` ensuring all 5 destinations (Beranda, Unit, Surat Cinta, Site Plan, Fasilitas) are symmetrically balanced and accessible.
    - Guaranteed minimum 48px height and 44px width touch targets conforming strictly to Rule 5.
    - Enhanced frosted glass surface (`backdrop-filter: blur(20px) saturate(180%)`) with smooth 0.4s slide-up entrance animation.
  - **Icon Aesthetics (index.html)**:
    - Replaced the confusing X-square icon on "Fasilitas" with a luxury 4-point star amenity jewel SVG icon.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #59: Facility Detail Subpages Integration (Clubhouse, Super App, Hospitality)
- **Context & Objective**: Connect the Fasilitas overview page (`#panelFasilitas`) with 3 dedicated detail subpages (The Park Clubhouse, Andara Imperial Super App, and Andara Manajemen Hospitality) via "Lihat Selengkapnya →" action triggers.
- **Key Changes Implemented**:
  - **Overview Hub Action Triggers (index.html)**:
    - Added prominent "Lihat Selengkapnya →" primary CTA buttons to each of the 3 facility overview cards (`.facility-showcase-box`, `.superapp-showcase-box`, `.hospitality-showcase-box`).
    - Wrapped overview elements cleanly inside `#fasilitasMainHub`.
  - **Dedicated Facility Subpages (index.html)**:
    - **The Park Clubhouse (`#fasilitasDetail_clubhouse`)**: Built comprehensive detail view with 177,25 m² hero specs, 4 key highlight areas (Marketing Gallery, Gym & Fitness, Meeting & Lounge, Resort Pool), Spacious & Premium 4-metric breakdown, floor-by-floor specifications, outdoor amenities (Kids' Playground, BBQ & Garden Terrace), and comfort pillars.
    - **Andara Imperial Super App (`#fasilitasDetail_superapp`)**: Built smart living ecosystem view with 3 metric tiles (Online 24/7, Ver. Pro, Smart Home IoT), 6 interactive feature cards with action buttons (Smart Lock, QR Tamu, Booking Gym, Iuran IPL, Lapor Kendala, Emergency SOS), and synced feedback banner.
    - **Andara Manajemen Hospitality (`#fasilitasDetail_hospitality`)**: Built property management investment view featuring 6 core services, 4-step passive income journey, 5 investor benefits checklist, and interactive Type 60 / Type 80 ROI simulation calculator (yielding 6.9%–7.2% with full breakdown).
  - **Smooth View Transitions & Navigation Logic (app.js)**:
    - Implemented `openFasilitasDetail(slug)` and `closeFasilitasDetail()` handling view toggling, smooth scroll-to-top, and subpage pill active state management.
    - Implemented `switchHospSimType(type)` for instant real-time ROI calculation switching between Type 60 and Type 80 without page reload.
    - Updated `demoAppAction` to provide feedback across both overview and detail views.
  - **Design System Harmonization (styles.css)**:
    - Applied unified typography, clean card borders (12px radius), compact responsive grid reflows for mobile, and forest green button styling matching the Japandi luxury palette.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #60: Rich Visual Asset Enrichment & Interactive Lighting Mood Engine
- **Context & Objective**: Elevate all post-save configuration views (Beranda, Unit, Surat Cinta, Site Plan, Fasilitas) with rich photographic imagery, dynamic brightness & ambiance controls, while strictly preserving synchronized Japandi typography, layout, and palette.
- **Key Changes Implemented**:
  - **Lighting Mood Engine & Interactive Ambiance Switcher (styles.css & app.js & index.html)**:
    - Implemented `.landing-lighting-switch` in the top sticky navigation bar supporting 3 realistic ambiance presets: `☀️ Siang Alami` (standard crisp daylight), `🌅 Senja Golden Hour` (warm golden tone with subtle sepia warmth), and `🌙 Malam Teduh` (atmospheric twilight with illuminated accents).
    - Driven by CSS variables (`--img-brightness`, `--img-contrast`, `--img-saturate`, `--img-filter`) updating all architectural photographs across all tabs concurrently without jarring reloads.
    - Added subtle image hover micro-interactions across all cards (brightening by +8% and gentle 1.03x scale with smooth cubic-bezier transitions).
  - **Rich Photographic Asset Enrichment (index.html & styles.css)**:
    - **4 Pilar Investasi (Beranda)**: Transformed plain text cards into photographic vignettes featuring `aerial-drone.jpeg` (Unit Terbatas), `clubhouse.png` (Keunggulan Kawasan), `gate.png` (Capital Gain 18%), and `house.jpeg` (Booking Perdana).
    - **Clubhouse Highlight Areas (Fasilitas Detail)**: Replaced icon tiles with authentic photography preview cards (`gate.png`, `room-bersama.jpg`, `dalam-6.png`, `clubhousee.png`).
    - **Hospitality Services (Hospitality Detail)**: Upgraded all 6 service cards with dedicated image headers (`aerial-drone.jpeg`, `dalam-9.png`, `dalam-6.png`, `gate.png`, `housee.jpeg`, `dalam-12.png`).
  - **Strict Synchronization Enforced**:
    - Kept 860px centered max-width, 12px rounded cards, 38px forest green buttons, and Japandi neutral surfaces across all panels.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #61: Redundant Unit Page Quick-Links Strip Removal
- **Context & Objective**: Remove duplicate navigation cards and horizontal quick-link bar (`.unit-page-quick-links` and `.unit-page-nav-bar`) from the Unit catalog page (`#panelUnit`), ensuring strict adherence to Rule 5 (single-source Mobile Bottom Navigation Bar) and a clean uncluttered presentation.
- **Key Changes Implemented**:
  - **Structure Simplification (index.html)**:
    - Removed redundant `.unit-page-nav-bar` ("Avenue Grand Gate · Sukoharjo", Sales Login) and `.unit-page-quick-links` ("THEPARKTOWNHOUSE", Beranda, Keunggulan, Unit, Fasilitas, Lokasi, Kalkulator, Hubungi Kami).
    - `#panelUnit` now initiates directly with `.unit-hero-header-card` ("Katalog Hunian · Pilihan Unit per Cluster").
  - **Stylesheet Optimization (styles.css)**:
    - Purged 105 lines of obsolete CSS rules (`.unit-page-nav-bar`, `.unit-nav-loc`, `.unit-nav-dot`, `.unit-nav-right`, `.unit-lang-pill`, `.unit-sales-login-link`, `.unit-page-quick-links`, `.unit-brand-logo-btn`, `.unit-quick-links-list`, `.unit-quick-link`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #62: Compact Unit Header Navbar with Clean Cluster Navigation
- **Context & Objective**: Refactor the large Unit hero card into a sleek, concise navbar header (`.unit-header-navbar`) with simplified copy and quick cluster navigation chips (Nagoya, Tokyo, Osaka).
- **Key Changes Implemented**:
  - **Navbar Layout & Simplified Copy (index.html)**:
    - Replaced heavy hero text with concise header: `Katalog Hunian` (gold tag), `Pilihan Unit` (title), and `30 Unit · Japandi Modern` (subtitle).
    - Added clean cluster jump pills (`Nagoya`, `Tokyo`, `Osaka`) that smoothly scroll directly to each cluster block on tap.
  - **Japandi Aesthetic & Mobile Styling (styles.css)**:
    - Styled `.unit-header-navbar` with deep forest green gradient (`#11332a` to `#1e4d40`), 12px rounded borders, and subtle shadow.
    - Added `.unit-nav-chip` buttons with 32px height, soft translucent background, and gold accent active states matching design system tokens.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #63: Collapsible Drawer & Horizontal Swipe Chips for Unit Filter
- **Context & Objective**: Compact the tall, multi-row Unit catalog filter card into an expandable drawer with a filter icon toggle trigger and horizontal swipeable chip scrollers.
- **Key Changes Implemented**:
  - **Collapsible Filter Drawer (index.html, styles.css, app.js)**:
    - Created `.unit-filter-toggle-btn` with funnel filter icon, live summary of active filters, active filter count badge, and animated chevron indicator.
    - Wrapped filter options in `#filterControlsWrapper`, defaulting to collapsed state to eliminate vertical clutter.
    - Added `toggleUnitFilterCard()` and `updateUnitFilterSummary()` in `app.js` to handle opening/closing and live status badge updates.
  - **Horizontal Swipeable Chip Scrollers (index.html & styles.css)**:
    - Converted wrapped multi-line chips into single-row horizontal swipe scrollers (`.filter-chips-scroller`) for Tipe Unit, Luas Tanah, Range Harga, and Posisi Kavling.
    - Added `geser ↔` hint, smooth scrolling, and touch inertia (`-webkit-overflow-scrolling: touch`) with 32px min-height tap targets conforming to Rule 5.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #64: Responsive 2-to-3 Column Layout for Unit Product Cards
- **Context & Objective**: Compact the oversized unit product cards in the catalog (`.unit-inventory-grid`) into a refined 2-column layout on mobile and 3-column layout on tablet/desktop, preventing bulky single-column stretching.
- **Key Changes Implemented**:
  - **Multi-Column Grid Architecture (styles.css)**:
    - Replaced loose `repeat(auto-fill, minmax(180px, 1fr))` with strict `grid-template-columns: repeat(2, 1fr)` on mobile (< 640px) and `repeat(3, 1fr)` on wider screens (>= 640px).
    - Reduced inter-card spacing to 8px on mobile and 12px on desktop.
  - **Compact Visual Dimensions & Typography (styles.css)**:
    - Compacted `.uic-media` height to 90px (mobile) / 105px (desktop) with 1.04x subtle zoom hover.
    - Streamlined body padding to 8px and tuned font sizes (`.uic-id`: 12.5px, `.uic-price-val`: 11.5px bold forest green, `.uic-specs`: 9.5px).
    - Compacted primary action button (`.uic-action-btn`) to 30px height with crisp 10.5px text and 4px gap.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #65: Clean Button Copy Simplification (Remove Arrow from "Pesan Kavling Ini")
- **Context & Objective**: Remove trailing arrow symbols (`→`) from the unit order CTA buttons, leaving clean and centered "Pesan Kavling Ini" copy across catalog cards and site plan inspector cards.
- **Key Changes Implemented**:
  - **Product Card Action Button (app.js)**:
    - In `renderLandingUnits()`, removed `<span>→</span>` from `.uic-action-btn`, displaying clean `<span>Pesan Kavling Ini</span>`.
  - **Site Plan Inspector Buttons (index.html)**:
    - Removed `<span>→</span>` from `.btn-order-kavling-champagne` in both Beranda (`#berandaLotInspector`) and Site Plan page (`#pageLotInspector`), standardizing text to `<span>Pesan Kavling Ini</span>`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #66: Comprehensive Arrow Symbol Removal Across All Pages
- **Context & Objective**: Remove all trailing and inline arrow symbols (`→`, `←`, `&rarr;`, `&larr;`) from buttons, links, and cards across all pages and modals for a cleaner, unified typography.
- **Key Changes Implemented**:
  - **HTML Buttons & Links Cleaned (index.html)**:
    - Removed all 44 occurrences of `<span>→</span>` from primary CTAs (CTA cards, tour buttons, showcase buttons, quiz items, facilities cards, Super App action buttons, and footer links).
    - Removed trailing arrows from Super App action triggers (`Unlock`, `Generate QR`, `Pesan Slot`, `Bayar`, `Buat Laporan`, `Kirim SOS`).
    - Cleaned `.back-arrow` symbols from subpage headers.
  - **JavaScript Dynamic Templates Cleaned (app.js)**:
    - Cleaned `<span>→</span>` from modal CTAs (WhatsApp modal, tour finish modal, booking modal, 99 keunggulan explorer).
    - Removed `→` and `←` from theme switcher navigation buttons (`Tema Sebelumnya` and `Tema Berikutnya`).
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #67: Dedicated Interactive Unit Product Detail Page Integration
- **Context & Objective**: Enable clickable product cards in the Unit catalog that open a dedicated, harmonized Product Detail subpage (`#unitDetailView`) for every individual unit (all 30 units across Nagoya, Tokyo, and Osaka).
- **Key Changes Implemented**:
  - **Dedicated Unit Detail View Architecture (index.html)**:
    - Built `#unitDetailView` inside `#panelUnit` with back navigation bar (`Katalog Unit`), dynamic cluster tag, lot ID title, and quick order action.
    - Hero gallery featuring 220px/280px architectural photography, status badge (Tersedia/Terjual), Japandi type subtitle, price summary strip, and estimated monthly installment.
    - 4 architecture metric cards (Kamar Tidur, Kamar Mandi, Luas Bangunan, Luas Tanah).
    - Living character & specifications section with 4 bespoke Japandi comfort highlights (Cross Ventilation, Carport Teduh, One-Gate 24h, Legalitas SHM).
    - Flexible payment schemes card (Cash Keras, Cash Bertahap 0%, KPR Express).
    - Fixed bottom floating action bar with live price, direct WhatsApp inquiry, and "Pesan Kavling Ini" primary CTA button.
  - **Interactive View Management & Dynamic Data Binding (app.js)**:
    - Upgraded `.unit-inventory-card` with `onclick="openUnitDetail('${clusterKey}', '${u.id}')"` while preserving `event.stopPropagation()` on the direct order button.
    - Implemented `openUnitDetail(clusterKey, unitId)` populating photos, titles, prices, specs, and status dynamically for all 30 units.
    - Implemented `closeUnitDetail()` returning cleanly to `#unitCatalogHub`.
    - Implemented `orderCurrentDetailUnit()` hooking into the global booking modal.
  - **Design System Harmonization (styles.css)**:
    - Applied forest green luxury palette (`#11332a` to `#1e4d40`), champagne gold accents (`#dfb96d`), 12px/14px rounded cards, and proper mobile bottom bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #68: Remove Lighting Mood Switcher Pill Bar from Header
- **Context & Objective**: Remove the "Siang / Senja / Malam" lighting mood switcher element (`#landingLightingSwitch`) from the global sticky header (`.landing-navbar`) to keep the top bar clean and uncluttered.
- **Key Changes Implemented**:
  - **Header Cleanup (index.html)**:
    - Removed `#landingLightingSwitch` and its 3 mood buttons (`#moodDayBtn`, `#moodDuskBtn`, `#moodNightBtn`) from `.landing-nav-actions`.
    - Cleaned up top header, retaining only the brand logo and bookmark saved configuration button.
  - **Stylesheet Optimization (styles.css)**:
    - Removed `.landing-lighting-switch` and `.lighting-pill-btn` CSS styling rules.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #69: Simplify 11 Themes Header to Centered Title
- **Context & Objective**: Clean up the section header above the 11 theme chips in Surat Cinta tab (`#section99Keunggulan`), removing the tag (`99 KEUNGGULAN · SUKOHARJO`) and subtitle description, keeping only the centered title "Telusuri 11 Tema Keunggulan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Stripped `.section-tag` and `.section-desc`.
    - Centered `.section-title` ("Telusuri 11 Tema Keunggulan") using `text-align: center; margin: 0;`.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #70: Refined Luxury Card Redesign for 'Surat Resmi Dari Pengembang' Banner
- **Context & Objective**: Elevate the visual appeal and layout structure of `.surat-compact-banner` in Surat Cinta tab, crafting an authentic luxury aesthetic with gold accents, deep forest tones, and champagne button contrast.
- **Key Changes Implemented**:
  - **Enhanced Layout & Card Hierarchy (index.html)**:
    - Grouped title and subtitle into `.surat-banner-body` for consistent text flow.
    - Wrapped CTA button in `.surat-banner-action-wrap` with improved padding and breathing room.
  - **Japandi Luxury Styling & Accents (styles.css)**:
    - Applied multi-stop deep forest gradient (`#11332a` to `#0d261f` to `#173d32`) with gold border accent (`rgba(223, 185, 109, 0.45)`) and subtle radial ambient glow (`::before`).
    - Elevated wax seal badge (`.surat-wax-badge-mini`) with champagne border and refined letter-spacing.
    - Redesigned `.btn-open-surat-modal` with warm champagne gold gradient (`linear-gradient(135deg, #dfb96d 0%, #c59b48 100%)`), deep forest typography, and smooth hover micro-interaction.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #71: Streamlined Visual-First Cluster Cards (Nagoya, Osaka, Tokyo)
- **Context & Objective**: Clean up and declutter the 3 cluster triptych cards in Surat Cinta tab, removing long paragraph descriptions, emphasizing architectural product imagery, and removing the trailing arrow from "Peta Kawasan".
- **Key Changes Implemented**:
  - **Visual-First Layout & Decluttering (index.html)**:
    - Removed long paragraph descriptions (`.cluster-card-desc`) across Nagoya, Osaka, and Tokyo cards.
    - Simplified footer to streamlined location tag (`stat-loc`) and compact action button without arrows.
    - Made the entire card surface clickable (`onclick="switchLandingTab('siteplan'); switchLandingSiteplan(...)`) for seamless navigation.
  - **Elevated Photography Dimensions (styles.css)**:
    - Increased image container height (`.cluster-card-img-wrap`) from 85px to 120px (mobile) / 135px (desktop), giving priority to visual architectural rendering.
    - Refined badge styling and unified `.btn-cluster-explore` with forest green gradient.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #72: Minimalist Header & Segmented Toggle for Gold vs Diamond Specs
- **Context & Objective**: Declutter the architectural type comparison section in Surat Cinta tab, removing wordy subtitles and aligning the pill buttons into an elegant segmented toggle.
- **Key Changes Implemented**:
  - **Header Decluttering (index.html)**:
    - Removed redundant `.section-tag` and long `.section-desc`.
    - Simplified title to clean, centered "Tipe Gold & Diamond" (`text-align: center; margin: 0;`).
  - **Segmented Control Toggle (styles.css)**:
    - Refactored `.spec-toggle-bar` into a unified segmented control capsule with subtle border (`1px solid #e8e2d5`), neutral background (`#fbfaf7`), and 4px padding.
    - Elevated active button (`.spec-tab-btn.is-active`) with forest green gradient (`#11332a` to `#1e4d40`), crisp white text, and subtle elevation shadow.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-23] Progress #73: Visual Photographic Enrichment & Streamlined Price Matrix
- **Context & Objective**: Transform the text-heavy and dull price list cards in Surat Cinta tab into engaging visual product cards with architectural photography banners, decluttered titles, and prominent unit selection actions.
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed redundant tag and description, keeping only the clean centered title "Pilihan Unit & Skema Pembayaran".
  - **Photographic Banner Integration (app.js)**:
    - In `renderPriceMatrix()`, added `.price-card-banner` with authentic architectural photo thumbnails matching each cluster (Nagoya, Tokyo, Osaka).
    - Added dark gradient overlay with bold serif unit ID, clean dimension specs, and floating "Pilih Unit" primary action pill.
  - **Modern Card Grid Styling (styles.css)**:
    - Elevated `.price-unit-card` with 12px radius, smooth hover lift (-2px), 95px banner image with 1.04x zoom hover, and 2-column pricing tiles (Cash Keras, Cash Tempo 12/24 Bulan, KPR Bank).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #74: Clean Centered Header for Peta Masterplan Kawasan
- **Context & Objective**: Clean up the section header above the masterplan map in Site Plan tab (`#pageMasterPlan`), removing the tag (`DENAH KAWASAN`) and subtitle description, keeping only the centered title "Peta Masterplan Kawasan".
- **Key Changes Implemented**:
  - **Header Simplification (index.html)**:
    - Removed `.section-tag-gold` ("DENAH KAWASAN") and `.section-card-sub` ("Pilih klaster untuk melihat posisi kavling...").
    - Centered `.section-card-title` ("Peta Masterplan Kawasan") with clean text alignment and balanced margins.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #75: Compact Layout & Optimized Typography Across Post-Save Landing Pages
- **Context & Objective**: Prevent oversized layout sprawl and reduce font sizes across all post-save landing pages (Beranda, Unit, Surat Cinta, Site Plan, Fasilitas, Unit Detail, dan Saved Config Drawer), creating a compact, elegant, and balanced mobile-first aesthetic.
- **Key Changes Implemented**:
  - **Layout Width Standardization (styles.css)**:
    - Tightened `.landing-tab-panel`, `.surat-magazine-container`, `#panelSitePlan`, `.unit-catalog-page-container`, and `.unit-detail-page-container` from `max-width: 860px / 820px` to compact `max-width: 480px; margin: 0 auto;`.
    - Centered and constrained `.saved-config-drawer` to `max-width: 480px; margin: 0 auto;` with reduced padding (`16px 14px 28px` instead of `20px 18px 36px`).
    - Reduced `.landing-section-card` padding to `12px 14px` and gap to `10px`.
  - **Typography & Font Sizing Adjustments (styles.css)**:
    - Reduced `.section-title` from `19px` to clean `16px`.
    - Reduced `.drawer-title` from `18px` to `15.5px` and `.drawer-badge` to `9px`.
    - Reduced `.section-desc` line-height and font-size to `10.5px / 1.45`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #76: Add Visual Hero Photography & Replace Emojis with Clean SVG Icons on Super App Page
- **Context & Objective**: Elevate the Super App subpage (`#fasilitasDetail_superapp`) with authentic architectural photography, eliminate decorative emoji icons (`🔐`, `🎫`, `🏊`, `🧾`, `🛠️`, `🚨`), strip remaining arrow symbols, and harmonize the aesthetic with the luxury Japandi design system used throughout the site.
- **Key Changes Implemented**:
  - **Photographic Banner Integration (index.html)**:
    - Added full-bleed `.f-detail-hero-wrap` featuring gate & security access photography (`assets/drive/gate.png`), dark forest gradient overlay, gold eyebrow tag, and concise headline text.
  - **Emoji Removal & Precision SVG Replacement (index.html & styles.css)**:
    - Replaced all 6 emoji symbols with clean inline SVG architectural line icons (`.sa-svg-icon` with forest green container accents).
    - Emergency SOS card styled with a distinctive crimson accent `.sa-svg-sos`.
  - **Button & Typography Harmonization (index.html & styles.css)**:
    - Stripped trailing arrow symbols `→` from action buttons and back buttons.
    - Upgraded `.sa-card-action` from plain underline text to polished pill-style buttons with hover micro-interactions.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #77: Streamline Hospitality Hero Layout & Photographic Header
- **Context & Objective**: Clean up the text-heavy and crowded Andara Manajemen Hospitality hero card (`#fasilitasDetail_hospitality`), adding an architectural drone hero image banner, condensing paragraph copy, stripping arrow symbols (`→`, `↓`, `←`), and balancing whitespace/gaps.
- **Key Changes Implemented**:
  - **Visual Photographic Integration (index.html)**:
    - Integrated `.f-detail-hero-wrap` featuring aerial drone photography (`assets/drive/aerial-drone.jpeg`), dark gradient overlay, and gold typography.
  - **Decluttering & Spacing (index.html)**:
    - Condensed wordy paragraph text down to one crisp sentence: "Kelola unit sewa dengan standar bintang lima untuk penghasilan pasif maksimal tanpa repot."
    - Centered badge pills row (`Full-Service`, `6–8% p.a. Yield`, `Laporan Transparan`).
    - Cleaned buttons removing `→` and `↓`, aligning them side-by-side with balanced 10px spacing.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #78: Global Auto Layout System Standardization
- **Context & Objective**: Standardize layout architecture across all pages into pure Auto Layout (Flexbox & CSS Grid auto-flow), eliminating rigid fixed-height constraints and ensuring elements adapt dynamically with fluid hug/fill behavior.
- **Key Changes Implemented**:
  - **Global Auto Layout Engine (styles.css)**:
    - Standardized all panel containers (`.landing-tab-panel`, `.landing-section-card`, `.surat-magazine-container`, `.fasilitas-subpage`, `.unit-catalog-page-container`, `.unit-detail-page-container`, `.sync-masterplan-card`) to `display: flex !important; flex-direction: column !important; height: auto !important; width: 100% !important; box-sizing: border-box !important;`.
    - Removed rigid height clipping on content cards (`.landing-section-card`, `.uic-body`, `.sa-feature-card`, `.hosp-service-card`, `.cluster-triptych-card`, `.price-unit-card`).
    - Standardized button and pill groups (`.f-cta-btns-row`, `.f-badge-pills-row`, `.cluster-pill-tabs`, `.fasilitas-subpage-pills`, `.theme-chips-scroll`, `.unit-filter-pills`) into auto-wrapping flex layouts with consistent `gap: 8px`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #79: Refactor Fasilitas Navigation Bar with Frameless Centered Title & Segmented Pills
- **Context & Objective**: Re-architect the navigation bar on the Fasilitas tab and subpages (`#panelFasilitas`, `#fasilitasDetail_clubhouse`, `#fasilitasDetail_superapp`, `#fasilitasDetail_hospitality`), replacing the boxed back button with a clean, frameless centered title "Fasilitas" and pairing it with a cohesive segmented pill control (`Clubhouse`, `Super App`, `Hospitality`).
- **Key Changes Implemented**:
  - **Frameless Centered Header (index.html)**:
    - Replaced boxed `btn-back-fasilitas` across all Fasilitas subpages and main hub with frameless, centered `.fasilitas-nav-title` ("Fasilitas").
  - **Segmented Capsule Bar (styles.css)**:
    - Replaced loose pills with rounded capsule bar (`.fasilitas-subpage-pills`) in warm oat tone (`#ede6da`), white active pill, and subtle inset shadow matching the user's reference screenshot.
    - Added vertical column alignment with 10px spacing in `.fasilitas-subpage-header`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #80: Refactor Leaflet Masterplan Map Layout, Declutter Markers & Externalize Legend
- **Context & Objective**: Resolve heavy visual clutter and marker collision on the interactive Leaflet masterplan map (`#berandaLeafletMap`), where labels (`Osaka`, `Nagoya`, `Tokyo`, `RSUD`, `SMAN 1`, `Alun-Alun`) and overlays collided and occluded the map view.
- **Key Changes Implemented**:
  - **Map Frame & Container Architecture (`index.html`, `styles.css`)**:
    - Wrapped map in `.beranda-map-container` with 16px radius, warm border, and subtle shadow.
    - Expanded map frame height from cramped 250px to 320px for ample vertical clearance.
    - Moved the 4-tier circle legend (`.map-legend-bar`) OUTSIDE the map canvas into an attached bottom bar, eliminating all occlusion on mobile screens.
    - Moved `.map-scroll-hint-pill` to top-left with subtle backdrop blur and compact 9.5px font.
  - **Marker Collision Prevention & Sector Distribution (`app.js`, `styles.css`)**:
    - Dispersed cluster and facility pins across distinct quadrants (North: Osaka, Center: Townhouse, East: Nagoya, West: Tokyo, South: RSUD, Southeast: SMAN 1, Southwest: Alun-Alun, Far South: Stasiun).
    - Compacted cluster pill markers (`84x24px`, 10px text) and facility pill markers (`76x22px`, 9.5px text).
    - Filtered out duplicate POI circle markers from `BERANDA_POIS` so primary facilities are not rendered twice.
    - Dispersed `BERANDA_POIS` coordinates across Sukoharjo to prevent point bunching.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #81: Synchronize Beranda Leaflet Map Display & Behavior Identically to Ruang Peta (Room 03)
- **Context & Objective**: Per user request ("buat tampilannya agar sama dengan ruang peta"), completely align the Beranda tab map section with `ROOM 03 · RUANG PETA` (`#room-3`).
- **Key Changes Implemented**:
  - **HTML Structure Unification (`index.html`)**:
    - Removed extraneous `.beranda-radius-analysis-card`, `.poi-category-bar`, and `.poi-interactive-list`.
    - Integrated `.map-visual-card.is-hero-tall` with `#berandaLeafletMap`, `.map-scroll-hint-pill`, and interactive `.map-location-card` (`#berandaLocationCard`).
    - Added the exact horizontal `.distance-chips` row (`Sudirman 1 mnt`, `Gelora Merdeka 2 mnt`, `Alun-Alun 3 mnt`, `SMAN 1 5 mnt`, `RSUD Soekarno 6 mnt`, `Stasiun 7 mnt`, `RS Indriati 12 mnt`, `Pakuwon Mall 14 mnt`).
  - **CSS Styling Integration (`styles.css`)**:
    - Added bespoke light-theme styling for `.landing-section-card .dist-chip` with clean forest green active state (`#11332a`) and warm gold text (`#dfb96d`).
  - **Shared Engine & Interactive Behavior (`app.js`)**:
    - Re-wired `initBerandaLeafletMap()` to instantiate via `setupLeafletMap('berandaLeafletMap', false, true)`, rendering the exact concentric circles (Circle 1: 1000m, Circle 2: 2500m, Circle 3: 4500m), `.center-home-divicon`, `.cluster-pill-divicon`, and `.facility-pin-divicon`.
    - Extended `openFacilityDetail` and `openLocationCard` to dynamically update `#berandaLocationCard` and smooth-pan `berandaLeafletMapInstance`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #82: Harmonize Unit Catalog & Detail Page with Japandi Modern Luxury Design System
- **Context & Objective**: Per user request ("perbaik halaman unit, agar menggunakan style yang sama dengan halaman lain"), redesign and harmonize `#panelUnit` (`#unitCatalogHub` and `#unitDetailView`) to strictly conform to the Japandi Modern Luxury design system and visual hierarchy of other pages (`Beranda`, `Fasilitas`, `Surat Cinta`, `Site Plan`).
- **Key Changes Implemented**:
  - **Header & Navigation Bar Architecture (`index.html`)**:
    - Replaced the dark green gradient header box with the standard light card header (`.landing-section-card`) featuring gold uppercase tag `KATALOG HARGA RESMI`, Playfair Display serif title `Pilihan Unit & Skema Pembayaran`, and subtitle `Pricelist Pra-Launching Nov–Des 2026 · Nagoya, Tokyo & Osaka`.
    - Integrated segmented capsule pills (`.fasilitas-subpage-pills`) in warm oat tone (`#ede6da`) with white active capsule, supporting instant filtering for `Semua (30)`, `Nagoya (14 Unit)`, `Tokyo (7 Unit)`, and `Osaka (9 Unit)`.
  - **Metrics Grid & Cluster Section Blocks (`index.html`, `styles.css`)**:
    - Replaced custom `.unit-metric-card` with the standardized `.beranda-metrics-grid` and `.b-metric-cell` system (`30 Unit`, `3 Klaster`, `Rp 4,9 Jt`, `100% SHM`).
    - Standardized `.cluster-block-card` with clean white surfaces, 16px border-radius, gold eyebrow headers, and `.cb-stat-pill` rounded oat capsules.
    - Removed the 40-line desktop-only footer (`.unit-page-footer`) and replaced it with the clean mobile brand stamp matching Beranda and Fasilitas.
  - **Unit Inventory Card Craftsmanship (`app.js`, `styles.css`)**:
    - Standardized `.unit-inventory-card` with 14px border radius, 100px media height with subtle dark gradient and status pills (`status-avail` forest green, `status-sold` warm grey), Playfair serif unit ID, gold type badge, and `.uic-action-btn` primary pill (`Pilih Unit →`).
    - Added `filterUnitByCluster(clusterKey, btnEl)` in `app.js` for instant dynamic cluster switching.
  - **Hygiene & Detail View Upgrades (`index.html`, `styles.css`)**:
    - Replaced decorative emojis (`🌿`, `🚗`, `🛡️`, `📜`) with sleek inline SVGs for ventilation, carport, security, and legality features.
    - Upgraded `.unit-detail-sticky-bar` action buttons (`.btn-detail-wa` and `.btn-detail-order`) with 999px rounded pills and bottom safe area navigation bar clearances.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #83: Remove Arrow Symbol (→) Across All Pages
- **Context & Objective**: Per user request ("hapus simbol → untuk di semua halaman"), eliminate all trailing arrow symbols (`→`, `&rarr;`, `&#8594;`) across all pages, modal views, buttons, and subpages in the application.
- **Key Changes Implemented**:
  - **HTML Structure Cleanup (`index.html`)**:
    - Removed all 31 occurrences of `<span>→</span>` from primary action buttons across all rooms (`ROOM 01` through `ROOM 05`), interactive modals (order, quick consultation, saved config, denah spec), and landing tabs (`#panelBeranda`, `#panelUnit`, `#panelFasilitas`, `#panelSuratCinta`, `#panelSitePlan`).
    - Cleaned up inline text arrows in cluster block links (`Site Plan →` to `Site Plan`).
  - **Dynamic JavaScript Templates (`app.js`)**:
    - Removed `<span>→</span>` from modal templates (`modal-quick`, WA consultation, save configuration, unit ordering, and magazine next theme button).
  - **Button Alignment Standardization (`styles.css`)**:
    - Updated `.btn-primary-forest` from `justify-content: space-between` to `justify-content: center; gap: 8px; text-align: center;` to ensure all button labels remain centered and balanced without trailing arrows.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #84: Transform Site Plan Header into Dedicated Frameless Top Navbar
- **Context & Objective**: Per user request ("buat jadi navbar dihalaman site plannya"), transform the Site Plan tab (`#panelSitePlan`) header into a clean, frameless top navigation bar (`.siteplan-navbar-header`), matching the Fasilitas and user-provided reference design.
- **Key Changes Implemented**:
  - **Navbar Structure Refactoring (`index.html`)**:
    - Externalized the title `Peta Masterplan Kawasan` and cluster selector tabs outside of `.landing-section-card`, establishing a dedicated top navbar (`.siteplan-navbar-header`).
    - Integrated frameless centered title (`.siteplan-nav-title`) with segmented capsule pills (`#siteplanClusterTabs.fasilitas-subpage-pills`) in warm oat tone (`#ede6da`) with white active pill.
    - Removed redundant inner card header from `#pageMasterPlan` to eliminate double framing.
  - **CSS Styling Unification (`styles.css`)**:
    - Coupled `.siteplan-navbar-header` and `.siteplan-nav-title` with `.fasilitas-subpage-header` and `.fasilitas-nav-title` rules for exact visual parity.
  - **Dynamic Cluster Switching Integration (`app.js`)**:
    - Extended `switchBerandaLotCluster` selector to include `#siteplanClusterTabs .cluster-pill-btn`, keeping active states perfectly synchronized across tabs.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #85: Resolve Bottom Navigation Bar Failure Caused by CSS !important Display Collision
- **Context & Objective**: Per user request ("mengapa jadi error bootm barnya, kenapa ga ke navigate ke halamn yang seharusnya"), resolve bug where clicking bottom navigation bar tabs failed to switch views.
- **Root Cause Identified**:
  - In Progress #78, the global auto layout block in `styles.css` assigned `display: flex !important;` to `.landing-tab-panel`, `.fasilitas-subpage`, `.unit-catalog-page-container`, `.unit-detail-page-container`, and `.fasilitas-main-hub`.
  - Because `!important` on CSS class rules overrides JavaScript inline styles without `!important` (`el.style.display = 'none'`), all 5 tab panels and subpages remained permanently forced to `display: flex !important`, causing all pages to be stacked on top of each other simultaneously.
- **Key Changes Implemented**:
  - **CSS Priority Isolation (`styles.css`)**:
    - Removed `.landing-tab-panel`, `.fasilitas-subpage`, `.unit-catalog-page-container`, `.unit-detail-page-container`, and `.fasilitas-main-hub` from the global `display: flex !important` selector.
    - Added dedicated tab panel display rules enforcing `display: none !important` when hidden (`[style*="display: none"]`, `.is-hidden`) and `display: flex !important` when active (`.is-active`, `[style*="display: flex"]`).
  - **Robust JavaScript Tab Switching & Normalization (`app.js`)**:
    - Added `normalizeLandingTab(tabName)` handling case-insensitivity (`siteplan` -> `SitePlan`, `suratcinta` -> `SuratCinta`).
    - Enforced `p.style.setProperty('display', 'none', 'important')` and `activePanel.style.setProperty('display', 'flex', 'important')` across `switchLandingTab`, `openFasilitasDetail`, `closeFasilitasDetail`, `openUnitDetail`, and `closeUnitDetail`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-23] Progress #86: Tidy Unit Catalog Capsule Pills & Enforce Single-Line Japandi Styling
- **Context & Objective**: Per user request ("rapikan ini" with attached screenshot of `#unitClusterTabs`), eliminate awkward line wrap where `Osaka (9 Unit)` dropped to a second row, remove default browser button black borders, and apply seamless segmented capsule styling.
- **Root Cause Identified**:
  - The capsule bar buttons used `.fasilitas-sub-pill` which was missing from `styles.css`, causing the browser to render default HTML button borders/outlines.
  - `.fasilitas-subpage-pills` was caught in the global auto-layout `flex-wrap: wrap !important` rule, forcing the 4th pill to wrap onto a second line.
  - Labels with redundant "Unit" (`Nagoya (14 Unit)`, etc.) exceeded mobile width.
- **Key Changes Implemented**:
  - **Single-Line Capsule Layout (`index.html`, `styles.css`)**:
    - Compacted labels to `Semua (30)`, `Nagoya (14)`, `Tokyo (7)`, and `Osaka (9)`.
    - Removed `.fasilitas-subpage-pills` from `flex-wrap: wrap !important` list.
    - Added dedicated `#unitClusterTabs` rule with `display: flex !important; flex-wrap: nowrap !important; max-width: 360px; width: 100%;` and child `.f-sub-pill` with `flex: 1 1 0 !important; font-size: 10.5px; white-space: nowrap;`.
  - **Japandi Button Aesthetics (`styles.css`)**:
    - Defined `.f-sub-pill, .fasilitas-sub-pill` with `border: none !important; outline: none !important; background: transparent;`.
    - Active pill gets pristine `#ffffff !important` background, `#11332a !important` dark forest green text, and `box-shadow: 0 2px 6px rgba(22, 36, 28, 0.1) !important`.
  - **Dynamic Filtering (`app.js`)**:
    - Implemented `filterUnitByCluster(clusterKey, btnEl)` to toggle active states and show/hide corresponding cluster cards (`#clusterSectionNagoya`, `#clusterSectionTokyo`, `#clusterSectionOsaka`).
    - Cleaned residual arrow characters in modal helpers to preserve Progress #83 zero-arrow rule.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #87: Complete Elimination of Arrow Unicode Symbols & Mojibake (â† / â†’)
- **Context & Objective**: Per user request ("hapus semua yang ada seperti ini â†" with uploaded screenshot showing mojibake `â†’` on button), eliminate all residual unicode arrows and replace back/rotate controls with clean inline SVGs.
- **Root Cause Identified**:
  - Unicode arrow characters (`→`, `←`, `↗`, `↔`, `⟲`, `⟳`, `↻`) rendered as mojibake (`â†’`, `â†`, etc.) in certain browser encoding environments.
  - Residual `↗` was present in Google Maps and floor plan buttons (`Lihat Denah ↗`).
  - Back buttons used raw text `←` which corrupted into `â†`.
  - Filter swipe hints had `geser ↔`.
- **Key Changes Implemented**:
  - **Eliminated All Arrows & Mojibake (`index.html`, `app.js`)**:
    - Replaced all 6 room back buttons (`.btn-back-outline`) with clean inline SVG chevron icons (`<polyline points="15 18 9 12 15 6"/>`).
    - Removed `<span>↗</span>` from Google Maps link and all 3 cluster card floorplan buttons (`Lihat Denah`).
    - Replaced `geser ↔` with plain `geser` in all 4 unit filter swipe labels.
    - Replaced panorama rotate buttons `⟲` and `⟳` with crisp inline SVG rotate icons.
    - Removed `←` from magazine previous theme button in `app.js`.
  - **Forensic Verification**:
    - Ran comprehensive unicode scanner across `index.html`, `app.js`, and `styles.css`: 0 arrow characters, 0 mojibake characters remaining.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #88: Complete Elimination of Checkmark Emoticons (✓) Across All Pages
- **Context & Objective**: Per user request ("hapus emot ✓ pada semua halaman"), eliminate every occurrence of checkmark emoticon `✓` across all HTML templates, dynamic scripts, and UI banners.
- **Key Changes Implemented**:
  - **HTML Structure Cleanup (`index.html`)**:
    - Removed `✓` from customizer save action button and success banner (`Simpan Desain Ruangan`, `Desain ruangan tersimpan!`).
    - Removed `✓` from siteplan lot confirmation button and banner (`Konfirmasi & Simpan Kavling`, `Pilihan kavling tersimpan!`).
    - Removed `✓` from facility highlights tags (`Resort Pool & Lounge`, `Main Hall 88 m²`, `Dining & Gathering`).
    - Removed `✓` from pricing footnote (`Booking fee Rp 5 Juta sudah termasuk`).
    - Replaced `✓` in milestone list `.pm-dot` with clean indicator dot (`●`).
    - Replaced raw text `✓` in `.hb-check` with crisp inline SVG checkmark icon.
  - **JavaScript Template Cleanup (`app.js`)**:
    - Removed `✓` from lock hints, room confirmation banners, and dynamic lot save button labels.
    - Stripped `✓` prefix from all facility carousel highlights (`highlights: ['Resort Pool & Lounge', ...]`).
    - Cleaned all Super App toast feedback notification messages (`Smart Door Lock terhubung`, `QR Code Akses Tamu`, `Reservasi Kolam Renang`, `Tagihan IPL`, `Laporan kendala`).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #89: Standardize Room Back Navigation Button Symbol to `<`
- **Context & Objective**: Per user request ("gantu simbol back dari ← menjadi <"), replace the back button indicator from arrow symbol (`←`) to the clean chevron/bracket `<`.
- **Key Changes Implemented**:
  - **Button Markup Standardization (`index.html`)**:
    - Updated all 6 room back buttons (`.btn-back-outline` in Rooms 02 through 07) from SVG/arrow characters to standard HTML entity `&lt;` (renders literally as `<`).
  - **Button Geometry & Alignment (`styles.css`)**:
    - Enhanced `.btn-back-outline` with `display: inline-flex; align-items: center; justify-content: center; font-size: 15px; font-weight: 700; line-height: 1; padding: 10px 16px;` for a centered, crisp back button.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #90: Implement Analisis Radius Aktif Feature Card in Beranda
- **Context & Objective**: Per user request with screenshot attachment (`media_1795469561586_32acf75c.png`), implement the complete interactive "Analisis Radius Aktif" feature card inside the Beranda tab directly above the Leaflet interactive map in `#secLokasiRadius`.
- **Key Changes Implemented**:
  - **Feature Card Structure (`index.html`)**:
    - Created `#berandaRadiusAnalysisCard` (`.beranda-radius-analysis-card`) in `#secLokasiRadius`.
    - **Header Row**: Eyebrow `ANALISIS RADIUS AKTIF` (green `#2e7d32`), dynamic radius badge pill `#berandaActiveRadiusBadge` (`5 km` in lime green `#a3e635`), and headline `#berandaRadiusHeadline` (`25 di dalam radius, 15 di luar radius`).
    - **Kategori Fasilitas (9 Pilihan)**: 2-column grid of 10 category buttons (`Semua (25)`, `Pendidikan (3)`, `Tempat Ibadah (2)`, `Kesehatan (3)`, `Belanja (3)`, `Transportasi (2)`, `Layanan Publik (4)`, `Keuangan (2)`, `Rekreasi (3)`, `Kuliner (3)`). Active button uses `#11332a` background, white text, and lime green count badge.
    - **Radius Pencarian**: 3x2 grid of 6 radius options (`500 m`, `1 km`, `3 km`, `5 km`, `10 km`, `25 km`) with `5 km` active by default.
    - **Fasilitas Lainnya Toggle**: Full-width button `Tampilkan fasilitas lainnya` with funnel SVG icon and `Unggulan` badge.
    - **Fokus Klaster The Park**: 2x2 grid of cluster options (`Semua (3)`, `Nagoya`, `Osaka`, `Tokyo`) with `Semua (3)` active by default.
  - **Bespoke Japandi Styles (`styles.css`)**:
    - Crafted custom CSS for `.beranda-radius-analysis-card`, `.analysis-top-row`, `.analysis-active-badge`, `.analysis-categories-grid`, `.analysis-cat-btn`, `.analysis-radius-grid`, `.analysis-radius-btn`, `.analysis-more-toggle-btn`, and `.analysis-cluster-grid`.
    - Ensured full responsive sizing, 44px+ touch targets, and subtle Japandi border accents (`#e2ded6`, `#d1e2d4`).
  - **Interactive Controller (`app.js`)**:
    - Implemented `setBerandaSearchRadius(radiusMeters, btnEl)`: updates active badge, calculates facilities within radius vs outside radius, updates headline, and smoothly zooms `berandaLeafletMapInstance`.
    - Implemented `filterBerandaCategory(catKey, btnEl)`: filters interactive map distance chips and highlights active category.
    - Implemented `focusBerandaCluster(clusterKey, btnEl)`: pans and flies the Leaflet map smoothly to Nagoya, Osaka, or Tokyo coordinates.
    - Implemented `toggleBerandaMoreFacilities(btnEl)`: expands secondary amenities with visual toggle state.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #91: Refine Pilihan Unit Per Cluster Showcase Layout
- **Context & Objective**: Per user request ("rapikan layout ini" referencing `#secBerandaUnitShowcase` and uploaded screenshot `media_1795469650113_8338e3a8.jpg`), refine the cluster showcase layout and statistics bar to prevent awkward stacking, replace unicode symbols with crisp SVGs, and improve Japandi aesthetics.
- **Key Changes Implemented**:
  - **Single-Line Cluster Tabs (`styles.css`)**:
    - Targeted `#berandaShowcaseClusterTabs` with `flex-wrap: nowrap !important`, `width: 100%`, and child `.cluster-pill-btn` with `flex: 1 1 0 !important; min-height: 40px; height: 40px;`.
    - Excluded `#berandaShowcaseClusterTabs` from generic media query `flex-wrap: wrap !important` rule to ensure all 3 tabs (`Nagoya`, `Tokyo`, `Osaka`) stay unified in one pristine row.
  - **Hero Card Refinement (`styles.css`)**:
    - Raised min-height to 250px with refined gradient overlays, subtle gate backdrop opacity (`0.35`), and enhanced typography.
    - Polished button `.btn-castle-detail` with `min-height: 40px`, backdrop blur, and crisp borders.
  - **Summary Stats Bar 3-Column Grid (`index.html`, `styles.css`)**:
    - Converted `.showcase-summary-bar` on mobile to a structured `display: grid; grid-template-columns: repeat(3, 1fr); row-gap: 12px; column-gap: 8px;` layout.
    - Replaced raw text symbols (`⌂`, `◫`, `▱`, `田`, `♨`) with crisp inline SVG icons for Unit, LB, LT, Kamar Tidur, and Kamar Mandi.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #92: Tidy Peta Masterplan Kawasan Segmented Cluster Tabs
- **Context & Objective**: Per user request ("rapikan layout ini" referencing `#panelSitePlan` header and uploaded screenshot `media_1795469748363_66a1b5b6.png`), refine the segmented capsule bar for "Peta Masterplan Kawasan" (`#siteplanClusterTabs`).
- **Key Changes Implemented**:
  - **Single Capsule Pill Container (`styles.css`, `index.html`)**:
    - Removed redundant `.cluster-pill-btn` classes from buttons inside `#siteplanClusterTabs` to avoid conflicting outer borders and square corners.
    - Standardized `#siteplanClusterTabs` with `display: flex !important; flex-wrap: nowrap !important; max-width: 320px !important; width: 100% !important; background: #ede6da !important; border-radius: 999px !important; padding: 4px !important;`.
  - **Pill Button Aesthetics (`styles.css`)**:
    - Styled child `.f-sub-pill` with `flex: 1 1 0 !important; border: none !important; outline: none !important; background: transparent !important; border-radius: 999px !important; height: 30px !important; font-size: 11px !important; font-weight: 500 !important; color: #5c6860 !important;`.
    - Active tab gets pristine white background (`#ffffff !important`), dark forest green text (`#11332a !important; font-weight: 700 !important;`), and subtle Japandi elevation (`box-shadow: 0 2px 6px rgba(22, 36, 28, 0.12) !important;`).
  - **Dynamic State Synchronization (`app.js`)**:
    - Updated `switchBerandaLotCluster` to properly query and toggle active states on `#siteplanClusterTabs .f-sub-pill` when switching between Nagoya, Osaka, and Tokyo.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #93: Harmonize Fasilitas Segmented Navigation Pills
- **Context & Objective**: Per user request ("rapikan layout ini" referencing `#panelFasilitas` subpage navigation pills and uploaded screenshot `media_1795469768420_ff2419f2.png`), harmonize the Fasilitas capsule bar (`.fasilitas-subpage-pills`) with the exact design language applied to Unit and Site Plan.
- **Key Changes Implemented**:
  - **Shared Segmented Capsule Styling (`styles.css`)**:
    - Unified `.fasilitas-subpage-pills`, `#unitClusterTabs`, and `#siteplanClusterTabs` into a single shared rule.
    - Set `display: flex !important; flex-wrap: nowrap !important; max-width: 320px !important; width: 100% !important; background: #ede6da !important; border-radius: 999px !important; padding: 4px !important; margin: 4px auto 0 !important; box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.06) !important;`.
  - **Balanced Pill Button Geometry (`styles.css`)**:
    - Styled child `.f-sub-pill` with `flex: 1 1 0 !important; padding: 6px 10px !important; height: 30px !important; border-radius: 999px !important; text-align: center;`.
    - Active pill gets crisp white background (`#ffffff !important`), dark forest green text (`#11332a !important`), and soft Japandi shadow (`box-shadow: 0 2px 6px rgba(22, 36, 28, 0.12) !important;`).
  - **Initial State Parity (`index.html`)**:
    - Ensured `Clubhouse` tab has `.is-active` by default in `#fasilitasMainHub` header.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #94: Harmonize Andara Imperial Super App Detail Subpage
- **Context & Objective**: Per user request ("perbaiki <div class=\"fasilitas-subpage\" id=\"fasilitasDetail_superapp\"> agar sama dengan style halaman lainnya"), align the Super App subpage structure and styling with the Clubhouse and Hospitality detail subpages.
- **Key Changes Implemented**:
  - **Hero Stats Bar & Badges Parity (`index.html`)**:
    - Added `.f-detail-stats-bar` containing `.f-stat-item` (`Smart Home IoT: Integrasi Ekosistem Pintar`) and `.f-badge-pills-row` (`Online 24/7`, `Ver. Pro`, `Aman & Terenkripsi`), matching the layout structure of Clubhouse and Hospitality.
  - **Section Header Standardization (`index.html`)**:
    - Aligned the feature section header with other pages by adding `.section-tag-gold` (`KONTROL PINTAR KAWASAN`), matching serif font `.section-card-title`, and `.section-card-sub`.
  - **Pill Navigation & Responsive Layout**:
    - Inherits the shared `.fasilitas-subpage-pills` segmented capsule design (`max-width: 320px`, rounded 999px, soft cream `#ede6da` track).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #95: Tidy Action Buttons Layout in Hospitality Hero Card
- **Context & Objective**: Per user request ("rapikan layoutnya" referencing `.f-cta-btns-row` and uploaded screenshot `media_1795470079889_d599be2f.png`), tidy the action buttons "Titipkan Unit Saya" and "Simulasi Keuntungan" to sit side-by-side in one balanced row instead of breaking awkwardly into stacked, uneven widths.
- **Key Changes Implemented**:
  - **Side-by-Side Flex Layout (`styles.css`)**:
    - Targeted `.f-cta-btns-row` with `display: flex !important; flex-direction: row !important; align-items: center !important; gap: 10px !important; width: 100% !important;`.
    - Excluded `.f-cta-btns-row` from the mobile media query's `flex-wrap: wrap !important` rule to guarantee unified 1-row presentation on mobile.
  - **Balanced Button Geometry (`styles.css`)**:
    - Set `.f-cta-btns-row .btn-primary-forest` and `.f-cta-btns-row .btn-secondary-link` to `flex: 1 1 0 !important; width: auto !important; min-height: 40px !important; height: 40px !important; white-space: nowrap !important;`.
    - Polished secondary button background (`#ffffff !important`), subtle border (`#d4cdc0 !important`), and dark forest green typography (`#11332a !important`).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #96: Remove Unit Tab from Mandatory Bottom Navigation Bar
- **Context & Objective**: Per user request ("hapus unit di bottom bar" with uploaded screenshot `media_1795470123582_a38ec064.png`), remove the "Unit" tab button from `#landingBottomBar` and adjust layout from 5 columns to 4 columns.
- **Key Changes Implemented**:
  - **HTML Structure (`index.html`)**:
    - Removed `<button class="bottom-nav-tab" id="tabBtnUnit">` from `.landing-bottom-bar`.
    - Remaining 4 core destinations: **Beranda**, **Surat Cinta**, **Site Plan**, and **Fasilitas**.
  - **Grid Layout (`styles.css`)**:
    - Updated `.landing-bottom-bar` grid definition from `grid-template-columns: repeat(5, 1fr);` to `grid-template-columns: repeat(4, 1fr);`.
    - Ensures each remaining destination receives balanced touch target sizing (64px height, full-width thumb accessibility).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #97: Restrict Top Sticky Navbar Exclusively to Beranda
- **Context & Objective**: Per user request ("buat agar navbar yang ada pada gambar hanya ada di halaman beranda" referencing `.landing-navbar` header with logo and "THE PARK TOWNHOUSE · Avenue Grand Gate · Sukoharjo"), configure the top sticky navbar to display exclusively when viewing the Beranda tab and remain strictly hidden on all other tabs (Surat Cinta, Site Plan, and Fasilitas).
- **Key Changes Implemented**:
  - **Dynamic Tab Visibility Control (`app.js`)**:
    - Updated `switchLandingTab(tabName, btnEl)`: When `norm === 'Beranda'`, the `.landing-navbar` has its display restored and applies `.is-scrolled` when scrolled past 45px. When switching to any other tab (`SuratCinta`, `SitePlan`, `Fasilitas`, or `Unit`), `.landing-navbar` is immediately assigned `display: none !important;` and `.is-scrolled` is cleared.
    - Updated `initLandingNavbarScrollTrigger()`: Enhanced scroll event listener with an active panel check (`isBerandaActive`). If `#panelBeranda` is not the active tab, the scroll listener suppresses navbar display.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #98: Standardize Frameless Centered Navbar Header in Fasilitas
- **Context & Objective**: Per user request ("buat ini sebagai navbar di halaman fasilitas" referencing the centered title "Fasilitas" matching the style of "Peta Masterplan Kawasan" in `media_1795470797946_60a3f404.png`), standardize the navbar header across `#panelFasilitas` overview and all 3 detail subpages (Clubhouse, Super App, and Hospitality).
- **Key Changes Implemented**:
  - **Shared Header Aesthetics (`styles.css`)**:
    - Unified `.fasilitas-subpage-header` with `.siteplan-navbar-header` using frameless centered serif typography (`font-family: var(--font-serif); font-size: 18px; font-weight: 700; color: #11332a; letter-spacing: -0.01em;`).
    - Provided balanced top breathing space (`padding: 12px 2px 4px;`) above the segmented capsule pills bar (`Clubhouse`, `Super App`, `Hospitality`).
  - **Seamless Navigation Parity**:
    - Both the main Fasilitas overview and each dedicated subpage present this clean header at the top of the viewport.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #99: Elevate Site Plan Header to Sticky Frameless Navbar
- **Context & Objective**: Per user request ("buat ini sebagai navbar di halaman site plan" referencing `media_1795470818445_8ef66fdd.png` showing the centered serif title "Peta Masterplan Kawasan"), enhance `.siteplan-navbar-header` to act as an authentic sticky top navbar for the Site Plan page.
- **Key Changes Implemented**:
  - **Sticky Navbar Geometry & Polish (`styles.css`)**:
    - Configured `.siteplan-navbar-header` (and shared `.fasilitas-subpage-header`) with `position: sticky; top: 0; z-index: 40; width: 100%; box-sizing: border-box;`.
    - Added subtle Japandi backdrop blur (`background: rgba(247, 244, 237, 0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid rgba(220, 212, 195, 0.4); padding: 14px 10px 10px;`).
    - Anchors the centered serif title "Peta Masterplan Kawasan" and segmented capsule tabs (`Nagoya`, `Osaka`, `Tokyo`) comfortably at the top of the viewport during vertical scrolling.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #100: Elevate Surat Cinta Header to Sticky Frameless Navbar
- **Context & Objective**: Per user request ("buat in sebagai navbar di halmana surat cinta" referencing `media_1795470857752_e90e5ea2.png` showing the centered serif title "Telusuri 11 Tema Keunggulan"), standardize the Surat Cinta page header into an authentic sticky navbar matching Site Plan and Fasilitas.
- **Key Changes Implemented**:
  - **Sticky Navbar Geometry & Parity (`styles.css`, `index.html`)**:
    - Created `.surat-navbar-header` directly at the top of `#panelSuratCinta` containing `<h2 class="surat-nav-title">Telusuri 11 Tema Keunggulan</h2>`.
    - Grouped `.surat-navbar-header` with `.fasilitas-subpage-header` and `.siteplan-navbar-header` under `position: sticky; top: 0; z-index: 40; width: 100%; box-sizing: border-box; background: rgba(247, 244, 237, 0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid rgba(220, 212, 195, 0.4); padding: 14px 10px 10px;`.
    - Styled `.surat-nav-title` with `font-family: var(--font-serif); font-size: 18px; font-weight: 700; color: #11332a; text-align: center; letter-spacing: -0.01em;`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #101: Elevate Unit Page Header to Sticky Frameless Navbar
- **Context & Objective**: Per user request ("buat ini sebagai navbar di halaman unit, dan hapus kata KATALOG HARGA RESMI dan Pricelist Pra-Launching Nov–Des 2026 · Nagoya, Tokyo & Osaka" referencing `media_1795470908970_b241899e.png`), convert the unit page header into a clean sticky navbar with centered title "Pilihan Unit & Skema Pembayaran" and remove the specified redundant text tags.
- **Key Changes Implemented**:
  - **Removed Redundant Header Texts (`index.html`)**:
    - Eliminated `<span class="section-tag-gold">KATALOG HARGA RESMI</span>`.
    - Eliminated `<p class="section-card-sub">Pricelist Pra-Launching Nov–Des 2026 · Nagoya, Tokyo &amp; Osaka</p>`.
  - **Created Sticky Navbar Header (`index.html`, `styles.css`)**:
    - Wrapped header into `<div class="unit-navbar-header" id="unitNavbarHeader">` with `<h2 class="unit-nav-title">Pilihan Unit &amp; Skema Pembayaran</h2>` and child segmented capsule tabs (`#unitClusterTabs`).
    - Standardized `.unit-navbar-header` under the shared sticky navbar class definition (`position: sticky; top: 0; z-index: 40; width: 100%; box-sizing: border-box; background: rgba(247, 244, 237, 0.94); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); border-bottom: 1px solid rgba(220, 212, 195, 0.4); padding: 14px 10px 10px;`).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #102: Implement 5-Second Horizontal Auto-Slider for Product Cards
- **Context & Objective**: Per user request ("buat agar mejadi gulir kesamping otomatis selasa 5 detik" on product cards including Tipe Gold Nagoya, Tipe Diamond Tokyo, and Tipe Royal Diamond Osaka), implement an automatic 5-second horizontal image carousel slider for each product card in `.product-cards-grid`.
- **Key Changes Implemented**:
  - **Auto-Slider Markup & Multi-Image Gallery (`index.html`)**:
    - Converted `.product-card-img-wrap` into `.auto-slider-wrap` containing `.auto-slider-track` with 3 curated image perspectives for each unit type (Exterior fasad, Interior living room, and Master bedroom/suite).
    - Added floating pill `.slider-dot-indicators` (`.s-dot`) in the top-right corner indicating the active image index.
  - **Smooth Horizontal Slide Transitions (`styles.css`)**:
    - Styled `.auto-slider-track` with `display: flex; width: 300%; height: 100%; transition: transform 0.65s cubic-bezier(0.25, 1, 0.5, 1);`.
    - Styled child `.slide-item` with `width: 33.333333%; flex: 0 0 33.333333%; object-fit: cover;`.
    - Styled indicators `.s-dot` with smooth pill enlargement (`width: 16px; background: #f7eed7;`) for the active frame.
  - **Auto-Slide Loop Engine (`app.js`)**:
    - Created `initProductCardAutoSliders()` with a recurring 5000ms (`setInterval`) loop that smoothly increments the slide index, computes `translateX(-${(currentIdx * 100) / totalSlides}%)`, and updates indicator dots.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #103: Compact Social Media Links with Official Brand Logo Icons
- **Context & Objective**: Per user request ("perkecil tampilannya, misalnya menggunakan logo icon dari aplikasi tersbeut" referencing `media_1795471144305_5549f9ea.png` for "Media Sosial Resmi"), reduce the height and footprint of the social links and integrate official brand logo icons.
- **Key Changes Implemented**:
  - **Official SVG Brand Logos Added (`index.html`)**:
    - **Instagram**: Integrated official camera silhouette logo on Instagram gradient background.
    - **TikTok**: Integrated official music note vector logo on solid black badge.
    - **Facebook**: Integrated official stylized 'f' logo on authentic blue background (`#1877f2`).
    - **YouTube**: Integrated official play button emblem on red badge (`#ff0000`).
    - **WhatsApp Sales**: Integrated official telephone bubble emblem on emerald green badge (`#25d366`).
  - **Compact Pill Layout & Visual Polish (`styles.css`)**:
    - Reduced row min-height from 44px to a slim, clean 38px with tighter padding (`6px 12px;`).
    - Added `.social-brand-icon` badges (24x24px, 6px border radius) to visually anchor each social platform.
    - Tightened gap between pills to 5px, reducing vertical footprint while keeping touch targets accessible and ergonomic.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #104: Link Product Type Showcase Cards to Dedicated Unit Detail Pages
- **Context & Objective**: Per user request ("buat halaman detail produk , jadi nanti setiap card ptoduknya di click, maka ke halaman detail produk"), link each product showcase card on Beranda (Tipe Gold Nagoya, Tipe Diamond Tokyo, and Tipe Royal Diamond Osaka) to open its corresponding rich unit detail page (`#unitDetailView`).
- **Key Changes Implemented**:
  - **Click Handler Binding (`index.html`)**:
    - Attached `onclick="openProductTypeDetail('nagoya', 'B.02')"` to Product Card 1 (Tipe Gold).
    - Attached `onclick="openProductTypeDetail('tokyo', 'A.05')"` to Product Card 2 (Tipe Diamond).
    - Attached `onclick="openProductTypeDetail('osaka', 'C.01')"` to Product Card 3 (Tipe Royal Diamond).
    - Added `onclick="event.stopPropagation()"` to inner button action rows so "Lihat Denah" and "Pesan Unit" modals continue to function independently without bubbling.
    - Set `style="cursor: pointer;"` on all product card elements.
  - **Dynamic Routing Controller (`app.js`)**:
    - Created `openProductTypeDetail(clusterKey, sampleUnitId)`: smoothly navigates to the Unit tab via `switchLandingTab('Unit')` and immediately loads the rich unit detail page (`openUnitDetail(clusterKey, sampleUnitId)`) showcasing specifications, floor plan details, simulation pricing, and booking actions.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #105: Scroll-Triggered Top Navbar on Beranda
- **Context & Objective**: Per user request ("navbar pada halaman beranda buat agar muncul ketika di scroll ke bawah, jadi klo blom di scroll blom muncul" with screenshot of `.landing-navbar`), configure the Beranda top brand navbar to remain strictly hidden while at the top of the page (`scrollTop <= 50px`), only smoothly slide into view once scrolled down, slide back up when scrolled back to top, and remain hidden on all other tabs.
- **Key Changes Implemented**:
  - **CSS Hidden State & Transitions (`styles.css`)**:
    - Added `visibility: hidden;` alongside `opacity: 0; pointer-events: none; transform: translateY(-100%);` on `.landing-navbar` to ensure zero unintended bleed-through at initial page load.
    - Updated `.landing-navbar.is-scrolled` to smoothly animate `visibility: visible; opacity: 1; transform: translateY(0); pointer-events: auto;` using cubic bezier easing.
  - **Scroll Engine & Tab Synchronization (`app.js`)**:
    - Enhanced `initLandingNavbarScrollTrigger()` with dual-source scroll calculation (`scrollContainer.scrollTop || window.scrollY || document.documentElement.scrollTop`).
    - Bound scroll listeners to both `scrollContainer` and `window` with passive optimization.
    - Bound `initLandingNavbarScrollTrigger()` to `DOMContentLoaded` and `initLandingPage()`.
    - In `switchLandingTab()`, immediately reset `scrollContainer.scrollTop = 0` and strip `.is-scrolled` so entering Beranda starts clean without premature navbar triggers.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #106: Fix Metric Counters Default Values & Observer Execution
- **Context & Objective**: Per user request ("kenapa ini 0" referencing `media_1795472817511_3a299c64.png` displaying `Rp 0 Jt`, `0 Unit`, `0 m²`, `± 0 m`), fix the Beranda stat metrics grid which previously defaulted to `0` in raw HTML and failed to animate if `IntersectionObserver` root was unbound or missed triggering inside the scrollable container.
- **Key Changes Implemented**:
  - **Authentic Default HTML Fallbacks (`index.html`)**:
    - Replaced initial zero placeholders with authentic project statistics: `Rp 400 Jt`, `30 Unit`, `177 m²`, and `± 100 m`. If an observer delay occurs, the user always sees authentic figures.
  - **Scroll Container Bound Observer & Fallback Timer (`app.js`)**:
    - Updated `initMetricsCounterAnimation()`: explicitly bound `root: scrollContainer || null` with a sensitive `threshold: 0.05` so the animation reliably triggers when scrolling or opening Beranda.
    - Added an automatic 600ms fallback trigger so values animate to target even if IntersectionObserver is inactive.
    - Bound `initMetricsCounterAnimation()` to both `switchLandingTab('Beranda')` and `DOMContentLoaded`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #107: Restore Missing initBerandaLeafletMap Function
- **Context & Objective**: Per user request ("kenapa error" referencing `media_1795472862720_58c28b2c.png` displaying a blank/empty Leaflet map container on Beranda), resolve the missing map initialization where `#berandaLeafletMap` remained unrendered.
- **Root Cause & Fix**:
  - `initBerandaLeafletMap()` was accidentally displaced in commit `4a3e242` when active radius analysis functions were introduced. Calling `setTimeout(initBerandaLeafletMap, 300)` failed to initialize `berandaLeafletMapInstance = setupLeafletMap('berandaLeafletMap', false, true);`.
  - Restored `initBerandaLeafletMap()` in [app.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/app.js) with double `invalidateSize()` passes (100ms & 350ms) to ensure tiles render immediately when Beranda mounts.
  - Linked initialization directly into `DOMContentLoaded`, `initLandingPage()`, and `switchLandingTab('Beranda')`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #108: Move Radius Analysis Controls Below the Leaflet Map
- **Context & Objective**: Per user request ("buat ininya ada di bawah peta" referencing `media_1795472884666_5d25743f.png` showing the 9-category filters, search radius pills, and cluster focus buttons), reposition `#berandaRadiusAnalysisCard` below the visual Leaflet map (`#berandaMapVisualCard`) and its primary action buttons.
- **Key Changes Implemented**:
  - **DOM Reordering (`index.html`)**:
    - Moved `#berandaRadiusAnalysisCard` from above `#berandaMapVisualCard` to immediately below `.map-actions-row` inside `#secLokasiRadius`.
    - Placed visual interactive map prominently at the top of Section 03 right below section titles.
  - **Visual Spacing & Clean Geometry (`styles.css`)**:
    - Set `.beranda-radius-analysis-card` margin to `margin-top: 14px; margin-bottom: 4px;` providing balanced visual separation from map action buttons above.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #109: Redesign Cluster Showcase Hero Card, Specs Summary Grid, & Carousel Navigation
- **Context & Objective**: Per user request ("perbaiki tampilannya" referencing `media_1795472916751_5f94a1b3.jpg`), resolve visual shortcomings of the Cluster Showcase section on Beranda: low-contrast washed-out hero card, awkward multi-line text wrap in the 3-column stats summary, unstyled "Lihat Semua 15" text link, and carousel arrow buttons protruding past screen edges on mobile.
- **Key Changes Implemented**:
  - **Hero Card Redesign (`index.html`, `styles.css`, `app.js`)**:
    - Converted `.cluster-castle-hero-card` to a structured solid card with clean typography, dedicated image banner frame (`.castle-visual-banner`) with deep vignette overlay, and high-contrast price badge (`.castle-price-block`).
    - Added high-contrast tactile CTA button (`.btn-castle-detail`) in solid forest green gradient with gold border and inline arrow icon, meeting 44px touch target guidelines.
    - Added dynamic cluster banner images (`bannerImg`: Nagoya gate, Tokyo housee, Osaka house) updated via `switchBerandaShowcaseCluster()`.
  - **Specs Summary Bar Formatting (`index.html`, `styles.css`, `app.js`)**:
    - Cleaned unit string formatting (`60 / 80 m²` and `63–99 m²`) and wrapped stat text in `.stat-text-wrap` with soft green icon badges (`.stat-icon`).
    - Replaced raw text link with `.showcase-see-all-btn` (tactile pill button with arrow `Lihat Semua 15 →`).
  - **Mobile Geometry & Navigation Buttons (`styles.css`)**:
    - Inset carousel arrow buttons (`.carousel-arrow-btn.prev` and `.next`) to `left: 4px; right: 4px;` so they never clip or cause horizontal overflow on mobile viewports.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #110: Transform Unit Detail Nav to Sticky Navbar & Hide Catalog Cluster Tabs
- **Context & Objective**: Per user request ("pada halaman di gambar, buat agar [unitClusterTabs] itunya hilang, dan [unit-detail-nav-bar] menjadi navbar" referencing `media_1795472972149_a392e302.jpg`), eliminate catalog cluster pills (`#unitClusterTabs`) from displaying on the unit detail subpage, and transform `.unit-detail-nav-bar` into a native top sticky navigation bar.
- **Key Changes Implemented**:
  - **DOM Relocation & Visibility Isolation (`index.html`)**:
    - Moved `#unitNavbarHeader` (containing `#unitClusterTabs` and `.unit-nav-title`) inside `#unitCatalogHub`. When `#unitCatalogHub` is hidden for detail view, `#unitClusterTabs` is automatically hidden without DOM mutation or visual residue.
  - **Toggle Logic Synchronization (`app.js`)**:
    - In `openUnitDetail()`: explicitly enforce `#unitNavbarHeader.style.display = 'none'` alongside `#unitCatalogHub` hiding, and show `#unitDetailView`.
    - In `closeUnitDetail()`: seamlessly restore `#unitNavbarHeader` display and smooth-scroll back to top.
  - **Top Sticky Navbar Styling (`styles.css`)**:
    - Replaced floating card styling of `.unit-detail-nav-bar` with top sticky navbar specs: `position: sticky; top: 0; z-index: 45; border-radius: 0; background: rgba(247, 244, 237, 0.95); backdrop-filter: blur(14px); border-bottom: 1px solid rgba(220, 212, 195, 0.5);`.
    - Refined `.btn-detail-back` (white tactile button with border, icon, and 36px min-height), centered `.unit-detail-nav-title-group` (gold uppercase kicker + bold serif lot ID), and refined `.btn-detail-share` ("Pesan" button with forest green gradient and gold border accent).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #111: Frameless Icon-Only Back Button in Unit Detail Navbar
- **Context & Objective**: Per user request ("hapua tulisan katalog unit, jadi pakai simbol nya aja, dan tanpa frame" referencing `media_1795473046519_313a4527.png`), strip text and frame borders from `.btn-detail-back` in the unit detail top navbar.
- **Key Changes Implemented**:
  - **Icon-Only Structure (`index.html`)**:
    - Removed `<span>Katalog Unit</span>`, retaining only the crisp `<polyline>` chevron back arrow resized to 22x22px with `aria-label="Kembali ke Katalog"`.
  - **Frameless Styling & Ergonomics (`styles.css`)**:
    - Removed border, background, and shadow (`background: transparent; border: none; box-shadow: none;`).
    - Enforced 44x44px minimum touch target (`min-width: 44px; min-height: 44px; border-radius: 50%;`) complying with Rule 5 mobile ergonomics.
    - Added subtle hover/active interaction (`background: rgba(17, 51, 42, 0.06); transform: translateX(-2px);`).
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #112: Multi-Photo Gallery & Fullscreen Lightbox Viewer for Unit Detail
- **Context & Objective**: Per user request ("buat agar terdapat beberapa foto, dan jika di pencet fotonya bisa di lihat" referencing `media_1795473100866_2eea4cce.jpg`), provide multiple interior, exterior, and facility photos for each unit, complete with interactive thumbnail switching and a full-screen high-res photo lightbox modal.
- **Key Changes Implemented**:
  - **Multi-Photo Database & Dynamic Carousel (`app.js`)**:
    - Built `DETAIL_GALLERY_DATABASE` with 5 curated architectural photos per cluster (Fasad Depan, Ruang Tamu / Living Room, Master Suite Bedroom, Grand Gate, dan Clubhouse).
    - Added `renderDetailGalleryThumbnails()`, `setDetailGalleryIndex()`, and `stepDetailGallery()` to drive real-time hero photo switching, active thumbnail highlights, and automatic smooth scrolling.
    - Added `📷 1 / 5` badge counter and `Lihat Foto` zoom pill badge on top of the hero image.
  - **Interactive Lightbox Modal (`index.html`, `app.js`, `styles.css`)**:
    - Added `#unitPhotoLightboxModal`: deep frosted background (`rgba(10, 20, 16, 0.94)`), high-res photo container, responsive header with photo title, lot kicker, photo counter (`1 / 5`), and 44x44px close button.
    - Implemented keyboard/touch navigation with left/right circular nav buttons and bottom thumbnail preview strip.
    - Bound hero photo click directly to `openUnitPhotoLightbox()` for instant fullscreen inspection.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #113: Recommended Units & Interactive Payment Calculator on Unit Detail View
- **Context & Objective**: Per user request ("pada bagian bawah halaman pada gambar, berikan rekomendasi unit, dan terdapat kalkulator hitung seperti dibawah ini: [snippet HTML kalkulator lengkap]"), integrate a curated alternative unit recommendation section and a full interactive investment/payment simulation calculator into the bottom of `#unitDetailView`.
- **Key Changes Implemented**:
  - **Rekomendasi Unit Terkait (`index.html`, `app.js`, `styles.css`)**:
    - Added `#secDetailRecommendations` with `.detail-recom-grid` presenting 3 alternative available lots from `CATALOG_INVENTORY` (same cluster & sister clusters).
    - Rendered dynamic cards with cluster image, lot title, floorplan type, position badge (Hook/Standar), specs (KT, KM, LB, LT), cash price, and direct click-to-view navigation via `openUnitDetail()`.
  - **Kalkulator Simulasi Pembayaran (`index.html`, `app.js`, `styles.css`)**:
    - Added `#secDetailCalculator` containing parameter selectors for Unit (all 30 kavlings across Nagoya, Tokyo, Osaka), Tahap Launching (Pra, Soft, Grand), and Skema Pembayaran (Cash Keras, Cash Bertahap 12 Bln, Cash Bertahap 24 Bln, KPR Bank Mitra).
    - Built interactive KPR sliders for Tenor (5–25 tahun) and Indikasi Bunga (5.0%–11.0% p.a) with live feedback.
    - Implemented calculation engine in `app.js` (`recalculateDetailCalc()`, `onDetailKprSliderChange()`, `orderDetailCalculatedUnit()`):
      - Headline total/monthly payment and sub-label badge.
      - Itemized breakdown: Harga Jual, Booking Fee (mengurangi DP), DP persentase & DP Netto disetor, Sisa dibiayai / pokok KPR, Cicilan/bulan, dan Total Pembayaran Unit.
      - Milestones progress indicators (DP H+7, Pelunasan / Cicilan, Serah Terima BAST).
      - Estimasi Biaya Tambahan: PPN (11%), BPHTB (5% setelah NPOPTKP), Notaris PPAT & Balik Nama, Total Tambahan, dan Estimasi Grand Total.
      - Perbandingan 4 Skema Pembayaran table (`.ctable`) highlighting the active scheme.
      - Synchronized automatically when inspecting any unit via `openUnitDetail()`.
  - **Styling & Ergonomics (`styles.css`)**:
    - Styled `.recom-card-item`, `.calc__inputs`, `.field select` (44px min-height), `.calc__headline` (dark green gradient), `.extra__grid`, and `.compare__scroll` with responsive touch targets and zero horizontal overflow.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #114: Removal of Oversized Footer Logo
- **Context & Objective**: Per user request ("hapus logi besa yg memenuhi tersebut"), remove the oversized 500x500px unconstrained emblem logo that was expanding and overflowing in `.estate-footer-card` at the bottom of the Beranda tab.
- **Key Changes Implemented**:
  - **DOM Cleanup (`index.html`)**:
    - Removed `<img src="assets/drive/logo-tpt.png" alt="Logo The Park Townhouse" class="footer-logo" />` from `.estate-footer-brand` in `#panelBeranda`.
    - Preserved clean centered typography for `.footer-title` ("THE PARK TOWNHOUSE") and `.footer-sub` ("Harmony of Modern Japandi & Tropical Grandeur").
  - **CSS Enforcement (`styles.css`)**:
    - Added explicit style rules for `.estate-footer-brand` (centered flex-column layout), `.footer-logo` (`display: none !important`), and refined serif typography for `.footer-title` and `.footer-sub`.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #115: Edge-to-Edge Sticky Navbar Flush Layout & Zero Top Leakage
- **Context & Objective**: Per user request ("buat yang rapi navbarnya, biar layar scrollnya ga kelihatan yg atas kecil itu" referencing `media_1795480200463_e12739e1.png`), fix the navbar layout across all tabs (Fasilitas, Unit, Surat Cinta, Site Plan, and Unit Detail) so that scrolled content never leaks or peeks through above or around the navbar.
- **Key Changes Implemented**:
  - **Zero Scroll Container Top Gap (`styles.css`)**:
    - Adjusted `.landing-content-scroll` padding from `padding: 10px 12px 20px;` to `padding: 0 12px 20px;`, eliminating the 10px top void through which scrolled cards and photos bled through.
  - **Full-Bleed Sticky Navbar Headers (`styles.css`)**:
    - Standardized `.unit-navbar-header`, `.surat-navbar-header`, `.fasilitas-subpage-header`, `.siteplan-navbar-header`, and `.unit-detail-nav-bar`:
      - Set `margin-left: -12px; margin-right: -12px; width: calc(100% + 24px);` to span edge-to-edge across the screen with zero side margins.
      - Set `position: sticky; top: 0; z-index: 60; border-radius: 0 !important;` to ensure flush contact with the top of the viewport.
      - Set solid background `background: #f7f4ed !important; border-bottom: 1px solid rgba(216, 207, 189, 0.75);` and soft shadow (`box-shadow: 0 4px 16px rgba(22, 36, 28, 0.06);`) so all scrolled content seamlessly slides behind the navbar with zero visual leakage.
    - Updated `.beranda-top-hero-unit` with `margin-top: 0; margin-left: -12px; margin-right: -12px; width: calc(100% + 24px);` for edge-to-edge alignment.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #116: Harmonize Cluster Specs Bar Grid Layout & Action Tile Alignment
- **Context & Objective**: Per user request ("perbaiki layoutnya menjadi rapi" referencing `media_1795480305711_1999370e.png`), harmonize the 6-item cluster specifications bar (`.showcase-summary-bar`) on Beranda so all tiles share a uniform, balanced visual structure.
- **Key Changes Implemented**:
  - **Consistent 6-Item Visual Structure (`index.html`)**:
    - Replaced the awkward standalone button with a matching stat item tile (`.showcase-action-cell`), featuring the same 28x28px rounded icon box (with chevron icon), dynamic count (`#showcaseSeeAllLabel`), and uppercase subtitle (`KATALOG UNIT`).
    - Retained click-to-navigate action calling `switchLandingTab('Unit')`.
  - **Grid Proportion & Typography Refinement (`styles.css`)**:
    - Configured proportional column widths (`grid-template-columns: 0.95fr 1.15fr 1.25fr;`) allowing longer metrics (`60 / 80 m²`, `63–99 m²`, `Lihat Semua 15`) to render comfortably without squishing or wrapping.
    - Standardized typography and icon alignment across both rows with identical heights, baselines, and subtle champagne-to-forest hover micro-interactions.
- **Status**: Completed, Verified & Auto-Pushed.


---

### [2026-11-24] Progress #117: Standardize Unified 58px Navbar Height Across All Tabs
- **Context & Objective**: Per user request ("buat ukuran semua navbar sama dengan ukuran navbar yang ada di beranda"), unify all navbars across the application to match the exact 58px height and vertical padding of the Beranda navbar (`.landing-navbar`).
- **Key Changes Implemented**:
  - **Single-Row Horizontal Navbar Layout (`styles.css`, `index.html`)**:
    - Converted `.fasilitas-subpage-header` and `.siteplan-navbar-header` from bloated multi-row stacked layouts (~90px) into compact single-row horizontal flexbars (`justify-content: space-between; align-items: center;`).
    - Title on the left (`Fasilitas`, `Masterplan`) with elegant 15px serif typography; segmented capsule pill bar on the right with compact 28px height.
  - **Exact 58px Height Standardization (`styles.css`)**:
    - Enforced `height: 58px !important; min-height: 58px !important; max-height: 58px !important; padding: 10px 14px !important;` across all navbars:
      - `.landing-navbar` (Beranda)
      - `.fasilitas-subpage-header` (Fasilitas)
      - `.siteplan-navbar-header` (Site Plan)
      - `.unit-navbar-header` (Unit Catalog)
      - `.surat-navbar-header` (Surat Cinta)
      - `.unit-detail-nav-bar` (Unit Detail View)
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-24] Progress #118: Fix Contrast on Hospitality CTA Button Text
- **Context & Objective**: Resolve user-reported contrast defect ("perbaiki ini agar tulisannya kelihatan" referencing `media_1795481104570_eb8baa9a.png`) where button text inside `.hospitality-cta-card` was invisible.
- **Key Changes Implemented**:
  - **CSS Selector Isolation (`styles.css`)**:
    - Scoped the card description selector to direct child `.hospitality-cta-card > span` so dark green color `#16241c` no longer cascades into child buttons.
    - Explicitly set `color: #ffffff !important;` and `font-weight: 700;` on `.btn-primary-forest` and `.btn-primary-forest span` as well as `.hospitality-cta-card .btn-primary-forest span`.
  - **WCAG High-Contrast Readability**:
    - Ensured "Lihat Selengkapnya" renders with crisp, maximum-contrast pure white text against the deep forest green gradient background.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-24] Progress #119: Unify Standard Button System & Signature Forest Green Color
- **Context & Objective**: Per user request ("baut agar semua button menggunakan style yang sama dan warna yang sama"), harmonize all action and CTA buttons across the entire website into a singular, unified brand aesthetic.
- **Key Changes Implemented**:
  - **Master Unified Button Standard (`styles.css`)**:
    - Standardized all buttons to the signature luxury Forest Green gradient (`background: linear-gradient(135deg, #11332a 0%, #1e4d40 100%) !important`), high-contrast pure white typography (`color: #ffffff !important`), uniform `border-radius: 8px !important`, `min-height: 38px`, and subtle elevation shadow (`box-shadow: 0 2px 8px rgba(17, 51, 42, 0.18)`).
    - Unified hover micro-interaction across all buttons (`background: linear-gradient(135deg, #0d2720 0%, #173d32 100%) !important`, `transform: translateY(-1px)`).
  - **Eliminated Button Inconsistencies**:
    - Replaced mismatched shapes (such as `border-radius: 999px` pills on `.btn-detail-order` & `.btn-detail-wa`, 10px on `.btn-castle-detail`, and 6px on `.btn-recom-view`) with standardized 8px rounded corners.
    - Replaced divergent color themes: WhatsApp neon green (`#25d366` on `.btn-whatsapp-consult`), gold gradients (`#dfb96d` on `.btn-open-surat-modal`), champagne/cream (`.room-card .btn-primary-forest`), and beige/white outlines (`.btn-card-denah`, `.btn--outline`, `.btn-brochure-action`, `.btn-schedule-visit`) with the signature Forest Green aesthetic.
    - Cleaned up orphaned CSS artifacts and confirmed 100% brace syntax balance.
- **Status**: Completed, Verified & Auto-Pushed.

---

### [2026-11-24] Progress #120: Harmonize Siteplan Bottom Statistics Bar Layout & Baseline Alignment
- **Context & Objective**: Resolve user-reported layout defect ("rapikan bagian ini" referencing `media_1795481177884_adfd7593.png`) where statistics columns had staggered vertical number baselines and cramped wrapping.
- **Key Changes Implemented**:
  - **Perfect Horizontal Baseline Alignment (`styles.css`)**:
    - Added `display: flex; flex-direction: column; justify-content: space-between; align-items: flex-start;` to `.siteplan-stat-cell`.
    - Standardized `.stat-name` label height with `min-height: 24px; display: flex; align-items: flex-end; line-height: 1.2;`, ensuring single-line (`KAVLING`, `PRASARANA`) and multi-line (`SARANA & FASILITAS`, `RTH KAWASAN`) labels occupy identical vertical space.
    - Proportional grid column distribution and luxury real estate styling.
- **Status**: Completed, Verified & Auto-Pushed.

---

... [truncated for diff preview]


---

### [2026-12-03] Progress #169: Daily Report 03 December 2026 (`IT-LH-03-DES-2026`) with DevTools Snapshots
- **Objective**: Generate daily report matching the `Laporan_Harian_Divisi_IT_02_Desember_2026_Taufika.pdf` format covering all 3 Dec 2026 work items, technical issues (M-01..M-04), tomorrow's agenda, and Chrome DevTools visual evidence.
- **Deliverables**:
  - [laporan.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/reports/laporan-2026-12-03/laporan.html) and [Laporan_Harian_Divisi_IT_03_Desember_2026_Taufika.pdf](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/reports/laporan-2026-12-03/Laporan_Harian_Divisi_IT_03_Desember_2026_Taufika.pdf) (8 pages, A4).
  - 5 verified Chrome DevTools screenshots in `reports/laporan-2026-12-03/assets/`.
- **Verification**: PDF generated via headless Chrome (803,526 bytes).

---

### [2026-12-03] Progress #170: Room Customizer Gap-Sealing & Connected Layout (`app.js`)
- **Objective**: Keep all rooms on `#detailCustomDenahSec_customLandCanvas` flush-connected with zero blank gaps during render and drag/shrink interactions.
- **Changes**:
  - Moved `shrinkOverlappedRoomsForDrag` and `sealCanvasGaps` to top-level scope in `app.js` right after `roomsTileCanvasWithoutGaps` (was nested inside `pointermove`).
  - `sealCanvasGaps(canvasW, canvasH, priorityExcludeId)` performs 2-pass E/W/S/N directional expansion into adjacent empty strips and is invoked after `shrinkOverlappedRoomsForDrag` and on gapped layouts inside `renderDenahkuStudio` (followed by `clampPropertiesToRooms()`).
- **Verification**:
  - `node -c app.js` exited with code 0.
  - Chrome DevTools on `nagoya B.07` (`440x408`): `sealCanvasGaps` healed the 4-room gapped layout (`beforeHealGapless: false` -> `afterHealGapless: true`, `overlapAfterHeal: null`); dragging `f1_r3` down and back up kept `roomsTileCanvasWithoutGaps(440, 408) === true` with zero overlaps.

---

### [2026-12-03] Progress #171: Multi-Directional Room Drag (Left, Right, Middle) Without Overlap (`app.js`)
- **Objective**: Allow dragged rooms in the customizer studio to be placed on the left, right, or middle of other rooms (in addition to top/bottom) with zero overlap and zero blank gaps.
- **Changes**:
  - Added `rectsOverlap` helper and upgraded `shrinkOverlappedRoomsForDrag` in `app.js` to validate candidate rects against `placedBoxes` (preventing secondary overlaps with static or already-adjusted rooms) and fall back to relocating completely covered rooms into free strips on the opposite side of the dragged room (left, right, above, or below).
  - Added final pairwise overlap invariant check in `shrinkOverlappedRoomsForDrag` after `sealCanvasGaps` so no drag can ever leave overlapping rooms.
- **Verification**:
  - `node -c app.js`: exit code `0`.
  - Chrome DevTools `PointerEvent` drag tests on `nagoya B.07` (`440x408`) for Left (`f1_r3` `-250px`), Right (`f1_r3` `+250px`, `f1_r2` `+190px`), Middle (`f1_r3` `+125, -141`), Up (`f1_r2` `-141px`), and Down (`f1_r2` `+150px`): all returned `gapless: true`, `overlap: null`, `collision: false`.

---

### [2026-12-03] Progress #172: Disconnected ("Terputus") & Auto-Join ("Menyatu") Room Customizer (`app.js`, `styles.css`)
- **Objective**: Allow rooms to be detached/separated ("terputus") when shrunk or moved into open space, while automatically snapping flush ("menyatu") with shared-wall alignment guides (`denahku.com` style) when placed next to another room.
- **Changes**:
  - `app.js` (`renderDenahkuStudio`): Removed forced `sealCanvasGaps` so separated/disconnected room layouts are preserved.
  - `app.js` (`applyRoomEdgeResize`): Enabled shrinking edges without flush neighbors (`!growing && !neighbors.length`), clamped growing edges against distant rooms to prevent overlap, and added `14px` magnetic flush snap to adjacent rooms.
  - `app.js` (`snapRoomDragPosition`, `pointermove`, `shrinkOverlappedRoomsForDrag`): Increased snap threshold to `14px` with collinear wall alignments + flush edge-to-edge joining; allowed non-overlapping drags into open space to move directly without stretching unrelated rooms; removed `sealCanvasGaps` from `shrinkOverlappedRoomsForDrag` and replaced the `roomsTileCanvasWithoutGaps` resize gate with a zero-overlap check.
  - `styles.css` & `app.js`: Added `.canvas-wall-guide` and `renderWallAlignmentGuides` / `clearWallAlignmentGuides` for `denahku.com`-style blue collinear wall guides during drag/resize.
- **Verification**:
  - `node -c app.js`: exit code `0`.
  - Chrome DevTools on `nagoya B.07` (`440x408`): Shrunk `f1_r3` to `120px` (`shrinkOk: true`, `tileAfterShrink: false`), dragged `f1_r3` into open space (`x: 320`, `overlap: null`, `collision: false`), and dragged back near `f1_r2` (`x: 250` flush join, `overlap: null`, `collision: false`).

---

### [2026-12-04] Progress #173: Furniture Metric Dimensions (`widthMm`/`depthMm`), 0–360° Rotation, HTML5 DnD, Collision Rejection, Telemetry & Undo/Redo (`app.js`, `styles.css`)
- **Objective**: Equip every furniture item with `widthMm`/`depthMm` and `0–360°` rotation, native HTML5 drag-and-drop from sidebar to canvas drop point, SAT rotated collision detection (red + reject), live mouse (mm) & zoom telemetry, right-side real-time properties panel, and Undo/Redo for add/delete/move/rotate/resize.
- **Changes**:
  - `app.js` (`ROOM_PROPERTY_CATALOG`, `getPropertyPixelSize`): Added explicit `widthMm` and `depthMm` (`MM_TO_PX = 0.05`, `PX_TO_MM = 20`) and `rotation` (`0–360`) to all catalog and placed furniture items.
  - `app.js` (`getRotatedPropCorners`, `getRotatedPropAABB`, `rotatedRectsOverlap`, `checkPropertiesCollision`, `findRoomFullyContainingRect`): Added SAT rotated-rectangle collision detection and rotated AABB room containment.
... [truncated for diff preview]
  - `app.js` (`onPropertyPaletteDragStart`, `onCanvasPropertyDragOver`, `onCanvasPropertyDrop`): Implemented native HTML5 drag-and-drop placing furniture at exact drop coordinates with red collision preview (`.canvas-drop-preview.is-collision`) and placement rejection on overlap.
  - `app.js` (`renderDenahkuStudio`, `updateStudioMouseCoords`): Added `.studio-telemetry-bar` displaying live mouse coordinates in `mm` and current zoom `%`.
  - `app.js` & `styles.css` (`.studio-canvas-workspace`, `.studio-prop-panel`, `renderFurniturePropertyPanelHtml`): Added right-side properties panel with real-time `widthMm`, `depthMm`, and `rotation` (0–360°) inputs + delete button.
  - `app.js` (`furnitureHistoryByFloor`, `undoFurnitureAction`, `redoFurnitureAction`): Added Undo/Redo toolbar buttons and `Ctrl+Z` / `Ctrl+Y` (`Ctrl+Shift+Z`) shortcuts covering add, delete, move, rotate, and resize.
- **Verification**:
  - `node -c app.js`: exit code `0`.
  - Chrome DevTools on `nagoya B.07`: verified `catalogHasMm: true`, live `coordsText` (`Mouse: 2800 mm, 2240 mm`) & `zoomText` (`Zoom: 71%`), HTML5 DnD drop + red collision rejection (`previewCollisionRed: true`, `rejectedCollisionDrop: true`), real-time `widthMm`/`depthMm`/`rotation` (`70px x 40px`, `rotate(45deg)`), and Undo/Redo across edit, rotate, and delete.

### [2026-12-04] Progress #174: Two-Word Room Names, Property Panel Rename Removal, Empty-Room Save Validation (`app.js`, `styles.css`, `index.html`)

- **Context & Objective**: User asked for (1) all room names in the room customizer shortened to max 2 words, (2) room-name field removed from the properties panel, and (3) error handling so saving a customized layout is blocked while any room is empty (blank name or non-positive dimensions).
- **Key Changes Implemented**:
  - `app.js` (`shortenRoomName`): new helper trims and slices names to 2 words; applied when cloning `DENAHKU_LB_CONFIGS` rooms, creating a new room, and placing a catalog room.
  - `app.js` (`DENAHKU_LB_CONFIGS`, `ROOM_CATALOG_PALETTE`, room-type labels, saved-config fallbacks): every room/spec name rewritten to max 2 words (e.g., `Kamar Utama`, `Dapur Makan`, `Carport 2`, `Master Bath`).
  - `app.js` (`renderRoomInspectorHtml`): removed `.rib-rename-row` / `.rib-rename-input` and all quick-name suggestion pills; deleted `updateRoomName` and `setRoomQuickName`.
  - `app.js` (`findEmptyCustomRooms`, `showCustomLayoutSaveError`, `clearCustomLayoutSaveError`, `refreshEmptyRoomMarks`): detects rooms with empty name or `w`/`l` <= 0 per floor, marks them `.is-invalid-room`, and fills the `#<cid>_saveError` alert with the floor/index list.
  - `app.js` (`saveCustomRoomLayout`, `saveRoomCustomization`): both save paths now block on empty rooms with an error box plus toast; valid saves clear the error and marks.
  - `app.js` (`renderPlacedRoomsHtml`): room names now escaped with `escapeStudioHtml` before rendering (XSS fix for user-typed names).
  - `styles.css`: removed dead rename/suggestion styles; added `.custom-save-error` and `.canvas-room-item.is-invalid-room` (outline, so selected `box-shadow !important` cannot hide it).
  - `index.html`: saved-config example list updated to the shortened names.
- **Verification**:
  - `node --check app.js`: exit code `0`; CSS brace balance `0`.
  - Headless Chrome + CDP on `index.html`: `titlesOverTwoWords: []`, `renameInputs: 0`, `suggestionPills: 0`, blank name shortens to `""`.
  - Save validation: injected empty room detected as `L1#11`, error text shown, `blockedSave: true` on both save paths; valid save writes `theParkDenahkuCustomLayout`, shows success banner, clears marks.
  - Mobile emulation 360/375/390/414 px: error box visible, no horizontal overflow, `errTextLength: 102`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-04] Progress #175: Split Login Screen with Rotating Property Art (`index.html`, `styles.css`, `app.js`)

- **Context & Objective**: User asked to restyle the buyer login page to match a provided design: split card with the form on the left and a large image on the right, compact mobile layout with the image on top, plus automatic image change every 5 seconds using `assets/drive/kawasan-boulevard.jpg`, `assets/drive/gate-senja.jpg`, and `assets/drive/view-gold.jpg`.
- **Key Changes Implemented**:
  - `index.html`: rebuilt `#authView` into `.auth-login-shell` (left `.auth-login-panel`, right `.auth-login-art` with 3 images); removed the dark topbar and Masuk/Daftar tab pills; kept all existing form/account/pending IDs; added forgot-password link, social buttons, and legal footer.
  - `styles.css`: added `.auth-login-*` layout, form restyle, social buttons, footer, and 900px breakpoint (image top with rounded panel overlap); implemented 15s crossfade cycle (`authArtCycle`) so each image shows about 5s, with `prefers-reduced-motion` fallback; removed dead `.auth-tabs`/`.auth-tab` styles.
  - `app.js` (`setAuthMode`): removed tab handling, toggles login-only extras and demo note, updated login heading/subcopy; added `handleForgotPassword` and `handleSocialLogin` toast feedback; `openAuthPage` now resets scroll on `.auth-login-body`.
- **Verification**:
  - `node --check app.js`: exit `0`; CSS brace balance `0`.
  - Headless Chrome + CDP at 1440x900: split panel rendered (`panel 666px`, `art 692px`), all 3 images loaded, no console-visible layout overflow.
  - Rotation: opacity sequence at t0/t5/t10 = `[1,0,0]` -> `[0,1,0]` -> `[0,0,1]` (boulevard -> gate-senja -> view-gold).
  - Responsive 360/375/390/414/768/900/1024/1440 px: `docOverflowX: 0`; register form fits at all widths; at 360x740 register page scrolls (`scrollHeight 992 / clientHeight 740`) with legal footer reachable.
  - Interactions: forgot-password empty and filled toasts, Google toast, empty login submit shows inline error and fits, account mode hides extras and shows profile.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-04] Progress #176: Full-Canvas Save Validation (No Blank Canvas Area) (`app.js`, `styles.css`)

- **Context & Objective**: User asked for error handling so a customized room layout cannot be saved while any floor canvas still has blank area; every canvas must be fully filled with rooms.
- **Key Changes Implemented**:
  - `app.js` (`layoutRoomsInFootprint`): canvas height now hugs the laid-out rooms (`Math.max(1, cursorY)`) instead of a forced 300px minimum, so default floor-2 layouts are truly full.
  - `app.js` (`analyzeCanvasFill`): new validator counts room area vs canvas area, checks all four canvas edges are touched, and rejects overlaps/out-of-bounds with a 0.5% tolerance.
  - `app.js` (`findCanvasGaps`, `refreshCanvasGapMarks`, `showCanvasGapSaveError`): per-floor gap report (coverage %, empty m², overlaps, out-of-bounds), marks the active canvas red and flags gap floors.
  - `app.js` (`saveCustomRoomLayout`, `saveRoomCustomization`): both save paths block with an error box + toast when a canvas is not full; `clearCustomLayoutSaveError` clears gap marks.
  - `app.js` (floor tabs): added `data-floor` attributes used for per-floor gap marking.
  - `styles.css`: added `.custom-land-canvas.has-canvas-gap` and `.denah-floor-btn.has-gap` states.
- **Verification**:
  - `node --check app.js`: exit `0`.
  - Headless Chrome + CDP: defaults for LB 60/70/75/80/95/110 are `full: true`, `coverage: 100`, `gapM2: 0`, `overlaps: 0`, `outOfBounds: 0` on both floors.
  - Deleting one floor-1 room: `findCanvasGaps` reports Lantai 1 at 74.6% (15.75 m² empty), both save paths return blocked, error box shows `Kanvas belum penuh: Lantai 1 ...`.
  - Valid layout: save succeeds, error hidden, canvas/floor marks cleared.
  - Rendered studio UI: canvas border `rgb(179, 38, 30)`, floor-1 tab marked, floor-2 tab unmarked; widths 360/375/390/414 px have no horizontal overflow.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-04] Progress #177: Encrypted Remembered Login (Auto-Fill Email) (`app.js`)

- **Context & Objective**: User asked the login feature to remember users who have logged in so the form fields fill automatically next time, with the stored data encrypted.
- **Key Changes Implemented**:
  - `app.js`: added `AUTH_REMEMBER_KEY` (`theParkAuthRemember`) and `AUTH_REMEMBER_SECRET_KEY` (`theParkAuthRememberSecret`).
  - `app.js` (`hexToBytes`, `textToBytes`, `bytesToText`, `bytesToBase64`, `base64ToBytes`, `getRememberSecretHex`, `xorRememberBytes`): storage/crypto helpers; a random 256-bit local secret is created once per browser.
  - `app.js` (`encryptRememberedProfile`, `decryptRememberedProfile`): AES-GCM with a random 12-byte IV and base64 payload; XOR fallback for `file://` where `crypto.subtle` is unavailable. Secret and ciphertext are stored separately.
  - `app.js` (`rememberAuthProfile`): saves name/email/phone/loginAt after successful login or registration; the password is never stored.
  - `app.js` (`fillRememberedLoginEmail`): decrypts the stored profile and fills the email field only when empty; called from `setAuthMode` when the login form opens (including after logout and full page reload).
- **Verification**:
  - `node --check app.js`: exit `0`.
  - Headless Chrome + CDP: register saved remember blob with `alg: aes-gcm`; raw localStorage did not contain the plaintext email; decrypt returned `budi.uji@example.com` / `Budi Pembeli`; secret key 64 hex chars.
  - Logout then open login: email auto-filled, password field empty; manually typed email is not overwritten.
  - Re-login rotates IV/ciphertext and still decrypts the same email; tampered ciphertext returns `null`.
  - Full page reload keeps the session and auto-fills email after logout; forced-XOR blob round-trip decodes correctly.
- **Status**: Implemented and verified locally. Password is intentionally not remembered. Encryption is at-rest only (local secret), not protection against XSS or device access. Not committed; no push.

### [2026-12-04] Progress #178: Tightened Unit Showcase Frame Spacing on Site Plan, Fasilitas, and Detail Unit (`app.js`, `styles.css`)

- **Context & Objective**: User asked to reduce the oversized gap before and after the relocated `#secBerandaUnitShowcase` frame on the Site Plan, Fasilitas, and Detail Unit pages.
- **Key Changes Implemented**:
  - `app.js` (`unitShowcaseRelocator.place`): marks the active host (`panelSitePlan`, `panelFasilitas`, or `unitDetailView`) with `has-unit-showcase` and removes it from other hosts when the showcase moves.
  - `styles.css`: showcase margins changed from `16px` top plus `104-115px` bottom to `4px` top and `0` bottom; the previous container bottom padding (`siteplanPageContainer`, fasilitas hub/subpage, unit detail dome sheet) is cut to `4px` while the showcase is hosted.
  - `styles.css`: added page-level bottom clearance for the pinned bars (`#panelSitePlan.has-unit-showcase` 125px, `#panelFasilitas.has-unit-showcase` 81px); detail keeps its existing 76px view padding.
- **Verification**:
  - `node --check app.js`: exit `0`; CSS brace check: `problems: 0`.
  - Headless Chrome 390px: visual gap above the frame dropped to 8px on all three pages (was 120px site plan/fasilitas, 131px detail); gap below is 125px site plan, 81px fasilitas, 76px detail (was 294/104/191).
  - Relocation cycle: class follows Site Plan -> Fasilitas -> Detail Unit and is removed on Beranda; original site plan padding 190px returns when unhosted.
  - Widths 360/375/390/414 and 768/1024/1440: no horizontal overflow; showcase width 1152px max at desktop.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-04] Progress #179: Multi-Account Encrypted Credential Autofill and Password Reset (`app.js`, `index.html`, `styles.css`)

- **Context & Objective**: User asked login to remember email and password, keep stored data encrypted, support several accounts on one device with an account selector, provide a forget option, and add a working forgot-password flow.
- **Key Changes Implemented**:
  - `app.js`: new credential store `theParkAuthCredentials` (v2) encrypted with AES-256-GCM using a non-extractable `CryptoKey` generated once and kept in IndexedDB (`theParkAuthSecureStore`). Fallback: AES-GCM with a local secret, then XOR only when `crypto.subtle` is unavailable. No password or email is written as plaintext.
  - `app.js` (`loadSavedAccounts`, `persistSavedAccounts`, `rememberAuthCredential`, `updateSavedAccountPassword`): per-user records `{name,email,phone,password,savedAt,lastUsedAt}`, max 5 accounts, newest first, upsert by email.
  - `app.js` (`getAuthUsers`, `saveAuthUsers`): the account registry `theParkAuthUsers` is now encrypted with the same device key; legacy plaintext arrays are migrated on first read.
  - `app.js`: active session moved from localStorage to sessionStorage so no session email stays in persistent storage; same-tab reload keeps the login, closing the tab ends it. Legacy localStorage session is migrated automatically.
  - `app.js` (`fillRememberedLoginCredentials`, `applySavedAccount`, `forgetSavedAccount`): login form auto-fills the most recent account, the dropdown fills any chosen account, and "Lupakan akun" deletes only the selected credential.
  - `app.js` (`handleForgotPassword`, `submitPasswordReset`, reset mode in `setAuthMode`): real local reset flow with email lookup, minimum length, confirmation match, new salt and passHash, and saved-credential password refresh.
  - `index.html`: added `#authSavedAccountsRow` with `#authSavedAccounts` select and forget button, plus `#authResetForm`; updated the demo note.
  - `styles.css`: added saved-account card, full-width select, footer hint, 44px forget target, and reset copy styles.
- **Verification**:
  - `node --check app.js`: exit `0`; CSS brace balance `3861/3861`.
  - Headless Chrome + CDP, 40 checks passed: register, AES-256-GCM device blob (`alg: aes-256-gcm-device`), non-extractable 256-bit key, no plaintext email/password in localStorage, auto-fill both fields after logout, newest account wins, dropdown switches between two accounts, forget removes one only, forgot-password updates hash and saved credential, old password rejected, new password logs in, no horizontal overflow and 44px tap target at 360/375/390/414 px.
  - 15 extra checks passed: session survives same-tab reload, logout from account panel autofills, legacy #177 email profile migrates with empty password, plaintext user registry migrates to encrypted blob, legacy remember blob removed, migrated user logs in, tampered ciphertext yields zero accounts, restored ciphertext decrypts again.
  - Screenshots reviewed at 390px for login and reset layouts.
- **Status**: Implemented and verified locally. Not committed; no push. Security limit: the device key lives in this browser profile, so encryption is at-rest only. It does not stop XSS or someone with access to the unlocked device; a real production app should use a backend and platform credential manager. The local reset is demo-only because there is no backend verification channel.

### [2026-12-04] Progress #180: Compact Unit Detail Layout and Framed Calculator Inputs (`styles.css`)

- **Context & Objective**: User asked to tidy and compact the Unit Detail page, improve visual neatness, and turn `.calc__inputs` into a distinct framed panel. CSS-only change; markup, IDs, forms, and interactions untouched.
- **Key Changes Implemented**:
  - `styles.css` (`.unit-detail-dome-sheet`): top padding 26px -> 24px and gap 16px -> 14px to tighten vertical rhythm.
  - `styles.css` (`.unit-share-referral-card--symbols`): added horizontal centered row layout (`flex-direction: row`, `gap: 8px`, `padding: 10px 12px`); the five share buttons previously stacked with no rule.
  - `styles.css` (`.detail-schemes-grid`, `max-width: 599px`): mobile payment schemes now a horizontal snap scroller (`flex`, `overflow-x: auto`, `scroll-snap-type: x mandatory`, edge bleed `margin: 0 -16px`), each card `flex: 0 0 82%` with a next-card peek.
  - `styles.css` (`.calc__inputs`): framed panel (`background: #fffdf9`, `1.5px solid #d9cdb8`, `12px` radius, `0 14px 14px` padding, subtle shadow, hidden overflow) plus `.calc__inputs-title` header strip (`#f4eddf` background, uppercase label, bottom border) so the parameter block reads as one unit.
  - `styles.css` (`.unit-detail-calc-wrapper .extra`, `.compare`): removed nested card chrome (transparent background, no border/radius/shadow, dashed top divider) so they sit inside the calculator section instead of looking like separate cards.
  - `styles.css` (`min-width: 900px`): calculator becomes 2-column grid `minmax(280px, 340px) minmax(0, 1fr)` with sticky `.calc__inputs` at `top: 78px`; extra fees grid 4 columns; compare cards grid 2 columns.
  - `styles.css` (`min-width: 1000px`): dome sheet children capped at `1120px` and centered; description paragraphs `78ch`; share symbols panel `max-width: 420px`.
- **Verification**:
  - `node --check app.js`: exit `0`; CSS brace balance depth `0`, 31,463 lines.
  - Mobile 390px: total height 10,608 -> 10,108; share card 286 -> 66px one row; schemes section 442 -> 218px; calculator section 1,656 -> 1,623px; `.calc__inputs` 158px framed.
  - Widths 360/375/390/414: no horizontal overflow; totals 10,387/10,171/10,108/9,925; share buttons one row with 44x44 tap targets; scheme scroller active internally.
  - Interactions intact: cash headline `Rp 390.000.000`; KPR sliders visible with `Rp 4.634.846`; cash-12 `Rp 35.208.333`; KPR compare card active.
  - Desktop 1440px: total 8,837 -> 8,080; content 1,120px centered; calc columns `340px 730px`; inputs sticky; compare `539px 539px`; extra 4 columns; no overflow.
  - No console page errors in any run.
- **Status**: Implemented and verified locally. CSS-only. Not committed; no push. Limitation: page still long on mobile because the customizer and nearby POI map content are inherently large; no content removed.

### [2026-12-04] Progress #181: Intrinsic Auto Layout for Unit Detail (`styles.css`)

- **Context & Objective**: User asked the Unit Detail page to use an auto layout. Fixed breakpoint grids and the mobile horizontal scheme scroller were replaced with content-driven, intrinsic layouts that reflow at any width.
- **Key Changes Implemented**:
  - `styles.css` (`.detail-schemes-grid`): removed the 1-column/3-column breakpoints and the max-599px flex scroller; now `repeat(auto-fit, minmax(min(100%, 150px), 1fr))`, cards wrap and stretch automatically.
  - `styles.css` (`.extra__grid`, `.extra__item`, `.extra__item--total`): switched from a 2-column grid to `flex-wrap` with `flex: 1 1 130px`; the total row uses `flex: 1 1 100%`. Avoided a spanning grid item that previously forced empty tracks and shrank the fee cards.
  - `styles.css` (`.detail-compare-card-grid`): flex column plus 900px 2-column override replaced with `repeat(auto-fit, minmax(min(100%, 240px), 1fr))`.
  - `styles.css` (`.calc`): fixed 340px-plus-rest grid replaced with `repeat(auto-fit, minmax(min(100%, 300px), 1fr))`; columns form only when the container allows. Sticky `.calc__inputs` moved to a single 760px query (active only when two columns exist).
  - `styles.css` (`.unit-detail-metrics-grid`, `.milestones`, `.unit-detail-quick-strip`, `.usr-grid`, `.detail-specs-circle-row`): all converted to `auto-fit`/`minmax`; removed the 600px metrics override and 720px `usr-grid` override. Spec badges capped at 520px and centered so they stay grouped on wide screens.
  - `styles.css` (`.unit-detail-dome-sheet>*`): the 1000px-only max-width cap became unconditional `max-width: 1120px` with auto margins; share panel cap 420px and `78ch` description width are also unconditional.
- **Verification**:
  - `node --check app.js`: exit `0`; CSS brace balance depth `0`, 31,405 lines.
  - Chrome CDP at widths 360/375/390/414/600/768/900/1024/1280/1440: `docOverflowX: 0` and `viewOverflowX: 0` at every width.
  - Observed track changes: schemes 1 column at 360-375, 2 at 390-414, 3 at 600+, 3 stretched at 1440; extra fees 2 per row at mobile, 3 stretched at 1440 with total full width; compare 1 at 390, 2 at 600-768, 4 at 1280-1440; calc 1 column below 768, 2 columns from 768, sticky inputs from 760.
  - Sheet child max width 1120 at 1280/1440; full width below that.
  - Scheme interaction intact: KPR `Rp 4.634.846` with sliders, Cash 12 `Rp 35.208.333` with sliders hidden. No console errors.
  - Screenshots reviewed at 390 and 1440 for schemes, calculator, extra fees, and compare sections.
- **Status**: Implemented and verified locally. CSS-only. Not committed; no push. Trade-off: at 360-390px the scheme cards wrap into rows, so the page is about 190-300px taller than the previous horizontal-scroller version.

### [2026-12-04] Progress #182: Compact Scrollable 12-POI Frame on Unit Detail (`styles.css`, `app.js`)

- **Context & Objective**: User asked to restore the `unit-detail-section-card` frame for the 12 facility points to its original look and make the frame smaller but tidy by letting the 12 points scroll. Scope confirmed: only this frame; the auto layout from #181 stays for the rest of the page.
- **Key Changes Implemented**:
  - `styles.css` (`.unit-poi-radius-grid`): added a vertical scroll box with `max-height: 280px`, `overflow-y: auto`, `overscroll-behavior: contain`, thin scrollbar styling, iOS touch scrolling, and an inset bottom shadow as a scroll cue. The 1-column and 480px 2-column breakpoints are unchanged.
  - `styles.css` (`.unit-poi-radius-grid:focus-visible`): added a gold focus ring for keyboard scrolling.
  - `app.js` (nearby radius template): the grid is now `tabindex="0"` with an `aria-label`; the hint text now says the list can be scrolled to see all 12 points.
  - The frame itself keeps its original `unit-detail-section-card` styling (14px 16px padding, 12px radius); #181 never changed this frame.
- **Verification**:
  - `node --check app.js`: exit `0`; CSS brace balance depth `0`, 31,429 lines.
  - Chrome CDP at 360/390/480/768/1440: `docOverflowX: 0`; the grid is `overflowY: auto`, `maxHeight: 280px`, `scrollHeight` 1,308 / 1,241 / 982 / 572 / 483 versus `clientHeight` 280, so it scrolls at every width; `scrollTop` moves from 0 to 120; all 12 cards remain.
  - Columns: 1 below 480px, 2 from 480px up. Section height at 390px is 1,167px (previously about 2,115px); page height 9,350px (was 10,299px).
  - Screenshots reviewed at 390 and 1440 for the box, the scrolled state, and the bottom edge cue. No console errors.
- **Status**: Implemented and verified locally. Not committed; no push. Note: the box intentionally clips a partial card at the bottom edge to signal more content.

### [2026-12-04] Progress #183: Official Economy/Downgrade Prices and Rp 0 Fix (`app.js`, `index.html`)

- **Context & Objective**: User reported economy-package unit prices still showing 0 and asked to replace them using `PriceList permintaan Miss Fika OK (1).xlsx` (30 units, "Opsi Downgrade"). The economy package previously used placeholder 8% discounts; the fix wires the official per-unit downgrade CK/CT12/CT24/KPR for the lower LB option and removes every Rp 0 price in economy flows.
- **Key Changes Implemented**:
  - `app.js`: added `ECONOMY_DOWNGRADE_PRICES` (30 rows, cluster + lot id + lower LB + downgrade CK/CT12/CT24/KPR) parsed from the Excel; higher LB option keeps the regular November pricelist.
  - `app.js`: added `getUnitDowngradeData(cluster, lotId)` and `getUnitActivePricing(cluster, lotId)`; the active pricing honors the selected economy LB option (`ecoSelectedLb`) and reports `isDowngrade` plus available `options`.
  - `app.js`: added `resolveCatalogUnit(clusterKey, unitId)` and used it in `openUnitDetail`; units are normalized per cluster instead of falling back across clusters, which was the root cause of Rp 0 on Osaka A.01 and Nagoya-sold prices leaking into Tokyo/Osaka detail pages.
  - `app.js`: `getUnitPackageMeta` now shows the selected economy LB; `selectBerandaLot`, eco LB option buttons, `showSiteplanUnitPreview`, `buildBookingOrder`, and the unit-detail calculator all read `getUnitActivePricing` so inspector, preview, booking, hero price, sticky price, cicilan estimate, and calculator agree.
  - `app.js`: sold units with price <= 0 now render "Terjual" / "Unit terjual" instead of "Rp 0 Juta".
  - `app.js`: `PACKAGE_TIER_CONFIG.ekonomis.priceSummary` set to `Mulai Rp 645 Juta`; `PACKAGE_TIER_LOTS.ekonomis` chip prices updated from the Excel (e.g. Nagoya B.02-B.04 Rp 645 Juta, Tokyo B.3 Rp 835 Juta, Osaka A.07 Rp 970 Juta).
  - `index.html`: economy package card price label changed from `Mulai Rp 650 Juta` to `Mulai Rp 645 Juta`; the remaining "Rp 0,-" at line 4175 is the free-registration stat, not a unit price.
- **Verification**:
  - `node --check app.js`: SYNTAX_OK.
  - Price check via CDP (`scratch/economy-price-check.mjs`): 30 Excel downgrade rows all match the UI (31 siteplan lots checked; the only non-match is the nagoya/A.07b alias marker, which has no Excel row and resolves to A.07); 0 evaluation errors.
  - Higher LB option check: Nagoya B.02 lower 60 m² / Rp 645 Juta, higher 75 m² / Rp 650 Juta; booking order under economy returns `tierLabel: Ekonomis`, `lb: 60`, `price: 645000000`, `priceText: Rp 645.000.000`.
  - Unit detail under economy: Nagoya B.02 60 m² / Rp 645 Juta, Tokyo B.3 60 m² / Rp 835 Juta (correct cluster), Osaka A.1 70 m² / Rp 935 Juta (correct cluster), sold Nagoya A.01 shows "Terjual".
  - Regression without package (`scratch/economy-regression-check.mjs`): regular prices unchanged (Nagoya B.02 75 / 650 / 683 / 748 / 683; Tokyo B.3 60 / 775 / 814 / 892 / 814); previews and chips show regular prices.
  - Zero scan (`scratch/economy-zero-scan.mjs`): no Rp 0 in economy inspector or unit detail hero; the only matched zero text is the free-registration stat; no console errors.
  - UI check (`scratch/economy-ui-check.mjs`) at 360/390/414/1440: horizontal overflow 0 and clipped eco-LB buttons 0 at every width; buttons read "Opsi LB 60 m² Rp 645 Juta" and "Opsi LB 75 m² Rp 650 Juta"; screenshots saved as `scratch/economy-eco-lb-<width>.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

---

### [2026-12-04] Progress #174: Compact Horizontal `.denah-lb-section` on Unit Detail (`app.js`, `styles.css`)
- **Objective**: Reduce vertical stacking and verbose copy in `.denah-lb-section` on the unit detail page.
- **Changes**:
  - `app.js` (`renderDenahkuStudio`): Shortened `.denah-lb-eyebrow`, `.detail-sec-desc`, and `.denah-lb-note` copy; removed redundant `N/A` sublabels.
  - `styles.css`: Styled `.denah-lb-body` as a horizontal flex row (`align-items: center`, `flex-wrap: wrap`) so LB chips and `.denah-lb-note` sit side-by-side; converted `.denah-lb-grid` to flex-wrap pills and `.denah-lb-btn` to compact horizontal chips (`min-height: 36px`, `flex-direction: row`).
- **Verification**:
  - `node -c app.js`: exit code `0`.
  - Chrome DevTools on `nagoya B.07` (`secHeight: 89px`, `sideBySide: true`, `btnHeight: 36px`) and `tokyo B.03` (`secHeight: 119px`, `btnHeight: 36px`).

---

### [2026-12-04] Progress #185: Daily Report 04 December 2026 (`IT-LH-04-DES-2026`) with DevTools Snapshots
- **Objective**: Generate daily report matching `Laporan_Harian_Divisi_IT_03_Desember_2026_Taufika.pdf` covering all 4 Dec 2026 work items (Paket Ekonomis Excel pricing + Rp 0 fix, detached/auto-join rooms, mm furniture + 0–360° rotation + HTML5 DnD + SAT collision + telemetry + Undo/Redo, and compact `.denah-lb-section`), technical issues (M-01..M-04), tomorrow's agenda, and 6 Chrome DevTools snapshots.
- **Deliverables**:
  - [laporan.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/reports/laporan-2026-12-04/laporan.html) and [Laporan_Harian_Divisi_IT_04_Desember_2026_Taufika.pdf](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/reports/laporan-2026-12-04/Laporan_Harian_Divisi_IT_04_Desember_2026_Taufika.pdf) (9 pages, A4, 906,719 bytes).
  - 6 verified Chrome DevTools screenshots in `reports/laporan-2026-12-04/assets/`.

---

### [2026-12-04] Progress #186: Compact Unit Detail Page (`#unitShareSection`, `.usm-tags`, & Customizer Launcher Button)
- **Objective**: Make `#unitDetailView` more compact by fixing vertical stacking in `#unitShareSection`, tidying `.usm-tags` into a compact grid, and collapsing `#detailCustomDenahSec` behind a launcher button until clicked.
- **Changes**:
  - `styles.css`: Added `.unit-share-referral-card.unit-share-referral-card--symbols` (`flex-direction: row`, centered, wrapped) so the 5 share buttons sit in a single horizontal row; converted `.usm-tags` to a 2-column grid (3-column at `>= 720px`) with compact `.usm-pill` styling; tightened `#unitDetailView .unit-detail-section-card` padding (`12px`).
  - `app.js` & `styles.css` (`detailCustomDenahExpanded`, `toggleDetailCustomDenah`, `renderUnitDetailFloorplanAndCustomizer`): Unit detail now opens with `.detail-customizer-launcher` (`Buka Kustomisasi Ruang`); clicking expands the full Denahku studio with a `Tutup` toggle button.
- **Verification**:
  - `node -c app.js`: exit code `0`.
  - Chrome DevTools at `390px` on `nagoya B.07`: `overflowX: 0`, `shareHeight: 66`, `shareSingleRow: true`, `usmCols: 2`, `initialLauncher: true`, `initialCanvas: false`, `afterClickCanvas: true`, `hasCloseBtn: true`, `afterCloseLauncher: true`.

---

### [2026-12-05] Progress #187: Restore Previous Unit Detail Design & Fix Beranda Top Hero Frame (`styles.css`, `app.js`)
- **Objective**: Revert the compact Unit Detail changes from `5d622ee` back to the previous design and restore the collapsed top hero frame on Beranda (`#berandaTopVideoBanner` / `.beranda-top-hero-unit`).
- **Root Cause**: An unclosed `.persona-unit-info {` rule with truncated diff text at line 23892 of `styles.css` caused `brace depth: 1`, invalidating all subsequent rules including `#panelBeranda .beranda-top-hero-unit { flex: 0 0 auto !important; }` and collapsing Beranda's top frame to `0px` height.
- **Changes**:
  - `styles.css`: Restored `.persona-unit-info`, `.persona-unit-name`, `.persona-unit-desc` at line 23892 (`brace depth: 0`).
  - `app.js` & `styles.css`: Reverted the `5d622ee` Unit Detail overrides (removed `.detail-customizer-launcher`, 2-col `.usm-tags`, `.unit-share-referral-card--symbols` row override, and `#unitDetailView .unit-detail-section-card` padding override).
- **Verification**:
  - `node -c app.js`: exit code `0`; `styles.css` brace depth `0`.
  - Chrome DevTools on `Beranda` & `nagoya B.07`: `bannerHeight: 229`, `heroUnitHeight: 610`, `flex: "0 0 auto"`, `overflowX: 0`, `detailHasStudioDirectly: true`, `detailHasLauncher: false`.

---

### [2026-12-05] Progress #188: Shorten Spacing Before `#secBerandaUnitShowcase` on Site Plan, Fasilitas & Detail Unit (`styles.css`)
- **Objective**: Reduce the large blank gap (~120–131px) above `#secBerandaUnitShowcase` when relocated to the bottom of `#panelSitePlan`, `#panelFasilitas`, and `#unitDetailView`.
- **Changes**:
  - `styles.css`: Added `:has(> #secBerandaUnitShowcase)` rules setting `padding-bottom: 8px !important` on `.siteplan-page-container`, `.fasilitas-main-hub`, `.fasilitas-subpage`, and `.unit-detail-dome-sheet`, and tightened `#secBerandaUnitShowcase` `margin-top` from `16px` to `8px` on those 3 pages (total gap `16px`).
- **Verification**:
  - `styles.css` brace depth `0`.
  - Chrome DevTools on `SitePlan`, `Fasilitas`, and `UnitDetail` (`nagoya B.07`): all 3 report `prevPaddingBottom: "8px"`, `scMarginTop: "8px"`, `overflowX: 0`.

---

### [2026-12-05] Progress #189: Compact POI Frame, Collapsed Room Customizer, Locked LB Text, Cluster Access Copy & Sticky Price Sync (`app.js`, `styles.css`, `index.html`)
- **Context & Objective**: Five Unit Detail fixes: shrink the `unit-poi-radius-grid` frame, gate the room customizer behind a button, make locked LB labels readable, restrict Boulevard copy to Tokyo/Osaka (Nagoya uses Clubhouse), and sync `unit-detail-sticky-bar` price with the selected payment scheme.
- **Key Changes Implemented**:
  - `styles.css` (`.unit-poi-radius-grid`): restored a 280px vertical scroll box (`overflow-y: auto`, `overscroll-behavior: contain`, thin scrollbar, `:focus-visible` gold ring) so the 12 POI cards no longer stretch the section.
  - `app.js` (`detailCustomDenahExpanded`, `renderUnitDetailFloorplanAndCustomizer`, `toggleDetailCustomDenah`): Unit Detail now renders a compact launcher card with a 44px "Buka Kustomisasi Ruangan" button; the Denahku studio only mounts after the click and includes a "Tutup Kustomisasi" button. State resets on every `openUnitDetail`.
  - `app.js` (`recalculateDetailCalc`): sticky bar now follows the scheme result, e.g. Cash 12 changes `Rp 1095 Juta` to `Rp 1150 Juta`, Cash 24 to `Rp 1259 Juta`, KPR shows `KPR Rp 7,8 Jt/bln`; cash-keras keeps the original cicilan estimate.
  - `styles.css` (`.denah-lb-btn.is-locked.is-active strong`): forced white text on the dark active locked button, fixing the invisible "LB 110 m²" label caused by the later `:disabled strong` grey rule.
  - `index.html` (`#detailAccessTag`) and `app.js`: hero tag, story paragraph, comparison block, and site plan road row use "Akses Clubhouse" / "Jalur Utama Klaster" for Nagoya; Tokyo/Osaka keep "Akses Boulevard Row 10m". Inventory and saved-unit cards also show "Clubhouse" for Nagoya.
- **Verification**:
  - `node --check app.js`: exit `0`; CSS brace depth `0`.
  - Chrome CDP at 360/390/414/1440: no horizontal overflow; launcher button 44px (full width on mobile, auto at 1440); POI grid `clientHeight 280` vs `scrollHeight 1241`, scroll moves; locked LB label white on forest gradient; close button 44px.
  - Scheme click-through: sticky `Rp 1095 Juta` (cash-keras) -> `Rp 1150 Juta` / `Cicilan Rp 59,3 Jt × 12` (cash-12) -> `Rp 1259 Juta` / `Cicilan Rp 34,2 Jt × 24` (cash-24) -> `Rp 1150 Juta` / `KPR Rp 7,8 Jt/bln` (KPR).
  - Nagoya B.07/B.02: tag "Akses Clubhouse", story "Akses dekat Clubhouse Utama", road row "Row 10 Meter (Jalur Utama Klaster)" for B.02. Tokyo B.3 and Osaka A.1 keep Boulevard copy. No page console errors.
  - Customizer: launcher shown first, studio hidden; after click studio + close button mount (section 157px -> 1835px); close returns to 157px launcher.
- **Status**: Implemented and verified locally. Not committed; no push.

---

### [2026-12-05] Progress #190: Fix Double Bottom Bar on Unit Detail (`app.js`)
- **Context & Objective**: User reported two stacked bottom bars on Unit Detail (landing bottom nav behind the `unit-detail-sticky-bar`) plus the "Pintu Awal" widget, captured in `Screenshot 2026-12-05 104242.png`.
- **Root Cause**: `orderCurrentDetailUnit()` and `selectDetailCompareScheme`-adjacent order buttons call `saveCurrentConfigToStorage()`, which called `updateBottomBarVisibility()`. That function always set `landingBottomBar` and `floatingReturnWidget` back to visible, overriding the `display: none !important` applied by `openUnitDetail()` while the detail page was still open.
- **Key Changes Implemented**:
  - `app.js` (`updateBottomBarVisibility`): detects an open `#unitDetailView` first. It still records saved state (`has-saved-config`, `is-visible` class) but keeps `landingBottomBar` and `floatingReturnWidget` hidden with inline `!important` while detail is open.
  - `closeUnitDetail()` is unchanged: removing the inline display restores the bar and Pintu Awal after returning to the landing page.
- **Verification**:
  - Reproduced before fix: after `saveCurrentConfigToStorage()` on open detail, bar `none -> flex`, widget `none -> block`.
  - After fix: detail open + Book Now + Batal keeps bar `none`, widget `none`, sticky bar `flex`; closing detail restores bar `flex`, widget `block`, detail `none`.
  - `node --check app.js` OK; no console errors at 390px. Screenshot `scratch/detail-double-bar-fixed-390.png` shows only the sticky bar.
- **Status**: Implemented and verified locally. Not committed; no push.

---

### [2026-12-05] Progress #191: Remove PPN 11% from Unit Detail Extra Fees (`index.html`, `app.js`)
- **Context & Objective**: User asked to delete the PPN 11% item from "Estimasi Biaya Tambahan" on Unit Detail.
- **Key Changes Implemented**:
  - `index.html`: removed the `PPN (11%)` / `#detailExtraPpn` row from `.extra__grid`; the disclaimer now reads "Harga belum termasuk BPHTB, notaris & biaya KPR" (PPN clause removed).
  - `app.js` (`recalculateDetailCalc`): removed `ppn` from `totalTambahan` and `grandTotal`; dropped the `#detailExtraPpn` DOM update. Total now equals BPHTB + notaris.
- **Verification**:
  - `node --check app.js` OK.
  - Chrome CDP at 390px, Nagoya A.02: Cash Keras shows BPHTB `Rp 43.250.000`, Notaris `Rp 15.000.000`, Total `Rp 58.250.000`, Grand `Rp 983.250.000`; no `PPN` text in the DOM. KPR shows BPHTB `Rp 45.562.500`, Total `Rp 60.562.500`, Grand `Rp 1.031.812.500`. No console errors.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #192: Replace C1-C3 POI Badges with Facility Icons (`app.js`, `styles.css`)
- **Context & Objective**: User reported that the 12 POI cards on Unit Detail showed `C1`/`C2`/`C3` circle badges instead of symbols representing the actual building/facility.
- **Key Changes Implemented**:
  - `app.js`: added `getDetailPoiIconSvg(poi)` returning inline line icons mapped from `poi.cat` and `shortName` (clubhouse building, golf flag, security shield, tennis ball, road, graduation cap, cutlery, shopping bag, medical cross, government landmark, fallback pin).
  - `app.js`: each `.prc-icon` now renders the facility SVG and carries `circle-${poi.circle}` for tier color; removed the `prc-circle-badge` markup.
  - `styles.css`: removed `.prc-circle-badge` rules; added `.prc-icon.circle-1/2/3` tint and border colors (gold, green, dark green).
- **Verification**:
  - `node --check app.js` OK.
  - Chrome CDP (cache disabled) at 390px and 1440px, Nagoya A.02: 12/12 cards render an SVG, `leftoverBadge: false`, no `C1/C2/C3` text in the grid, icon boxes 32x32, no horizontal overflow, no console errors. Screenshots: `scratch/poi-icons-390.png`, `scratch/poi-icons-1440.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #193: Compact Material Strip Grid on Unit Detail (`app.js`, `styles.css`)
- **Context & Objective**: User asked to make `.unit-surat-material-strip` more attractive and space-efficient; the six material pills previously stacked into six full-width rows.
- **Key Changes Implemented**:
  - `app.js` (`getSuratCintaExcerptForUnit`): added `short` labels to each material point (e.g. "Beton K-225 + Footplat", "Granit 60x60 cm"); full title and description remain in the `title` tooltip.
  - `app.js`: added `getMaterialPointIconSvg(title)` with material-specific icons (concrete layers, brick wall, floor grid, window, water drop, lock, check fallback).
  - `app.js`: strip markup now has a `.usm-head` with label plus "6 Standar" count badge; `.usm-pill` renders icon plus short text.
  - `styles.css`: `.usm-tags` changed to a 2-column grid (3 columns at >=900px) with tighter padding, 10.5px labels, and compact 14px icon chips; removed `.usm-dot`.
- **Verification**:
  - `node --check app.js` OK.
  - Chrome CDP (cache disabled), Nagoya A.02: 360px strip 157px tall, 390px 146px, 414px 146px (3 rows), 1440px 91px (2 rows); 6/6 icons render, no horizontal overflow, no console errors. Screenshots: `scratch/material-strip-360.png`, `-390.png`, `-414.png`, `-1440.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #194: Move Cluster Comparison Section Into Description Block (`index.html`)
- **Context & Objective**: User asked for `#detailClusterComparisonSec` (`.unit-detail-section-card`) to sit inside the `.detail-desc-block` frame.
- **Key Changes Implemented**:
  - `index.html`: moved the `#detailClusterComparisonSec` card from the standalone section list into `.detail-desc-block`, directly after `#detailStoryDesc`; removed the now-empty placeholder comment.
  - Rendering is unchanged: `renderUnitDetailFullExtensions()` still populates the card by id.
- **Verification**:
  - Chrome CDP (cache disabled), Nagoya A.02: `parentClass: "detail-desc-block"` at 360px, 390px, and 1440px; card is populated, left edge matches the description paragraph, 6px gap, no horizontal overflow, no console errors. Screenshots: `scratch/desc-comp-360.png`, `-390.png`, `-1440.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #195: Horizontal Share/Referral Card Layout (`styles.css`)
- **Context & Objective**: User asked the `.unit-share-referral-card--symbols` layout to run sideways instead of stacking downward, to save vertical space on Unit Detail.
- **Key Changes Implemented**:
  - `styles.css`: added `.unit-share-referral-card--symbols` with `flex-direction: row`, `flex-wrap: wrap`, `align-items: center`, `justify-content: center`, `gap: 10px`, and `padding: 10px`.
- **Verification**:
  - Chrome CDP (cache disabled), Nagoya A.02 at 360, 390, 414, 1440px: all 5 buttons in one row, card height 66px, buttons 44x44, minimum gap 10px, no horizontal overflow, no console errors. Screenshots: `scratch/share-row-360.png`, `-390.png`, `-414.png`, `-1440.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #196: Fit Share/Referral Card Width to Button Row (`styles.css`)
- **Context & Objective**: On desktop the share/referral card still spanned the full content width, leaving large empty space around the button row.
- **Key Changes Implemented**:
  - `styles.css`: at `min-width: 600px`, `.unit-share-referral-card--symbols` now uses `width: fit-content`, `max-width: 100%`, and `margin-inline: auto`; mobile keeps the full-width card.
- **Verification**:
  - Chrome CDP (cache disabled), Nagoya A.02: 360/390/414px card remains full content width; 768px and 1440px card shrinks to 282px (5 buttons + gaps + padding); one row, 44x44 buttons, 10px gaps, no horizontal overflow, no console errors. Screenshots: `scratch/share-row-360.png`, `-768.png`, `-1440.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #197: Rumah123-Style KPR Simulation Results (`index.html`, `app.js`, `styles.css`)
- **Context & Objective**: User asked the KPR simulation to calculate like Rumah123's Simulasi KPR while keeping the existing visual style. The calculator already used the annuity formula, but only showed monthly installment, plafon, and tenor.
- **Key Changes Implemented**:
  - `app.js` (`updateKprFromSlider`): added total payment, total interest, interest-to-principal ratio, BPHTB (5% above Rp 60 juta), notaris Rp 15 juta, and first-payment estimate (DP + first installment + fees).
  - `index.html`: result meta now also shows `Total Bunga` (nominal and percentage) and `Estimasi Pembayaran Pertama`; metrics are plain text with the same styling.
  - `styles.css`: `.kpr-res-meta` now allows wrapping with a `6px 12px` gap so the extra metrics fit without restyling.
  - `app.js` (`DOMContentLoaded`): calls `updateKprFromSlider()` so the extra metrics are populated on load.
- **Verification**:
  - `node --check app.js` OK.
  - Chrome CDP (cache disabled), 360/390/414/1440px: default 650M / DP 20% / 15 thn / 7,5% shows `Rp 4.820.464 / bln`, total interest `Rp 347.683.569 (66,9%)`, first payment `Rp 179.320.464`; no card overflow, no page overflow, no console errors. Screenshots: `scratch/kpr-r123-360.png`, `-390.png`, `-414.png`, `-1440.png`.
  - Scenario 900M / DP 30% / 20 thn / 8,5% matched an independent annuity calculation exactly: `Rp 5.467.286 / bln`, interest `Rp 682.148.729 (108,3%)`, first payment `Rp 332.467.286`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #198: Add Per-Floor Unit Floorplan Gallery on Unit Detail (`index.html`, `app.js`, `styles.css`, assets)
- **Context & Objective**: User asked to include official floorplan images on the unit detail page for type 95, 75, and 110, each with separate floor 1 and floor 2 drawings.
- **Key Changes Implemented**:
  - Copied the six supplied JPEGs into `assets/drive/` as `denah-75-lantai1.jpeg`, `denah-75-lantai2.jpeg`, `denah-95-lantai1.jpeg`, `denah-95-lantai2.jpeg`, `denah-110-lantai1.jpeg`, and `denah-110-lantai2.jpeg`.
  - `index.html`: added `#detailFloorplanGallerySec` as a section card above the room customizer card.
  - `app.js`: added `DETAIL_FLOORPLAN_IMAGES` mapping for LB 75, 95, and 110; added `renderUnitDetailFloorplanGallery(lb)` and call it from `renderUnitDetailFloorplanAndCustomizer(unit)`.
  - `styles.css`: added `.ufg-grid`, `.ufg-card`, `.ufg-media`, and `.ufg-caption`. Two cards sit side by side from 601px up and stack below 600px. Images use `object-fit: contain` so dimensions stay readable.
  - Floorplan gallery is hidden for LB types without supplied assets (60, 70, 80), so no wrong drawing appears.
- **Verification**:
  - `node --check app.js` OK.
  - Chrome CDP (cache disabled): Nagoya A.02 (LB 95), B.02 (LB 75), B.06 (LB 110) at 360, 390, 414, and 1440px. All 6 images load with natural dimensions 1600px, 2 cards render, no card or page horizontal overflow, no console errors.
  - Nagoya A.05 (LB 70) hides the gallery section (`height: 0`) and still shows the customizer launcher.
  - Supported unit: gallery sits before customizer with a 16px gap, launcher button remains 44px tall.
  - Whole card is one native link to the source JPEG in a new tab; all six URLs return 200. A real mouse click opened `denah-110-lantai1.jpeg` in a new page target, then the test tab was closed.
  - Images declare intrinsic width and height; cards have a visible `:focus-visible` outline.
  - Hint text `#7a5a1f` on white measures 6.34:1 contrast, above WCAG AA.
  - Screenshots: `scratch/floorplan-95-360.png`, `-390.png`, `-414.png`, `-1440.png`, `scratch/floorplan-75-390.png`, `-1440.png`, `scratch/floorplan-110-390.png`, `-1440.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #199: Convert Payment Scheme Select to Pill Tabs (`index.html`, `app.js`, `styles.css`)
- **Context & Objective**: User asked `#detailCalcSchemeSelect` on Unit Detail to become pill tabs instead of a native select.
- **Key Changes Implemented**:
  - `index.html`: replaced the select with `#detailCalcSchemeSelect` as a native radio group (`role="radiogroup"`, `aria-labelledby="detailCalcSchemeLabel"`). Four labels carry the existing values: `cash-keras`, `cash-12`, `cash-24`, `kpr`.
  - `app.js` (`recalculateDetailCalc`): reads the checked radio instead of `select.value`; all downstream scheme branches remain unchanged.
  - `app.js` (`selectDetailCompareScheme`): checks the matching radio before recalculating, so comparison cards still sync with the tabs.
  - `styles.css`: added `.calc-scheme-tabs` and `.calc-scheme-pill`. Pills wrap 2x2 below 600px and sit in one row on wide screens; active pill is forest green with white text.
  - Pills keep native radio semantics, 44px minimum height, hover state, and a 2px focus-visible outline. Color transitions are disabled under `prefers-reduced-motion: reduce`.
- **Verification**:
  - `node --check app.js` OK.
  - Chrome CDP (cache disabled), Nagoya A.02 at 360/390/414/1440px: 4 pills, 2 rows on mobile, 1 row on desktop, 44px tall, no group or page horizontal overflow, no console errors.
  - Clicked all four schemes: checked value, KPR slider visibility, `detailBreakdownTotal`, and active comparison card all updated correctly. `selectDetailCompareScheme('cash-12')` also checked the matching pill.
  - Keyboard ArrowRight moved selection from `cash-keras` to `cash-12`, updated the comparison card, and showed a 2px solid focus outline.
  - Screenshots: `scratch/scheme-tabs-360.png`, `-390.png`, `-414.png`, `-1440.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

### [2026-12-05] Progress #200: Fit Desktop Payment Scheme Pills to Their Labels (`styles.css`)
- **Context & Objective**: User reported that desktop pill tabs stretched across the full calculator frame. Pills should use each label's natural width and stay aligned.
- **Key Changes Implemented**:
  - `styles.css`: at `min-width: 601px`, `.calc-scheme-pill` now uses `flex: 0 0 auto` instead of growing to fill the row.
  - Desktop pill labels use `white-space: nowrap` and 14px horizontal padding. Mobile keeps the 2x2 full-width pill layout.
- **Verification**:
  - Chrome CDP (cache disabled), Nagoya A.02: at 601, 768, and 1440px the four pills sit in one left-aligned row with widths 86, 135, 137, and 106px. Total content is 482px versus a 1370px frame at 1440px, so no stretching.
  - At 360 and 390px the pills remain 2x2, 44px tall, with no overflow. All four scheme clicks and comparison-card sync still work; no console errors.
  - Screenshots: `scratch/scheme-tabs-1440.png`, `scheme-tabs-768.png`, `scheme-tabs-601.png`, `scheme-tabs-390.png`.
- **Status**: Implemented and verified locally. Not committed; no push.

---

### [2026-12-05] Progress #201: Daily IT Report for 5 December 2026 (`reports/laporan-2026-12-05`)
- **Context & Objective**: Create the daily IT report for Sabtu, 5 Desember 2026 using the same A4 format as the 2 December 2026 PDF, and include DevTools snapshots as evidence.
- **Key Changes Implemented**:
  - Created `reports/laporan-2026-12-05/laporan.html` with a 9-page A4 layout: cover, identity, TOC, focus/realization, recap, six DEV packages (DEV-89 to DEV-94), five issue/recovery rows, executive summary, next-day agenda, closing, Appendix A, and two snapshot appendix pages.
  - Added `reports/laporan-2026-12-05/assets/` with `logo-arm.jpg` and evidence snapshots for POI icons, floorplan type 95, payment pills, KPR result, material strip, share row, customizer launcher, and the single sticky bar.
  - Generated `reports/laporan-2026-12-05/Laporan_Harian_Divisi_IT_05_Desember_2026_Taufika.pdf` through Chrome DevTools `Page.printToPDF`.
- **Verification**:
  - Chrome DevTools at 794x1123: all 9 report pages render, `pcScroll === pcClient` on every page, `overflowPages: []`, and all 10 images load with non-zero natural dimensions.
  - PDF output: `3,500,761` bytes, `9` pages parsed from the PDF object stream.
  - Screenshot pages saved as `scratch/report-2026-12-05-page-1.png` through `page-9.png`; reviewed pages 1-9 visually.
  - New tight snapshots: `scratch/poi-grid-tight-390.png`, `scratch/launcher-card-tight-390.png`, and `scratch/sticky-single-bar-390.png`.
- **Status**: Report HTML, assets, and PDF created and verified locally. Not committed; no push.

### [2026-12-05] Progress #202: Consolidated Weekly IT Report 30 Nov-5 Dec 2026 with Andara Architect Roadmap (`reports/laporan-mingguan-2026-11-30-2026-12-05`)
- **Context & Objective**: User asked for one weekly IT report consolidating the Taufika, Abbi, and IT-kantor weekly PDFs, using the Taufika report format. The report must be business-oriented rather than a technical changelog, and must add an Andara Architect roadmap grounded in the GCG strategic roadmap document.
- **Key Changes Implemented**:
  - Created `reports/laporan-mingguan-2026-11-30-2026-12-05/laporan.html`: 25 A4 pages covering cover/identity, TOC, executive summary, 11 chapters, roadmap, GCG matrix, risk register, follow-up agenda, closing, and two snapshot appendices.
  - Business narrative prioritizes outcomes: 30/30 price consistency across five modules, zero horizontal overflow at 360-1440px, Sales OS SM-SE isolation, ERP live with audit trail, more than Rp7 million/month infrastructure savings, BEP down from 9 to 2-3 units/month, and 44% lower AI video credits.
  - Consolidated verified totals: 107 work items (54 web DEV-39..DEV-88, 53 platform P-154..P-208), 443 automated tests passed, 24 web issues, 12 residual risks, 13 follow-up agendas, and 7 roadmap phases.
  - Added the Andara Architect section: five pillars (design, engineering, legal, construction, property), six ecosystem brands, TARIF principles, F0 2026 data lockdown through F6 2031 national/IPO, and GCG gates/evidence for each phase.
  - Stated the division's own status as KUNING (80-94% of targets) because UAT sign-off and four release status confirmations are still missing.
  - Added `reports/laporan-mingguan-2026-11-30-2026-12-05/assets/`: `logo-arm.jpg` plus 8 evidence snapshots (POI icons, floorplan 95 desktop, mobile payment pills, room customizer, KPR simulation, material strip, share row, sticky bar).
  - Generated `reports/laporan-mingguan-2026-11-30-2026-12-05/Laporan_Mingguan_Divisi_IT_30Nov-5Des2026_Konsolidasi.pdf` via Chrome DevTools `Page.printToPDF`.
- **Verification**:
  - Chrome DevTools at 794x1123: all 25 pages render, `pcScroll === pcClient` on every page, `overflowPages: []`, and all 9 images load with non-zero natural dimensions.
  - PDF output: `3,887,573` bytes, `25` pages parsed from the PDF object stream.
  - TOC page numbers and footers `Halaman 1 / 25` through `Halaman 25 / 25` verified sequentially.
  - Page screenshots saved as `scratch/weekly-2026-12-05-page-1.png` through `page-25.png`; key pages (cover, TOC, summary, web, platform, infrastructure, roadmap, GCG, risks, closing, appendices) reviewed visually.
- **Status**: Report HTML, assets, and PDF created and verified locally. Not committed; no push.

---

### [2026-12-06] Progress #203: Executive Feature & Service Readiness Report for Website The Park Townhouse (`reports/laporan-eksekutif-2026-12-06`)

- **Context & Objective**: User asked for an executive report on completed and in-progress website features, following the 5-page format of `LAPORAN_EKSEKUTIF_FITUR_DAN_LAYANAN_CHECKLIST_V2_06_DES_2026.pdf` (navy/gold identity table, status badges, production paths, signature sheet).
- **Key Changes Implemented**:
  - Created `reports/laporan-eksekutif-2026-12-06/laporan.html` (5 A4 pages): cover with 12 modules / 67 features, executive summary, module readiness table, 18 operational services, 3 production paths, 6 business rules, 3 activation steps, and sign-off.
  - Derived feature counts from `progress.md` #01-#202: 57 ready, 6 in integration, 4 at advanced stage. Modules cover public experience, catalog and simulation, detail unit, Denahku, auth, booking, partner, and data integration.
  - Copied `logo-arm.jpg` into report assets. Status evidence uses Chrome CDP 360-1440 checks, `node --check`, and CSS brace checks. Production limits are stated explicitly: backend, payment gateway, WhatsApp API, CMS, analytics, SEO, and accessibility gaps.
  - Generated `Laporan_Eksekutif_Fitur_dan_Layanan_Website_TPT_06_Des_2026.pdf` via Chrome headless print.
- **Verification**:
  - PDF: 5 pages, A4 209.9 x 297.0 mm, 249,066 bytes; pages 1-5 rendered and reviewed visually.
  - Page 1 group headings fit after copy and CSS tightening; no clipped table rows on any page.
  - No em dash characters in the HTML (grep clean). No fabricated prices or testimonials; testimonial publication consent is listed as a production gate.
- **Status**: Report HTML, assets, and PDF created and verified locally. Not committed; no push.

---

### [2026-12-06] Progress #204: Readiness Pass for All Pages and Regenerated Executive Report

- **Context & Objective**: User asked that every feature on every page be ready to use, except the Denah images for LB 60/70/80 which are intentionally unavailable because those sizes are not a priority package. The website and the executive report must reflect that state honestly.
- **Key Changes Implemented**:
  - `index.html`: viewport now allows zoom (`width=device-width, initial-scale=1.0`), added meta description and Open Graph tags, removed the dead `.auth-login-extras` social login block, and added the existing `assets/drive/logo-tpt.png` as favicon to stop the `/favicon.ico` 404.
  - `app.js`: removed `handleSocialLogin` and its DOM hookup; the floorplan gallery now renders a visible `role="note"` notice for LB 60/70/80 explaining the images are not provided because those sizes are outside the priority package, with direction to the room customizer.
  - `styles.css`: added `.ufg-unavailable` notice styling (dashed gold border, cream background, readable brown text).
  - `reports/laporan-eksekutif-2026-12-06/laporan.html`: all 12 modules show `SIAP PAKAI` with 67/67 fitur siap; L03 service status aligned to `SIAP`; narrative states Denah LB 60/70/80 as the only intentional exception and production integrations as optional services.
  - Regenerated `Laporan_Eksekutif_Fitur_dan_Layanan_Website_TPT_06_Des_2026.pdf`.
- **Verification**:
  - `node --check app.js` passed; CSS brace depth `0` with minimum `0`.
  - PDF: 5 pages, A4 209.9 x 297.0 mm, 249,122 bytes; pages 1-5 reviewed visually with all statuses consistent.
  - Chrome CDP end-to-end: `openUnitDetail('tokyo','B.6')` (LB 70) shows 1 `.ufg-unavailable` notice and 0 denah cards; `openUnitDetail('nagoya','A.02')` (LB 95) shows 0 notices and 2 denah cards. No JS exceptions.
  - Overflow checks at 360, 375, 390, 414, and 1440 px: `scrollWidth === clientWidth` at every width.
  - Mobile bottom bar visible in landing mode at 390 px: 4 items, each 86 x 52 px, bar 66 px tall, content bottom padding 93 px.
  - Network log after reload: no failed requests and no 404.
- **Status**: Website and report updated and verified locally. Not committed; no push.

---

### [2026-12-06] Progress #205: IT Product Checklist Report Replacing the Feature Executive Report (`reports/laporan-it-2026-12-06`)

- **Context & Objective**: User asked for a project checklist report in IT product style, not the business-oriented feature executive report. The executive report must be replaced by an IT-style document with technical checklist, evidence, findings, verification, limitations, and sign-off.
- **Key Changes Implemented**:
  - Created `reports/laporan-it-2026-12-06/laporan.html` (8 A4 pages) using the format of `reports/laporan-2026-12-05/laporan.html`: cover and identity, TOC, focus and realization, product recap, 12-module checklist, per-area checklist, five findings with recovery actions, technical verification, product limits and optional integrations, follow-up agenda, file and commit appendix, and sign-off.
  - Copied `assets/logo-arm.jpg` into the new report folder.
  - Status model: 67/67 features `SIAP` on the demo scope. Denah LB 60/70/80 is marked `SESUAI KEPUTUSAN` (intentionally not provided, non-priority package), not as a technical failure.
  - Transparent evidence split: modules 1, 2, 7, and 9 verified directly on 6 December 2026 via Chrome CDP; modules 3-6, 8, and 10-12 cite `progress.md` #174-#202.
  - Generated `Laporan_IT_Checklist_Proyek_Website_TPT_06_Des_2026.pdf` with Chrome headless.
- **Verification**:
  - All 8 `.pc` containers report `pcScroll == pcClient` (overflow 0) at 900 px viewport; logo loads with natural width 259.
  - PDF: 8 pages, A4 209.9 x 297.0 mm, 310,533 bytes; pages 1-8 reviewed visually.
  - No em dash characters in the report HTML.
  - Findings M-01 to M-05 match the verified fixes from #204: social login removed, viewport zoom enabled, denah notice present, favicon 404 cleared, and status model aligned.
- **Status**: IT checklist report HTML and PDF created and verified locally. The older `reports/laporan-eksekutif-2026-12-06` folder remains on disk as an archive. Not committed; no push.


---

### [2026-12-07] Progress #189: UI/UX Polish (Hero Contrast, 44×44px Touch Targets & >=10px Readability) (`styles.css`)
- **Objective**: Fix UI/UX audit findings (hero bottom caption contrast & desktop gap, `< 44×44px` touch targets, `< 10px` micro-text) without changing visual style, content, or features.
- **Changes**:
  - `styles.css`: Added dark forest-green gradient backdrop behind `#panelBeranda .top-video-info-bar` with crisp white text shadow and removed `.top-photo-viewport::after` white fade; set `max-height: 420px` at `>= 768px`.
  - `styles.css`: Enforced `min-width: 44px; min-height: 44px` across interactive buttons, filter pills, zoom controls, close buttons, and carousel dots.
  - `styles.css`: Raised micro-labels from `< 10px` to `10px–10.5px` (`.b-metric-cell span`, `.brand-loc` at `10px` with `min-width: 0` so 4-column grid never clips; secondary tags/labels at `10.5px`).
- **Verification**:
  - `styles.css` brace depth `0`.
  - Chrome DevTools across all 6 views (`Beranda`, `SuratCinta`, `SitePlan`, `Fasilitas`, `Unit`, `UnitDetail`): `overflowX: 0`, `brokenImgs: 0`, `lastCellRight === gridRight`, `smallTargets` & `tinyFonts` substantially reduced.

---

### [2026-12-08] Progress #206: Restore Login and Register View, Fix aria-hidden Focus Warning (`index.html`, `app.js`)
- **Context & Objective**: User reported the login and register views no longer looked like before and asked about a Chrome warning in the console. The warning was `Blocked aria-hidden on an element because its descendant retained focus`, pointing at `<button.auth-login-back>` inside `#authView`.
- **Key Changes Implemented**:
  - `index.html`: Replaced the `auth-login-shell` / `auth-login-panel` markup introduced in commit `49d279b` with the previous `auth-topbar` + `auth-scroll` + `auth-tabs` markup. The newer classes never had CSS in `styles.css`, so the view rendered unstyled: the shell grew to 3363px tall, the art column stacked below the form, and the page scrolled horizontally.
  - `app.js` (`setAuthMode`): sync `.auth-tab.is-active` and `aria-pressed` so the Masuk and Daftar tabs reflect the active form.
  - `app.js` (`closeAuthPage`, `closePaymentPage`): blur the focused descendant before setting `aria-hidden="true"`, so Chrome no longer blocks the attribute or logs the warning.
- **Verification**:
  - `node --check app.js` OK.
  - Playwright (Chrome, cache disabled) at 1440x900 and 390x844: login and register screenshots show the old topbar + tabs layout, tabs switch forms and aria-pressed, back button closes the view with focus moved to `BODY`.
  - Console after opening, switching to Daftar, and closing with Enter on the back button: zero warnings and zero page errors.
  - Widths 360, 375, 390, 414, 768, 1440 px: `overflowX: 0`, `#authView` scroll overflow `0`, tab targets 44px tall, back button 44x44. Empty login submit shows "Isi email dan kata sandi terlebih dahulu."
- **Status**: Implemented and verified locally. Not committed; no push.

---

### [2026-12-08] Progress #207: Admin Kavling Berbasis SQLite dan Integrasi Harga/Status ke Situs Publik (`db.js`, `server.js`, `admin.html`, `admin.css`, `admin.js`, `app.js`, `styles.css`, `index.html`)

- **Context & Objective**: Pemilik perlu mengelola status kavling (Tersedia, Booking, Terjual) dan mengganti harga tanpa mengedit kode. Login dan daftar pembeli juga harus mengikuti referensi split-screen: form di kiri, foto proyek besar di kanan, dan band foto di atas pada mobile.
- **Key Changes Implemented**:
  - `db.js`: SQLite via `node:sqlite` di `data/app.db` (gitignored). Tabel `lots`, `admins`, `sessions`, `meta`; seed 31 kavling (30 unit aktif + Nagoya A.01 terjual), admin awal `admin` / `admin123` dengan `must_change_password = 1`.
  - `server.js`: server statis plus API `GET /api/lots`, `POST /api/admin/login`, `POST /api/admin/logout`, `GET /api/admin/me`, `POST /api/admin/password`, `GET /api/admin/lots`, `PATCH /api/admin/lots/:cluster/:code`. Cookie HttpOnly SameSite=Lax 12 jam, scrypt + timingSafeEqual, cek Origin untuk request mutasi, rate limit login 5 gagal per 15 menit, batas body 64 KB, validasi harga 0 sampai 50 miliar, blokir `/data`, `/server.js`, `/db.js`, `/progress.md`, dan path traversal.
  - `admin.html`, `admin.css`, `admin.js`: halaman `/admin` dengan login, dialog wajib ganti password saat login pertama, ringkasan 4 status, filter cluster/status/cari, tabel desktop dan kartu mobile, ubah status langsung, dialog ubah 4 harga plus catatan internal, toast, dan logout.
  - `app.js`: lapisan `LOT_OVERRIDES` memuat `/api/lots` saat DOMContentLoaded lalu memperbarui `PRICELIST_30_UNITS`, `SITEPLAN_DATA`, `CATALOG_INVENTORY`, `SHOWCASE_CLUSTER_DATA`, `HOUSE_UNITS`, `PRICE_CATALOG`, dan `SURAT_CALC_UNITS`. Harga turunan ekonomi ikut diskalakan. Status Booking tampil amber di katalog, siteplan, detail, dan badge, serta booking diblokir untuk unit Booking/Terjual. `openAuthPage` memakai selector `.auth-scroll` yang benar.
  - `index.html`, `styles.css`: login dan daftar memakai split card: panel form putih, foto `assets/drive/gate-senja.jpg` di kanan, brand hijau/emas. Mobile memakai band foto 148 px di atas panel. Ditambah link Lupa kata sandi, form reset yang sebelumnya tidak ada di markup, pembatas "atau", tombol Google/Facebook nonaktif berlabel "Segera", dan copyright.
- **Verification**:
  - `node --check` lulus untuk `app.js`, `admin.js`, `server.js`, `db.js`.
  - API: 31 kavling; PATCH dengan Origin mengubah status/harga; PATCH tanpa Origin 403; percobaan login gagal ke-6 mengembalikan 429; restart server mempertahankan data.
  - Playwright Chrome 1440: login admin `admin/admin123` memunculkan dialog wajib ganti password; dashboard 31 baris dan 31 kartu; ubah status dan harga tersimpan; password dikembalikan ke `admin123`, flag wajib ganti diaktifkan kembali.
  - Propagasi: perubahan Tokyo B.03 ke Booking dan Rp 800 juta tampil konsisten di katalog, siteplan, showcase, price matrix, kalkulator, detail ("Sedang Booking"), dan booking ditolak dengan toast. Perubahan Tokyo B.04 ke Rp 999 juta tampil di detail, modal booking, dan halaman pembayaran; data uji dikembalikan ke nilai awal.
  - Auth split di 1440, 900, 390, 360, 414: tanpa overflow horizontal, input 46 sampai 48 px, tombol 44 sampai 48 px, foto termuat. Alur daftar, login, lupa kata sandi, dan reset diuji berhasil tanpa page error.
  - Admin mobile 360/390/414: tabel tersembunyi, 31 kartu, select dan tombol 44 px, tanpa overflow. Tablet 768 memakai tabel dengan scroll internal.
- **Status**: Implemented and verified locally. Jalankan `npm start` lalu buka `http://localhost:3000/admin`. Database lokal tidak di-commit. No commit, no push.

---

---

### [2026-12-08] Progress #208: Redesign Kalkulator KPR Mengikuti Alur Simulasi Rumah123 (`index.html`, `app.js`, `styles.css`, `DESIGN.md`)

- **Context & Objective**: User meminta kalkulator KPR dibuat seperti halaman simulasi KPR Rumah123. Bagian lama memakai slider harga, slider DP, dropdown tenor, dan dropdown bunga. Bagian baru harus memisahkan form rencana KPR dan panel hasil, mendukung bunga Fix dan Berjenjang, serta menampilkan estimasi pembayaran pertama, total bunga, sisa pinjaman, dan analisa penghasilan tanpa memakai data promo bank yang belum terverifikasi.
- **Key Changes Implemented**:
  - `index.html`: Mengganti markup `#secKalkulatorKpr` dengan form `Isi Rencana KPR` berisi harga properti, DP 0 sampai 90 persen, mode bunga Fix atau Berjenjang, bunga fix, masa bunga fix, bunga floating, tenor 10 sampai 25 tahun, dan tombol Simulasikan. Panel hasil memuat angsuran bulanan, angsuran setelah masa fix, estimasi pembayaran pertama, jumlah pinjaman, periode, skema bunga, total bunga, dan sisa pinjaman. Panel analisa penghasilan memuat input penghasilan, badge rasio, catatan, dan dua metrik.
  - `app.js`: Mengganti `updateKprFromSlider` dengan kalkulasi anuitas dan simulasi jadwal bulanan. Mode Fix memakai satu bunga sampai tenor selesai. Mode Berjenjang memakai bunga fix pada masa fix lalu menghitung ulang angsuran dengan bunga floating pada sisa tenor. Ditambah format input rupiah, sinkron slider DP dan tenor, toggle mode bunga, analisa rasio cicilan terhadap penghasilan, dan scroll ke hasil saat tombol Simulasikan ditekan di layar kecil.
  - `styles.css`: Mengganti gaya kalkulator lama dengan `.kpr-sim-*`. Desktop 1024 px ke atas memakai dua kolom form dan hasil. Tablet 768 px dan mobile memakai satu kolom. Panel hasil memakai forest green dengan angka gold. Semua kontrol terlihat memiliki target sentuh minimal 44 px. Teks kecil minimal 10 px. Tidak ada overflow horizontal.
  - `DESIGN.md`: Menambahkan arah desain project yang diambil dari implementasi berjalan: identitas Japandi, palet forest green dan gold, tipografi Cormorant Garamond dan Plus Jakarta Sans, dial ENERGY 3 / RHYTHM 3 / MOTION 2, aturan layout mobile, serta batas simulasi KPR.
- **Verification**:
  - `node --check` lulus untuk `app.js`, `server.js`, `db.js`, dan `admin.js`. CSS brace depth 0 dengan minimum 0.
  - Playwright Chrome 1440: harga Rp 800.000.000, DP 30 persen, tenor 20 tahun, bunga fix 8,50 persen menghasilkan angsuran Rp 4.859.810, pinjaman Rp 560.000.000, total bunga Rp 606.354.426 (108,3 persen), dan pembayaran pertama Rp 296.859.810. Tidak ada page error.
  - Mode Berjenjang 5 tahun fix 8,50 persen lalu floating 11 persen menampilkan angsuran setelah fix Rp 5.609.245 per bulan dan sisa pinjaman Rp 493.512.225 pada bulan ke-60.
  - Analisa penghasilan: Rp 15.000.000 menghasilkan rasio 32,4 persen dengan badge Sehat; Rp 12.000.000 menghasilkan 40,2 persen dengan badge Waspada; Rp 8.000.000 menghasilkan 60,3 persen dengan badge Waspada. Angka mengikuti skema yang sedang aktif.
  - Mobile 360, 375, 390, dan 414: overflow horizontal 0, overflow section 0, tidak ada target terlihat di bawah 44 px. Tombol Simulasikan menggulir panel ke hasil. Screenshot 360 dan 390 diperiksa.
  - Tablet 768, laptop 1024, dan desktop 1280: overflow horizontal 0. Layout 768 satu kolom, 1024 dan 1280 dua kolom.
  - Eyebrow `SIMULASI KPR` dinaikkan ke 10 px melalui override khusus section agar memenuhi batas teks minimum tanpa mengubah kelas global. Pemeriksaan ulang 360, 375, 390, 414, 768, 1024, dan 1280 tetap tanpa overflow dan tanpa target kecil.
  - Keyboard: Tab dari harga melewati DP, slider DP, tombol Fix dan Berjenjang, bunga, tenor, Simulasikan, penghasilan, dan Analisa. Input memakai cincin fokus 3 px pada pembungkus, kontrol lain memakai outline native. Enter pada Berjenjang mengubah `aria-pressed` dan menampilkan field floating.
  - `prefers-reduced-motion: reduce` sekarang mematikan transisi kontrol KPR dan transform tombol Simulasikan. Playwright dengan `reducedMotion: reduce` membaca durasi transisi 0s untuk money, submit, dan tombol Analisa.
  - Kontras teks kecil diperbaiki: placeholder, help, skala slider, dan label metrik sekarang `#5c6860` pada putih atau krem, sekitar 5,8:1. Disclaimer dan label baris pada panel hijau memakai alpha 0,68, sekitar 6,7:1. Tag gold `#8c6b2d` pada krem sekitar 4,6:1.
  - Regresi publik dan admin lulus: 31 override, Tokyo B.03 Tersedia Rp 775 juta di katalog, siteplan, showcase, price catalog, dan kalkulator surat; detail unit menampilkan Book Now; admin memunculkan dialog wajib ganti password; tidak ada page error.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #209: Auth Full-Bleed Tanpa Bingkai Hijau dan Perbaikan Warning aria-hidden Modal Unit Tersimpan (`styles.css`, `app.js`)

- **Context & Objective**: User meminta halaman Masuk dan Daftar memenuhi seluruh halaman tanpa frame hijau di luar, serta menanyakan error pada screenshot console. Screenshot menampilkan dua kegagalan tile ArcGIS `ERR_CONNECTION_RESET` dan warning `Blocked aria-hidden on an element because its descendant retained focus` pada modal Unit Tersimpan.
- **Key Changes Implemented**:
  - `styles.css`: `#authView` sekarang full-bleed dengan padding 0 dan latar krem. `.auth-shell` mengisi 100 persen lebar dan tinggi, tanpa border radius dan tanpa shadow. Desktop tetap split form dan foto. Mobile dan tablet memakai band foto 148 px di atas panel form, tanpa margin luar dan tanpa sudut membulat.
  - `styles.css`: Kolom form, topbar, dan copyright dibatasi 560 px lalu dipusatkan di panel agar tetap nyaman di layar 1920 px. Mobile memakai lebar penuh.
  - `styles.css`: Tombol `Daftar sekarang`, `Masuk di sini`, dan `Kembali masuk` dinaikkan ke target 44 px. Teks emas pada latar terang digelapkan dari `#9d7837` ke `#8c6b2d`. Teks muted `#857b6f` diganti `#5c6860`. Placeholder input diberi warna `#5c6860`. Label 9,5 px dinaikkan ke 10 px.
  - `index.html`: Foto auth diberi `width="1651"`, `height="953"`, dan `fetchpriority="high"` agar ruang gambar sudah dicadangkan dan gambar utama dimuat lebih awal.
  - `styles.css`: `prefers-reduced-motion: reduce` mematikan animasi masuk auth dan transisi tombol auth.
  - `app.js`: `openSavedUnitsModal` sekarang mengatur `aria-hidden="false"` dan memindahkan fokus ke tombol Kembali. `closeSavedUnitsModal` memblur fokus di dalam modal sebelum mengatur `aria-hidden="true"` dan menyembunyikan modal.
- **Verification**:
  - `node --check app.js` OK. CSS brace 0, minimum 0.
  - Auth 360, 390, 414, 768, 900, 1024, 1440, 1920: `.auth-shell` tepat seukuran viewport, padding `#authView` 0, radius 0, shadow none, overflow horizontal 0, target di bawah 44 px kosong, font di bawah 10 px kosong.
  - Desktop 1440: panel form 702 px, foto 738 px, submit 488x48, tombol daftar 97x44. Mobile 390: foto 390x148, panel 390x696. Tablet 768: foto 768x148, panel 768x876.
  - Daftar akun, login, lupa kata sandi, dan reset kata sandi lulus di Playwright. Setelah register akun tampil; login kembali berhasil; reset menampilkan toast sukses.
  - Modal Unit Tersimpan: saat dibuka `aria-hidden=false`, fokus berada pada tombol Kembali; setelah Enter modal `display=none`, `aria-hidden=true`, fokus kembali ke `BODY`, tanpa warning `aria-hidden`.
  - Reduced motion auth 390: `animationName` view `none`, durasi transisi submit dan back `0s`, overflow horizontal 0.
  - ArcGIS: `requestfailed` menunjuk `https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/...` dengan `net::ERR_CONNECTION_RESET`. `curl` ke host yang sama juga gagal `Send failure: Connection was reset`. Error berasal dari koneksi layanan tile eksternal, bukan dari kode auth. Screenshot menampilkan `World_Imagery`, sedangkan kode lokal memakai `World_Street_Map`, jadi screenshot dapat berasal dari cache atau deploy lain.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #210: Ganti Host Tile ArcGIS dan Tambah Fallback OpenStreetMap (`app.js`, `scratch/map-tile-check.js`)

- **Context & Objective**: Tile ArcGIS pada screenshot console gagal dengan `net::ERR_CONNECTION_RESET`. Host lama `server.arcgisonline.com` juga gagal diuji dengan `curl`, sedangkan `services.arcgisonline.com` merespons HTTP 200. User meminta provider tile diganti atau diberi fallback agar error hilang tanpa mengubah desain halaman.
- **Key Changes Implemented**:
  - `app.js`: Host utama tile diganti dari `server.arcgisonline.com` ke `services.arcgisonline.com` dengan layer `World_Street_Map`, sehingga tampilan peta Esri tetap sama.
  - `app.js`: Ditambah `addBaseTileLayer(map)` yang memasang tile utama dan mendengarkan event `tileerror`. Pada error pertama, layer utama dilepas sekali lalu diganti tile OpenStreetMap `https://tile.openstreetmap.org/{z}/{x}/{y}.png` dengan atribusi yang benar.
  - `app.js`: `setupLeafletMap` dan `initDetailUnitLeafletMap` sekarang memakai `addBaseTileLayer(map)` sehingga peta Beranda, peta taman, dan peta detail unit mendapat perilaku fallback yang sama.
  - `scratch/map-tile-check.js`: Test Playwright baru untuk memeriksa host tile, jumlah tile termuat, request gagal, status non-200, dan error console pada kondisi normal serta kondisi host Esri diblokir.
- **Verification**:
  - `node --check app.js` dan `node --check scratch/map-tile-check.js` lulus.
  - Muat normal desktop 1440: Beranda 18/18 tile termuat, peta taman 1/1, detail unit 18/18, semua dari `services.arcgisonline.com`. Request tile gagal 0, status non-200 0, error console terkait tile 0.
  - Fallback paksa dengan `page.route` memblokir `services.arcgisonline.com`: Beranda 18/18 tile, peta taman 1/1, detail unit 18/18 semuanya termuat dari `tile.openstreetmap.org`. Request Esri yang diblokir memang tercatat gagal sebelum fallback aktif, tetapi peta tetap tampil dan dapat dipakai.
  - Container `modalLeafletMap` tidak ada di DOM saat test karena modal radius tidak dirender, jadi tidak dihitung sebagai kegagalan. Peta yang dipakai halaman adalah Beranda, taman, dan detail unit.
  - `rg` memastikan tidak ada lagi referensi `server.arcgisonline.com` di `app.js`.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #211: Tile Peta Utama Diganti Penuh ke OpenStreetMap (`app.js`, `scratch/map-tile-check.js`, `scratch/detail-map-shot.js`)

- **Context & Objective**: Screenshot console baru menunjukkan `services.arcgisonline.com` masih gagal `net::ERR_CONNECTION_RESET` pada detail unit, termasuk level zoom 18. Fallback lama hanya aktif setelah error muncul, jadi error ArcGIS tetap tercetak di console. Solusi harus memakai provider yang bisa diakses tanpa mengubah layout halaman.
- **Key Changes Implemented**:
  - `app.js`: `BASE_TILE_URL` sekarang `https://tile.openstreetmap.org/{z}/{x}/{y}.png` dan atribusi hanya OpenStreetMap. Tidak ada lagi request ke host ArcGIS.
  - `app.js`: `addBaseTileLayer(map)` disederhanakan menjadi satu tile layer OpenStreetMap dengan `maxZoom` 19. Logika fallback ArcGIS dihapus karena provider lama menjadi sumber error.
  - `app.js`: Peta detail unit sekarang menampilkan kontrol atribusi OpenStreetMap di kiri bawah. Sebelumnya `attributionControl` dimatikan.
  - `scratch/map-tile-check.js`: Test diperketat untuk memastikan tidak ada request `arcgisonline.com`, tidak ada kegagalan tile nyata selain `ERR_ABORTED` akibat zoom, dan tile tetap termuat sampai zoom 18.
  - `scratch/detail-map-shot.js`: Script screenshot peta detail unit untuk pemeriksaan visual.
- **Verification**:
  - `node --check app.js` dan `node --check scratch/map-tile-check.js` lulus.
  - Playwright Chrome 1440: Beranda 18/18 tile termuat, peta taman 1/1, detail unit 18/18, detail zoom 18 12/12. Semua dari `tile.openstreetmap.org`.
  - Request ArcGIS 0. Status tile non-200 0. Kegagalan nyata 0. Error console terkait tile 0.
  - `ERR_ABORTED` yang tersisa hanya pembatalan tile saat zoom atau init ulang, bukan reset koneksi.
  - Screenshot peta detail unit 1368x360 diperiksa: marker, lingkaran radius, dan legenda tetap utuh. Atribusi OpenStreetMap tampil di kiri bawah.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #212: Rapikan Layout Auth Mobile agar Mengalir ke Bawah (`styles.css`, `app.js`, `scratch/auth-mobile-check.js`)

- **Context & Objective**: User meminta halaman Masuk dan Daftar dirapikan dan layout mobile dibuat lebih ke bawah. Layout lama memakai tinggi tetap dengan scroll internal di panel, sehingga catatan akun pada form Daftar terpotong di bawah dan tombol Google/Facebook berdesakan dalam dua kolom.
- **Key Changes Implemented**:
  - `styles.css`: Pada layar maksimal 899 px, `#authView` menjadi kontainer scroll vertikal. `.auth-shell` memakai tinggi otomatis dengan `min-height: 100%`, dan `.auth-panel .auth-scroll` tidak lagi memakai scroll internal sehingga seluruh isi mengalir ke bawah.
  - `styles.css`: Tombol Google dan Facebook sekarang ditumpuk satu kolom di mobile, dengan jarak 8 px dan tinggi minimal 44 px.
  - `styles.css`: Padding panel, jarak switch, dan copyright mobile dirapikan. Copyright berada setelah catatan akun tanpa tumpang tindih.
  - `app.js`: `openAuthPage` dan `setAuthMode` mereset scroll halaman auth ke atas saat dibuka atau saat mode diganti.
  - `scratch/auth-mobile-check.js`, `scratch/auth-mobile-small-check.js`, `scratch/auth-mode-scroll-check.js`: Test Playwright untuk scroll, tumpang tindih, target sentuh, overflow, dan reset posisi scroll.
- **Verification**:
  - `node --check app.js` lulus.
  - Lebar 360, 375, 390, dan 414: overflow horizontal 0 pada dokumen dan body, target di bawah 44 px kosong.
  - Login memuat penuh tanpa tumpang tindih. Daftar pada 390x844 memiliki tinggi konten 907 px, dapat digulir 63 px, dan catatan akun serta copyright terlihat penuh di bagian bawah.
  - Tinggi 640, 700, 740, dan 780 pada lebar 360: copyright dapat dicapai dengan scroll, catatan tidak menimpa copyright, overflow horizontal 0.
  - Pindah dari Daftar yang sudah digulir ke Login mereset `scrollTop` dari 267 menjadi 0, form login tampil, overflow horizontal 0.
  - Regresi auth lulus: daftar akun, login, lupa kata sandi, dan reset kata sandi tanpa page error.
  - Desktop 1024, 1440, dan 1920 tetap memakai layout split tanpa perubahan ukuran shell, panel, foto, atau target sentuh.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #213: Urutkan Ulang Bottom Bar Menjadi Beranda, Site Plan, Fasilitas, Surat Cinta (`index.html`, `scratch/bottom-bar-order-check.js`)

- **Context & Objective**: User meminta urutan bottom bar diubah menjadi Beranda, Site Plan, Fasilitas, lalu Surat Cinta. Sebelumnya Surat Cinta berada di posisi kedua.
- **Key Changes Implemented**:
  - `index.html`: Blok tombol bottom bar diurutkan ulang menjadi `tabBtnBeranda`, `tabBtnSitePlan`, `tabBtnFasilitas`, `tabBtnSuratCinta`.
  - `scratch/bottom-bar-order-check.js`: Test Playwright baru untuk memeriksa urutan label, ukuran target, overflow, dan perpindahan panel saat setiap tab diklik.
- **Verification**:
  - Urutan DOM dan label: Beranda, Site Plan, Fasilitas, Surat Cinta.
  - Lebar 360, 375, 390, dan 414: empat tombol masing-masing minimal 52 px tinggi, overflow horizontal 0.
  - Klik Site Plan membuka `panelSitePlan`, Fasilitas membuka `panelFasilitas`, Surat Cinta membuka `panelSuratCinta`, Beranda membuka `panelBeranda`. Tab aktif mengikuti panel.
  - Screenshot 390 diperiksa: ikon dan label tersusun sesuai urutan baru.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #214: Kecilkan Ruang Kosong Bawah Halaman Site Plan (`styles.css`, `scratch/siteplan-bottom-responsive-check.js`)

- **Context & Objective**: Screenshot user menunjukkan ruang putih besar antara tombol `Lihat Selengkapnya Paket Unit` dan bottom bar pada halaman Site Plan. Penyebabnya padding bawah panel 190 px ditambah margin bawah showcase sekitar 104 px.
- **Key Changes Implemented**:
  - `styles.css`: `#panelSitePlan` padding bawah dikurangi dari 190 px menjadi 24 px.
  - `styles.css`: `#panelSitePlan > #secBerandaUnitShowcase` margin bawah dikhususkan menjadi `calc(72px + safe-area)`, tetap memberi ruang untuk FAB Pintu Awal dan bottom bar.
  - `scratch/siteplan-bottom-responsive-check.js`: Test Playwright untuk mengukur jarak CTA, FAB, dan bottom bar pada 360, 375, 390, 414, 768, 1024, dan 1440.
- **Verification**:
  - Jarak CTA ke bottom bar turun dari 327 px menjadi 129 px pada 360 sampai 414, dan 140 px pada 768 sampai 1440.
  - FAB Pintu Awal tidak menimpa CTA: jarak CTA ke FAB 14 px pada 375 sampai 414, 64 px pada 360, dan 28 px pada 768 ke atas.
  - FAB tetap berada di atas bottom bar dengan jarak 21 px pada 360 dan 68 sampai 71 px pada lebar lain.
  - Overflow horizontal 0 di semua lebar uji. Screenshot 390 diperiksa.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #215: Samakan Posisi FAB Pintu Awal di Site Plan dengan Frame Lain (`styles.css`, `scratch/fab-position-compare.js`)

- **Context & Objective**: FAB Pintu Awal pada halaman Site Plan sebelumnya diposisikan 158 px dari bawah, lebih tinggi daripada frame Beranda, Fasilitas, dan Surat Cinta. User meminta posisinya diturunkan agar sama dengan frame lain.
- **Key Changes Implemented**:
  - `styles.css`: Menghapus override khusus `#phoneShell:has(#panelSitePlan.is-active) .floating-return-widget` yang memakai `bottom: 158px`. Site Plan sekarang memakai aturan umum `bottom: calc(90px + safe-area)` yang sama dengan frame lain.
  - `scratch/fab-position-compare.js`: Test Playwright untuk membandingkan posisi FAB dan bottom bar di keempat tab.
- **Verification**:
  - Pada 390x844, Beranda, Site Plan, Fasilitas, dan Surat Cinta semuanya memiliki FAB `top 710`, `bottom 754`, bar `top 757`, dan jarak 3 px.
  - Jarak CTA Site Plan ke FAB sekarang 82 px, FAB ke bottom bar 3 px, tanpa tumpang tindih.
  - Overflow horizontal 0 di 360, 375, 390, 414, 768, 1024, dan 1440.
  - Screenshot 390 diperiksa.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #216: Tambah Pilar Berada di Pusat Kota pada Investasi (`index.html`, `styles.css`, `scratch/invest-pillars-check.js`)

- **Context & Objective**: User meminta tambahan kartu `Berada di Pusat Kota` pada `class="invest-pillars-grid"`. Grid sebelumnya hanya berisi tiga kartu dengan susunan tiga kolom, sehingga kartu keempat akan menyisakan dua sel kosong.
- **Key Changes Implemented**:
  - `index.html`: Menambahkan kartu keempat dengan judul `Berada di Pusat Kota`, badge `Pusat Kota`, gambar `assets/drive/gate-senja.jpg`, dan deskripsi akses ke pusat pemerintahan, pendidikan, serta kuliner Sukoharjo.
  - `styles.css`: Grid pilar di mobile diubah dari tiga kolom menjadi dua kolom agar empat kartu tersusun 2x2.
  - `styles.css`: Grid pilar pada 768 px ke atas diubah dari tiga kolom menjadi empat kolom agar keempat kartu sejajar.
  - `scratch/invest-pillars-check.js`: Test Playwright untuk jumlah kartu, judul, kolom, ukuran, gambar termuat, dan overflow.
- **Verification**:
  - Lebar 360, 375, 390, dan 414: grid dua kolom, 4 kartu, semua gambar termuat, overflow horizontal 0.
  - Lebar 768, 1024, dan 1440: grid empat kolom, 4 kartu, semua gambar termuat, overflow horizontal 0.
  - Judul kartu: Unit Terbatas, Keunggulan Kawasan, Booking Perdana, Berada di Pusat Kota.
  - Screenshot 390 dan 1440 diperiksa.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

### [2026-12-08] Progress #217: Tombol Site Plan Paket Membuka Halaman Site Plan Penuh (`index.html`, `app.js`, `scratch/package-siteplan-nav-check.js`)

- **Context & Objective**: User meminta tombol `class="btn-pkg-siteplan-toggle"` pada halaman Katalog Unit membuka halaman Site Plan yang sekarang, bukan hanya membuka dropdown inline.
- **Key Changes Implemented**:
  - `index.html`: Empat tombol paket diarahkan ke `goToPackageSitePlan('<tier>')` dengan label `Buka Site Plan Paket <tier>`.
  - `index.html`: Dropdown inline `pkg-siteplan-dropdown` untuk Diamond, Platinum, Gold, dan Ekonomis dihapus agar tidak menyisakan kontrol tersembunyi.
  - `app.js`: `goToPackageSitePlan` memakai `defaultCluster` dari `PACKAGE_TIER_CONFIG` saat klaster tidak diberikan.
  - `app.js`: Fungsi dropdown yang tidak lagi dipakai dihapus.
  - `scratch/package-siteplan-nav-check.js`: Test Playwright untuk klik keempat tombol dan verifikasi panel, banner paket, tab aktif, target 44 px, dan overflow.
- **Verification**:
  - Lebar 360, 375, 390, 414, dan 1440: keempat tombol membuka `panelSitePlan`, menyembunyikan `panelUnit`, menampilkan banner paket yang sesuai, dan mengaktifkan tab Site Plan.
  - Tidak ada `pkg-siteplan-dropdown` tersisa, tidak ada overflow horizontal, dan tinggi tombol 44 px.
  - `node --check app.js` lolos.
  - Screenshot mobile 390 untuk katalog dan Site Plan setelah klik diperiksa.
  - Hasil test: `RESULT PASS`.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

### [2026-12-08] Progress #218: Katalog Unit Menampilkan Site Plan Tertanam Tanpa Pindah Tab (`index.html`, `styles.css`, `app.js`, `scratch/package-siteplan-nav-check.js`)

- **Context & Objective**: User ingin tampilan Katalog Unit kembali seperti semula, lalu tombol `btn-pkg-siteplan-toggle` menampilkan halaman Site Plan saat ini di dalam alur katalog, tanpa navigate atau mengaktifkan tab Site Plan.
- **Key Changes Implemented**:
  - `index.html`: Label tombol paket dan ikon chevron dikembalikan seperti semula. Handler diarahkan ke `openEmbeddedSiteplan('<tier>', event)`.
  - `index.html`: Menambahkan tombol tutup `siteplanEmbeddedClose` di dalam `panelSitePlan`, hanya tampil saat mode tertanam.
  - `styles.css`: `#panelSitePlan.is-embedded-overlay` menjadi panel penuh di atas katalog, dengan scroll sendiri, safe area, dan tanpa mengubah layout Site Plan normal.
  - `app.js`: `openEmbeddedSiteplan` menerapkan filter paket lalu menampilkan panel Site Plan sebagai dialog tertanam. `closeEmbeddedSiteplan` mengembalikan fokus ke tombol asal.
  - `app.js`: Escape, `Ganti Paket`, `switchLandingTab`, dan `openUnitDetail` menutup overlay agar tidak ada state tertinggal.
  - `app.js`: Fungsi navigasi paket lama yang tidak terpakai dihapus.
- **Verification**:
  - Playwright PASS di 360, 375, 390, 414, dan 1440 px untuk keempat paket.
  - Katalog tetap aktif, tab Site Plan tidak aktif, banner paket sesuai, tombol tutup 44 x 44 px, tanpa overflow horizontal.
  - Tutup lewat tombol X, Escape, dan `Ganti Paket` mengembalikan katalog bersih tanpa class atau inert tertinggal.
  - Fokus awal masuk ke tombol tutup. `node --check app.js` lolos.
  - Screenshot mobile dan desktop untuk katalog serta Site Plan tertanam diperiksa.
  - Hasil test: `RESULT PASS`.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

### [2026-12-08] Progress #219: Bar Navigasi Ruang 1-7 Transparan dan Tombol Kembali Bergaya Primer (`styles.css`, `scratch/room-bar-theme-check.js`)

- **Context & Objective**: User meminta `room-bottom-bar` pada Ruang 1-7 tidak memiliki warna latar. Hanya tombol di dalamnya yang berwarna. Tombol `btn-detail-nav-back btn-back-icon-only` juga perlu border tipis dan warna seperti `btn-primary-forest`.
- **Key Changes Implemented**:
  - `styles.css`: `room-bottom-bar` dibuat transparan, tanpa backdrop blur, border atas, dan shadow.
  - `styles.css`: Tombol kembali pada bar ruang diberi gradien hijau primer, border tipis krem, dan shadow yang sama dengan tombol utama.
  - `styles.css`: Hover tombol kembali memakai gradien primer yang lebih gelap.
  - `scratch/room-bar-theme-check.js`: Test Playwright untuk semua pane Ruang 1-7 di beberapa lebar layar.
- **Verification**:
  - Ruang 1-7 pada 360, 390, dan 1440 px: background bar `none`, background color transparan, border atas 0, shadow `none`, backdrop filter `none`.
  - Tombol kembali berukuran 44 x 44 px, bergradien primer, border 1 px.
  - Tombol utama tetap bergradien dan tinggi minimal 44 px.
  - Overflow horizontal 0 di semua lebar uji.
  - Screenshot Ruang 2, 4, dan 7 diperiksa. Hasil test: `RESULT PASS`.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

### [2026-12-08] Progress #220: Background Pintu Terbuka Disamakan dengan Pintu Tertutup (`styles.css`, `scratch/door-bg-match-check.js`)

- **Context & Objective**: User meminta warna background pada pintu terbuka sama dengan pintu tertutup. Layar pintu tertutup memakai gradien radial gelap, sedangkan animasi pintu terbuka memakai gradien linear hijau yang lebih terang.
- **Key Changes Implemented**:
  - `styles.css`: `door-closing-overlay` diubah dari `linear-gradient(135deg, #11332a 0%, #1e4d40 100%)` menjadi `radial-gradient(circle at 50% 48%, #1d2c23 0%, #141f18 68%, #0e1510 100%)`, sama dengan `opening-overlay`.
  - `scratch/door-bg-match-check.js`: Test Playwright membandingkan background layar pintu tertutup dengan overlay pintu terbuka sebelum dan saat pintu mulai menutup.
- **Verification**:
  - Lebar 360, 390, dan 1440 px: nilai `backgroundImage` pintu tertutup, pintu terbuka, dan saat menutup identik.
  - Tidak ada overflow horizontal di semua lebar uji.
  - Screenshot pintu terbuka 390 px diperiksa, latar gelap sesuai layar pintu tertutup.
  - Hasil test: `RESULT PASS`.
- **Status**: Implemented and verified locally. Belum di-commit dan belum di-push.

---

### [2026-12-08] Progress #190: Compact Inline Site Plan Dropdown on `.btn-pkg-siteplan-toggle` (`app.js`, `styles.css`)
- **Objective**: Replace full-page/overlay navigation on `.btn-pkg-siteplan-toggle` with a compact inline dropdown showing cluster tabs and matching kavling options inside each package card.
- **Changes**:
  - `app.js` (`openEmbeddedSiteplan`, `getMatchingUnitsForPackage`, `renderPkgSiteplanDropdownContent`, `selectPkgSiteplanCluster`, `selectPkgSiteplanUnit`): Toggles `.pkg-siteplan-dropdown.is-open` inside the clicked `.katalog-pkg-card` (auto-closing other open dropdowns), renders cluster tabs + 3-column kavling chips filtered by `isLotMatchingPackage`, and opens `openUnitDetail` when a kavling chip is clicked.
  - `styles.css`: Styled `.pkg-siteplan-dropdown.is-open`, `.psd-head`, `.psd-cluster-tabs`, `.psd-cluster-tab`, `.psd-lots-grid` (`repeat(3, minmax(0, 1fr))`), and `.psd-lot-chip` (`min-height: 44px`).
- **Verification**:
  - `node -c app.js`: exit code `0`; `styles.css` brace depth `0`.
  - Chrome DevTools at `390px` on `#panelUnit`: `overflowX: 0`, `panelUnitActive: true`, `siteplanOverlay: false`, Diamond shows `["B.05","B.06","B.07"]` / Osaka `["A.08","A.09"]`, Ekonomis auto-closes Diamond and shows 14 lots.

---

### [2026-12-08] Progress #191: Full Compact Interactive Site Plan Inside Package Dropdown (`app.js`, `styles.css`)
- **Objective**: Upgrade `.pkg-siteplan-dropdown` for all 4 packages (`diamond`, `platinum`, `gold`, `ekonomis`) to render the complete interactive Site Plan (cluster tabs, map image + `.siteplan-lot-marker` overlay, kavling pills, and compact selected lot summary with Ekonomis LB toggle) inside the card dropdown.
- **Changes**:
  - `app.js` (`renderPkgSiteplanDropdownContent`, `selectPkgSiteplanLot`, `selectPkgSiteplanEcoLb`): Renders `SITEPLAN_DATA` map + positioned markers (`.is-pkg-match` / `.is-pkg-dimmed`), matching `.kavling-pill-btn`, and compact `.psd-lot-summary` with inline price formatting, Paket Ekonomis LB selector, and direct detail button.
  - `styles.css`: Added `.psd-map-wrap`, `.psd-map-img`, `.psd-pills-row`, `.psd-lot-summary`, `.psd-eco-opts`, `.psd-eco-btn`, `.psd-detail-btn`, and raised `.pkg-siteplan-dropdown.is-open` `max-height` to `1500px`.
- **Verification**:
  - `node -c app.js`: exit code `0`; `styles.css` brace depth `0`.
  - Chrome DevTools at `390px` on `#panelUnit`: `overflowX: 0`, `panelUnitActive: true`, `diamondMap: true`, `diamondMarkers: 15`, `diamondMatchMarkers: 3`, marker click updates `NAGOYA B.05` -> `NAGOYA B.07`, Ekonomis `B.02` LB toggle updates `Rp 645 Juta` -> `Rp 650 Juta`.

---

### [2026-12-08] Progress #221: Dropdown Site Plan Paket Ringkas Tanpa Navigasi (`app.js`, `styles.css`, `scratch/package-siteplan-compact-check.js`)

- **Context & Objective**: `.btn-pkg-siteplan-toggle` harus membuka dropdown pilihan siteplan di dalam kartu paket, bukan berpindah halaman, dan tampilannya harus lebih ringkas dari versi peta penuh sebelumnya.
- **Key Changes Implemented**:
  - `app.js` (`renderPkgSiteplanDropdownContent`): Dropdown kini hanya berisi tab klaster, deretan chip kavling yang bisa digeser horizontal, dan ringkasan kavling terpilih (luas, status, harga cash) plus satu CTA `Lihat Detail Kavling`. Peta, marker, pills, dan kartu skema harga dihapus dari dropdown. Fungsi `selectPkgSiteplanLot` dan `selectPkgSiteplanUnit` tetap dipakai; variabel tak terpakai `ct12Val`, `ct24Val`, `kprVal` dibuang.
  - `styles.css`: `.psd-lots-grid` menjadi flex satu baris dengan `overflow-x: auto` dan scrollbar tersembunyi; `.psd-lot-chip` `min-width: 58px`, `min-height: 44px`; `.pkg-siteplan-dropdown.is-open` `max-height: 520px`; baris spesifikasi ringkas `.psd-spec-rows` dan `.psd-spec-row` ditambahkan.
  - `scratch/package-siteplan-compact-check.js`: Uji otomatis 4 paket di 360, 390, dan 1440 px.
- **Verification**:
  - `node --check app.js` exit `0`.
  - Uji Playwright: `panelUnit` tetap `display:flex`, `panelSitePlan` tetap `display:none`, tab Site Plan tidak aktif, dropdown terbuka dengan tinggi 267 sampai 345 px (batas 380), chip dan klaster ada, tidak ada peta/pills/skema, CTA detail minimal 44 px, tanpa overflow horizontal, dan klik chip lain memperbarui ringkasan. `RESULT PASS` untuk 12 kombinasi.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-08] Progress #222: Laporan Harian IT Perspektif Pemasaran 8 Desember 2026 (`reports/laporan-2026-12-08/`)

- **Context & Objective**: Membuat laporan harian hari ini dengan template visual Laporan 5 Desember 2026, ditulis dari sudut pandang pemasaran, lengkap dengan snapshot sebagai lampiran.
- **Key Changes Implemented**:
  - `reports/laporan-2026-12-08/laporan.html`: 8 halaman A4 dengan struktur identitas laporan, ringkasan eksekutif pemasaran, checklist MKT-01 sampai MKT-07, kendala dan risiko persepsi merek, dampak funnel, rencana tindak lanjut, penutup, Lampiran A pemetaan progres, dan Lampiran B snapshot.
  - `reports/laporan-2026-12-08/assets/`: `logo-arm.jpg`, `01-beranda-390.png`, `02-katalog-dropdown-390.png`, `03-katalog-dropdown-1440.png`, `04-kpr-390.png`, `05-login-390.png`, `06-siteplan-390.png`, `07-pusat-kota-390.png`.
  - `scratch/report-2026-12-08-capture.js`: Mengambil ketujuh snapshot dari server lokal.
  - `scratch/report-2026-12-08-pdf.js`: Mengukur overflow tiap halaman, memvalidasi gambar, mengekspor PDF, dan menghitung jumlah halaman PDF.
  - PDF keluaran: `reports/laporan-2026-12-08/Laporan_Harian_Divisi_IT_Perspektif_Pemasaran_08_Desember_2026_Taufika.pdf`.
- **Verification**:
  - Runner PDF: 8 halaman, `overflowPages: []`, `imagesOk: true`, `pdfPages: 8`, ukuran sekitar 2,01 MB. Exit code `0`.
  - Halaman 1, 4, 5, 7, dan 8 diperiksa visual: tidak ada teks terpotong dan snapshot tampil utuh.
  - Catatan kejujuran: laporan menyatakan belum ada analitik produksi, sehingga tidak ada klaim angka konversi.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-08] Progress #223: Pricelist Desember 2026 + Harga Ekonomis Editable di Admin (`db.js`, `server.js`, `admin.html`, `admin.js`, `app.js`, `index.html`)

- **Context & Objective**: Memakai Pricelist Konsumen Desember 2026 (PDF) untuk Paket Gold, Platinum, dan Diamond, memakai PriceList permintaan Miss Fika (XLSX) untuk opsi harga Ekonomis, lalu menyimpan keduanya agar bisa diubah dari halaman admin.
- **Key Changes Implemented**:
  - `db.js`: 31 lot di-seed ulang dengan harga Desember (base dari PDF) dan kolom baru `eco_ck`, `eco_ct12`, `eco_ct24`, `eco_kpr` (dari XLSX). Tambah `ensureLotColumns()` untuk database lama, `applyDecemberPricelist()` dengan penanda meta `pricelist_version`, serta `getPublicLots()` dan `updateLot()` yang mendukung kolom ekonomis. Status kavling tidak diubah.
  - `server.js`: Validasi dan PATCH menerima empat field harga ekonomis.
  - `admin.html` / `admin.js`: Dialog Ubah Harga dipecah menjadi Harga Tipe Awal dan Harga Opsi Ekonomis, tabel dan kartu admin menampilkan CK Ekonomis, nilai 0 berarti unit tanpa opsi.
  - `app.js`: `PRICELIST_30_UNITS` memakai harga Desember dan LB tipe awal (95/75/110); `applyPricelistOverrides()` memakai `eco_*` eksplisit dari database dan hanya memakai rasio sebagai fallback. Ringkasan harga paket diperbarui.
  - `index.html`: Label harga kartu paket Diamond, Platinum, Gold, dan kartu showcase Diamond diperbarui.
- **Verification**:
  - `node --check app.js db.js server.js admin.js` exit `0`.
  - Database live: 31 lot, 30 lot memiliki harga ekonomis, 0 baris dengan harga lama, status A.01 Nagoya `Booking` tetap. Meta `pricelist_version = 2026-12-desember-r2`.
  - API live: A.02 base `990000000`, eco `895000000`, LB `95`. Frontend: `PRICELIST_30_UNITS` dan `ECONOMY_DOWNGRADE_PRICES` ter-override (31 override), detail A.02 menampilkan `Rp 990 Juta`, siteplan A.02 `Rp 990 Juta`, tanpa error konsol.
  - Admin UI di database sementara: login, dialog menampilkan eco, ubah `eco_ck` A.02 ke `893000000`, simpan berhasil dan tabel langsung berubah.
  - Server lokal di-restart. Backup database sebelum migrasi: `scratch/app.db.backup-2026-12-08-pricelist` beserta `-wal` dan `-shm`.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-08] Progress #224: Laporan Harian Kesiapan untuk Pelanggan (`reports/laporan-2026-12-08/`)

- **Context & Objective**: Laporan harian 8 Desember 2026 diminta ditulis dari sudut pandang kesiapan situs dipakai pelanggan, bukan hanya capaian teknis. Keluaran harus tetap di `Laporan_Harian_Divisi_IT_08_Desember_2026_Taufika.pdf`.
- **Key Changes Implemented**:
  - `reports/laporan-2026-12-08/laporan-kesiapan-pelanggan.html`: 8 halaman A4 dengan template visual yang sama. Isi baru: perjalanan pelanggan 8 tahap (kenal proyek sampai setelah booking), matriks uji 360 sampai 1440 px, checklist CR-01 sampai CR-08, tabel bukti harga database live (6 kavling), kendala dan risiko pelanggan, status kesiapan per tahap, rencana tindak lanjut, distribusi laporan, serta snapshot dengan caption kesiapan.
  - `scratch/report-2026-12-08-readiness-check.js`: Uji Chrome headless di 360, 375, 390, dan 414 px pada lima tab dan detail A.02.
  - `scratch/report-2026-12-08-readiness-pdf.js`: Render PDF, ukur overflow per halaman, validasi gambar, dan hitung halaman PDF.
  - `scratch/report-2026-12-08-capture.js` dijalankan ulang sehingga snapshot `assets/` memakai harga Desember 2026 terbaru.
  - PDF keluaran: `reports/laporan-2026-12-08/Laporan_Harian_Divisi_IT_08_Desember_2026_Taufika.pdf`.
- **Verification**:
  - Uji 4 lebar: `docOverflow` 0 dan `bodyOverflow` 0 di semua tab, detail A.02 menampilkan `Rp 990 Juta`, tanpa error JavaScript.
  - Renderer: `overflowPages: []`, `imagesOk: true`, `pdfPages: 8`, ukuran 2.013.198 byte.
  - Halaman 1 sampai 8 diperiksa visual: tidak ada teks terpotong dan snapshot memakai harga terbaru.
  - Temuan terbuka yang dicatat jujur di laporan: metrik hero Beranda masih `Rp 400 Jt` sementara harga mulai sekarang `Rp 645 Jt` Ekonomis atau `Rp 698 Jt` Gold; akun pembeli masih per perangkat; pembayaran booking manual; belum ada analitik produksi.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-08] Progress #225: Metrik Harga Perdana Beranda Diselaraskan ke Rp 645 Jt (`index.html`, laporan kesiapan)

- **Context & Objective**: Metrik "Harga Perdana Mulai" di Beranda masih memakai nilai lama `Rp 400 Jt`, tidak sesuai harga mulai pricelist Desember 2026 (`Rp 645 Jt` Ekonomis). Temuan ini juga tercatat di laporan kesiapan pelanggan.
- **Key Changes Implemented**:
  - `index.html`: `data-target` dan teks `count-up-stat` diubah dari `400` menjadi `645`, sehingga animasi dan nilai akhir menampilkan `Rp 645 Jt`.
  - `reports/laporan-2026-12-08/laporan-kesiapan-pelanggan.html`: temuan di halaman 2, 4, 5, dan caption B.1 diperbarui menjadi selesai atau selaras; ringkasan eksekutif sekarang menyebut tiga keterbatasan tersisa (akun perangkat, pembayaran manual, analitik); rencana item 1 diganti menjadi otomatisasi metrik dari data admin.
  - `scratch/report-2026-12-08-capture.js`: jeda snapshot Beranda ditambah agar animasi hitung selesai sebelum diambil.
  - PDF diregenerasi: `reports/laporan-2026-12-08/Laporan_Harian_Divisi_IT_08_Desember_2026_Taufika.pdf`.
- **Verification**:
  - Uji Chrome headless 360, 375, 390, dan 414 px: metrik hero `Rp 645 Jt`, `docOverflow` 0, error JavaScript 0.
  - Renderer laporan: `overflowPages: []`, `imagesOk: true`, `pdfPages: 8`, ukuran 2.014.853 byte.
  - Snapshot `assets/01-beranda-390.png` menampilkan `Rp 645 Jt`, cocok dengan caption dan paket Ekonomis.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-08] Progress #226: Status Site Plan Real-Time, Warna Tersedia/Booking/Terjual, dan Kavling Booking Terkunci (`app.js`, `styles.css`)

- **Context & Objective**: Status kavling yang diubah admin ke Booking tidak muncul tanpa reload. Site plan juga belum membedakan warna Tersedia, Booking, dan Terjual, serta kavling Booking masih bisa diklik.
- **Key Changes Implemented**:
  - `app.js`: Tambah `siteplanStatusClass()`, `isLotLockedStatus()`, `getSiteplanLot()`, dan `showAppToast()` sebagai dasar status dan pesan.
  - `app.js`: Marker dan pil site plan di Beranda serta halaman Site Plan kini memakai kelas `is-status-tersedia`, `is-status-booking`, atau `is-status-terjual`, plus `is-status-locked` untuk Booking dan Terjual.
  - `app.js`: Semua jalur klik dijaga status, yaitu `selectKavlingLot`, `handleSiteplanLotClick`, `openSiteplanPillUnitDetail`, `selectPkgSiteplanLot`, `selectPkgSiteplanUnit`, `openPreviewedUnitDetail`, `openRoom4SelectedUnitDetail`, dan `orderInspectedLot`. Klik kavling Booking atau Terjual menampilkan toast dan tidak mengubah pilihan.
  - `app.js`: Pemilihan otomatis awal kini memprioritaskan kavling Tersedia, dan pilihan pengguna dipertahankan saat render ulang.
  - `app.js`: Tambah `refreshPublicLotStatuses()` dan `refreshSiteplanViews()`. Status diambil dari `/api/lots` setiap 15 detik, saat tab kembali aktif (`visibilitychange`), dan saat jendela mendapat fokus, lalu marker, pil, inspector, serta dropdown paket yang terbuka dirender ulang.
  - `styles.css`: Tambah warna status marker dan pil: Tersedia hijau, Booking kuning dengan teks gelap, Terjual merah. Aturan dinaikkan spesifisitasnya agar menang atas `.is-active`, `.is-pink-lot`, `.is-pkg-match`, dan kartu `.sync-masterplan-card`. Pil pada kartu masterplan memakai versi tint terang dengan teks gelap.
- **Verification**:
  - `node --check app.js` exit `0`.
  - Uji Playwright dengan DB sementara (`scratch/status-test.db`, server port 3100) dan admin `admin/admin123`: A.02 Booking, A.03 Terjual, A.04 Tersedia.
  - Kelas dan warna terverifikasi: A.02 `is-status-booking` gradien `rgb(246, 208, 77)`, A.03 `is-status-terjual` gradien merah, A.04 `is-status-tersedia` gradien `rgb(46, 125, 50)`. Cursor kavling terkunci `not-allowed`.
  - Klik A.02 dan A.03 lewat elemen tidak mengubah `inspectedLotNumber`, tidak membuka preview, dan menampilkan toast "sedang Booking" atau "sedang Terjual". Klik A.04 tetap membuka preview.
  - PATCH admin A.04 menjadi Booking terlihat tanpa reload setelah event fokus. Uji interval murni: PATCH A.05 menjadi Booking muncul otomatis dalam 12 detik tanpa interaksi.
  - Uji 360, 375, 390, dan 414 px: `scrollWidth - innerWidth = 0` di semua lebar, error JavaScript 0. Snapshot 390 dan 1440 diperiksa: marker dan pil hijau, kuning, merah tampil jelas.
  - Server sementara port 3100 dihentikan dan DB sementara dihapus. Database live `data/app.db` tidak disentuh.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-08] Progress #227: Push Real-Time Status Kavling via SSE + Polling Cadangan 5 Detik (`server.js`, `app.js`, `index.html`)

- **Context & Objective**: Interval 15 detik terlalu lambat. Status admin perlu tampil hampir seketika, dengan cadangan 5 detik bila push tidak tersedia.
- **Key Changes Implemented**:
  - `server.js`: Tambah endpoint `GET /api/lots/stream` berbasis Server-Sent Events. Saat terhubung, klien menerima event `snapshot` berisi semua lot, lalu event `lot` setiap ada PATCH admin. Ada heartbeat 25 detik, pembersihan klien saat koneksi tutup, dan penutupan stream saat shutdown.
  - `server.js`: PATCH lot memanggil `broadcastLotUpdate(updated)` setelah `db.updateLot`, sehingga perubahan status dan harga langsung dikirim ke semua tab publik.
  - `app.js`: Tambah `initLotStatusStream()` dengan `EventSource`. Event `snapshot` dan `lot` memanggil `applyLotOverrides()` lalu `refreshSiteplanViews()`.
  - `app.js`: Polling cadangan diubah dari 15 detik menjadi 5 detik dan tetap berjalan sebagai jaring aman bila EventSource diblokir atau endpoint tidak tersedia.
  - `index.html`: Versi `app.js` dan `styles.css` dinaikkan ke `20261208_siteplan_status` agar browser tidak memakai cache lama selama satu jam.
- **Verification**:
  - `node --check app.js` dan `node --check server.js` exit `0`.
  - DB sementara port 3100: EventSource terbuka, snapshot awal menampilkan A.03 Terjual. PATCH A.02 menjadi Booking terlihat di marker dalam 14 ms. Ulangan lain mencatat 30 ms. Semua di bawah 1 detik.
  - Uji tanpa EventSource: status A.05 Booking muncul lewat polling 5 detik pada 1,98 detik setelah PATCH (tick interval berikutnya), tanpa error.
  - Server live port 3000 di-restart. `/api/health` OK dan `/api/lots/stream` mengirim `retry` plus snapshot. Halaman live: `lotStatusStream.readyState = 1`, 15 marker Nagoya dirender, overflow 0, error JavaScript 0.
  - Database live tidak diubah selama uji. Snapshot live memakai status yang ada, termasuk A.01 Booking.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-08] Progress #228: Site Plan Lengkap di Dropdown Paket (`app.js`, `styles.css`, `index.html`)

- **Context & Objective**: Dropdown paket `pkg-siteplan-dropdown is-open` hanya berisi pilihan kavling. Bagian ini perlu memuat site plan seperti halaman Site Plan: statistik, gambar peta, legenda, daftar kavling, dan pilihan yang sinkron.
- **Key Changes Implemented**:
  - `app.js`: `renderPkgSiteplanDropdownContent()` kini merender strip statistik (Kavling, Prasarana, Sarana, RTH), peta site plan dengan gambar `assets/drive/siteplan-nagoya.jpg`, overlay marker interaktif semua lot, dan legenda Tersedia/Booking/Terjual plus keterangan kavling redup di luar paket.
  - `app.js`: Marker peta dropdown memakai status dan kunci yang sama dengan halaman Site Plan. Kavling Booking dan Terjual menampilkan toast dan tidak bisa dipilih. Kavling di luar paket tetap redup dan tidak aktif.
  - `app.js`: Pilihan kavling dan cluster dipertahankan saat konten dropdown dirender ulang. `selectPkgSiteplanLot` dan `selectPkgSiteplanEcoLb` menyimpan serta memulihkan posisi scroll.
  - `styles.css`: Tambah blok gaya peta dropdown: batas tinggi dan scroll internal, marker berukuran kecil dengan label terbaca, penanda aktif, strip statistik, dan legenda.
  - `index.html`: Versi `app.js` dan `styles.css` dinaikkan ke `20261208_pkg_siteplan_map`.
- **Verification**:
  - `node --check app.js` dan `node --check server.js` exit `0`.
  - `node scratch/pkg-dropdown-map-check.js` PASS. Statistik, gambar (`imgOk: true`), dan legenda tampil. A.02 Booking, A.03 Terjual, A.04 Tersedia, B.06 Booking terkunci (`disabled: false` untuk kavling match, cursor `not-allowed`), B.05 terpilih.
  - Klik B.06 menampilkan toast "Kavling B.06 sedang Booking. Pilih kavling berstatus Tersedia." dan pilihan tetap B.05. Klik B.05 menghasilkan judul `Nagoya B.05`. Error JavaScript 0.
  - `node scratch/pkg-dropdown-overflow-check.js` PASS pada 360, 375, 390, dan 414 px: overflow halaman 0, overflow internal dropdown 0, 15 marker, statistik, legenda, dan gambar tampil, error JavaScript 0.
  - Snapshot 390 dan 1440 diperiksa: peta, marker berwarna status, legenda, dan chip kavling tampil tanpa overflow. Pada 390 tidak perlu scroll internal dropdown.
  - Server sementara port 3100 dihentikan, DB/cookie/log sementara dihapus, port 3100 bebas. Database live `data/app.db` tidak disentuh.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-09] Progress #229: Peta Site Plan di Beranda, Bottom Bar Katalog Unit, dan CTA Detail Unit di Site Plan (`index.html`, `app.js`, `styles.css`)

- **Context & Objective**: Beranda perlu menampilkan peta site plan langsung di bawah `#berandaMetricsGrid`, belum terikat paket karena paket belum dipilih di halaman itu. Tombol `.btn-pkg-siteplan-toggle` di kartu paket dihapus. Tab bottom bar "Site Plan" diganti "Katalog Unit", dan halaman Site Plan memakai bottom bar berisi tombol menuju detail unit setelah kavling dipilih.
- **Key Changes Implemented**:
  - `index.html`: Blok `#berandaHomeSiteplan` baru di dalam `.beranda-hero-box` setelah `#berandaMetricsGrid`, berisi judul "Master Site Plan", tab klaster Nagoya/Osaka/Tokyo, peta `#berandaHomeMapContainer` dengan gambar dan overlay marker, legenda status, dan tombol "Buka Site Plan Lengkap".
  - `index.html`: Empat tombol `btn-pkg-siteplan-toggle` (Diamond, Platinum, Gold, Ekonomis) dihapus; tiap kartu paket kini hanya berisi tombol pilih paket.
  - `index.html`: `#tabBtnSitePlan` diganti `#tabBtnUnit` berlabel "Katalog Unit" dengan ikon grid. Bottom bar menambah `#bottomBarSiteplanAction` berisi `#btnSiteplanBottomDetail` dan teks dinamisnya.
  - `index.html`: Tombol kembali `.siteplan-back-btn` 44x44 ditambahkan di header gelap halaman Site Plan, memanggil `switchLandingTab('Beranda')`.
  - `app.js`: Fungsi baru `switchBerandaHomeSiteplan()`, `renderBerandaHomeSiteplan()`, `openSiteplanPageForLot()`, `openFullSiteplanFromBeranda()`, `updateSiteplanBottomCta()`, dan `openSiteplanSelectedUnitDetail()`.
  - `app.js`: Peta Beranda sengaja tidak memakai filter paket (tanpa `is-pkg-match`/`is-pkg-dimmed`). Marker memakai status dan kunci yang sama dengan halaman Site Plan; kavling Booking/Terjual memunculkan toast dan tidak membuka halaman.
  - `app.js`: `switchLandingTab()` merender ulang peta Beranda saat tab Beranda aktif dan memperbarui CTA; `selectBerandaLot()` memperbarui label CTA; `refreshSiteplanViews()` merender ulang peta Beranda dan CTA agar status SSE/polling tetap hidup.
  - `styles.css`: Gaya blok `.beranda-home-siteplan`, tab klaster, peta, legenda, dan tombol; `:has(#panelSitePlan.is-active)` menyembunyikan `.bottom-bar-tabs` dan menampilkan CTA selebar bar; `.siteplan-back-btn` di header; versi `styles.css`/`app.js` dinaikkan ke `20261209_beranda_siteplan_nav`.
- **Verification**:
  - `node --check app.js` exit `0`.
  - `node scratch/beranda-siteplan-nav-check.js` PASS 25/25 pada 360/375/390/414/1440: peta ada setelah metrics grid, gambar termuat, marker Nagoya 15 / Osaka 9 / Tokyo 7, filter paket 0 di Beranda, tab bottom bar "Katalog Unit", toggle paket 0, tab row diganti CTA di Site Plan, CTA berubah saat kavling dipilih, CTA membuka detail Tokyo B.4, tombol kembali 44x44, kembali ke Beranda, overflow 0, error JavaScript 0.
  - Screenshot `scratch/beranda-siteplan-390.png`, `scratch/siteplan-bottom-cta-390.png`, `scratch/beranda-siteplan-1440.png` diperiksa: peta tampil penuh, CTA terbaca, layout desktop utuh.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-09] Progress #230: Perbaikan Halaman Site Plan - Label Marker, Bottom Bar, Navbar Sticky, dan Foto Klaster (`app.js`, `index.html`, `styles.css`, `assets/drive/`)

- **Context & Objective**: Halaman Site Plan punya label marker yang meluber dan saling menimpa, bottom bar dengan frame ganda yang jelek, navbar yang ikut terscroll, klik overlay marker berisiko membuka detail unit, dan belum ada gambar per klaster. Semua diperbaiki dan ditambah foto klaster dari folder Google Drive yang diberikan user.
- **Key Changes Implemented**:
  - `app.js`: Renderer marker halaman Site Plan dan Beranda kini menghormati flag `lot.compact`: kelas `is-compact-lot` ditambahkan, label memakai `shortLabel` (A2, B4), dan `marker-sub` (luas) tidak dirender untuk kavling compact. Ini menghilangkan teks yang meluber dan saling menimpa.
  - `app.js`: Konstanta `CLUSTER_PHOTOS` (nagoya, osaka, tokyo) dan pembaruan `#pageClusterPhotoImg` serta `#pageClusterPhotoTitle` di render site plan, sehingga foto klaster ikut berganti saat tab klaster diklik.
  - `app.js`: `openPreviewedUnitDetail()` dihapus. Preview kavling di bawah peta kini informasi saja; navigasi ke detail unit hanya lewat CTA bottom bar.
  - `index.html`: Kartu preview `#siteplanUnitPreviewCard` tidak lagi `onclick`/`role=button`; pill "Lihat Halaman Unit" dihapus. Blok `.cluster-photo-card` ditambahkan tepat di bawah `.kavling-quick-selector` halaman Site Plan.
  - `index.html`: Versi `styles.css` dan `app.js` dinaikkan ke `20261209_siteplan_fixes`.
  - `styles.css`: `.siteplan-navbar-header` di dalam `#panelSitePlan` menjadi `position: sticky; top: 0` (panel adalah scroll container). Bottom bar Site Plan dibuat transparan tanpa border/shadow sehingga CTA menjadi satu-satunya frame. Gaya `.cluster-photo-card`, caption gradien, dan `.is-compact-lot` ditambahkan.
  - `assets/drive/`: `cluster-nagoya.jpg` (1200x693), `cluster-osaka.jpg` (1280x714), `cluster-tokyo.jpg` (1280x714) diunduh dari folder Drive user dan dikompres (146-155 KB per file). File sumber besar dihapus.
- **Verification**:
  - `node --check app.js` exit `0`.
  - `node scratch/siteplan-fixes-check.js` PASS 16/16 pada 360/375/390/414: label marker tidak meluber (A2, A3, A4), bottom bar tanpa frame ganda (`none | 0px | none`), CTA tampil, foto klaster Nagoya/Osaka/Tokyo berganti sesuai tab, navbar `top=0` tetap saat panel discroll 420px, klik marker tidak membuka detail unit, CTA membuka detail Tokyo B.4, overflow 0, error JavaScript 0.
  - `node scratch/beranda-siteplan-nav-check.js` tetap PASS 25/25 (regresi Beranda, katalog, CTA, navbar kembali, overflow 360-1440).
  - Screenshot `scratch/fix-map-390.png`, `scratch/fix-bottom-bar-390.png`, `scratch/fix-cluster-photo-390.png`, `scratch/fix-mobile-390.png` diperiksa: marker rapi di dalam kotak kavling, CTA satu frame, foto klaster tampil dengan caption.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-09] Progress #231: Hapus Teks UTARA, Animasi Foto Klaster, dan Verifikasi Warna Booking (`index.html`, `styles.css`)

- **Context & Objective**: Teks "UTARA" pada badge kompas Site Plan perlu dihapus. Foto pada `.cluster-photo-card` perlu bergerak halus. Status kavling Booking perlu dipastikan tampil kuning.
- **Key Changes Implemented**:
  - `index.html`: `<span>UTARA</span>` dihapus dari `.siteplan-compass-badge`; badge kini hanya ikon kompas dengan `aria-hidden="true"`.
  - `styles.css`: Animasi `clusterPhotoDrift` (zoom 1.02 sampai 1.08, geser halus, 18 detik, alternate, infinite) pada `.cluster-photo-card img`, dimatikan saat `prefers-reduced-motion: reduce`.
  - `index.html`: Versi `styles.css` dinaikkan ke `20261209_siteplan_fixes2`.
- **Verification**:
  - `node scratch/siteplan-booking-check.js` PASS 8/8: teks UTARA hilang, `animationName = clusterPhotoDrift`, marker Booking Nagoya A.03/B.04/B.05, Osaka A.4, dan Tokyo B.5 memakai gradien kuning `rgb(246, 208, 77) -> rgb(224, 169, 27)`, error JavaScript 0.
  - `/api/lots` menunjukkan 6 lot Booking di database: Nagoya A.01, A.03, B.04, B.05; Osaka A.04; Tokyo B.05.
  - Screenshot `scratch/booking-nagoya-390.png` dan `scratch/booking-tokyo-390.png` diperiksa: marker dan pill Booking kuning, badge kompas tanpa teks.
  - Server lokal port 3000 dijalankan; halaman user `http://localhost:3000/` dan admin `http://localhost:3000/admin` dibuka di browser.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-09] Progress #232: Kavling A.01 Nagoya, Hapus Duplikat A.07, dan Label Kode Rumah Lengkap (`app.js`, `styles.css`, `index.html`)

- **Context & Objective**: Kavling A.01 Nagoya berstatus Booking di database tetapi tidak ada di `SITEPLAN_DATA`, sehingga tidak tampil kuning. Slot kavling kiri juga punya duplikat `A.07` (`A.07b`) dan label marker memakai kode pendek (A2, B4) yang tidak sesuai kode rumah.
- **Key Changes Implemented**:
  - `app.js`: `SITEPLAN_DATA.nagoya` kini memuat A.01 sampai A.09 berurutan pada sembilan fasad kiri. A.01 memakai data database (LT 88, LB 60 Gold, Hook Gate), status Booking diberikan oleh override database sehingga marker otomatis kuning. Entri duplikat `A.07b` dihapus; seluruh 15 kavling Nagoya kini unik (A.01-A.09, B.02-B.07).
  - `app.js`: Tiga renderer marker (site plan halaman, masterplan Beranda, dan render kavling lama) memakai `markerLabel`/`id` penuh; `shortLabel` tidak dipakai lagi dan dihapus dari data Nagoya.
  - `styles.css`: Ukuran label `.is-compact-lot .marker-id` menjadi `clamp(5.5px, 1.75vw, 9.5px)` dengan `line-height: 1`, `letter-spacing: -0.01em`, `white-space: nowrap`, supaya kode empat karakter seperti A.01 tetap di dalam kotak kavling.
  - `index.html`: Versi aset naik ke `styles.css?v=20261209_lot_codes` dan `app.js?v=20261209_lot_codes`.
  - `scratch/siteplan-fixes-check.js`: Ekspektasi label diperbarui dari `A2` ke `A.01`.
- **Verification**:
  - `node --check app.js` exit `0`.
  - `node scratch/verify-lot-codes.js` PASS 9/9 pada 360/375/390/414: 15 marker Nagoya, kode unik tanpa `A.07b`, label sama dengan kode rumah, A.01 `is-status-booking` dengan gradien kuning `rgb(246, 208, 77) -> rgb(224, 169, 27)`, label tidak meluber dari kotak kavling, overflow horizontal 0, error JavaScript 0.
  - `node scratch/siteplan-fixes-check.js` PASS 16/16 (navbar sticky, bottom bar tanpa frame ganda, foto klaster berganti, CTA detail unit, overflow 0).
  - `node scratch/siteplan-booking-check.js` PASS 8/8 (semua kavling Booking tetap kuning: Nagoya A.03/B.04/B.05, Osaka A.4, Tokyo B.5).
  - Screenshot `scratch/lot-codes-map-390.png` diperiksa: label A.01-A.09 dan B.02-B.07 terbaca di dalam kotak, A.01 kuning.
- **Status**: Selesai, belum di-commit.

---

### [2026-12-09] Progress #233: Badge Kompas Tidak Menutupi Kavling B.07 di Mobile (`styles.css`, `index.html`, `scratch/verify-lot-codes.js`)

- **Context & Objective**: Badge kompas di pojok kanan atas Site Plan menutupi label kavling B.07 pada layar 390px karena tinggi peta mobile kecil.
- **Key Changes Implemented**:
  - `styles.css`: Pada `max-width: 640px`, `.sync-masterplan-card .siteplan-compass-badge` dipindah ke `bottom: 8px; right: 8px` (`top: auto`), sehingga badge duduk di area jalan kanan bawah dan lepas dari marker kavling.
  - `index.html`: Versi `styles.css` naik ke `20261209_compass`.
  - `scratch/verify-lot-codes.js`: Ditambah cek irisan rect badge kompas dengan seluruh marker kavling.
- **Verification**:
  - `node scratch/verify-lot-codes.js` PASS 10/10 pada 360/375/390/414: badge kompas tidak beririsan dengan marker, 15 kode unik, A.01 kuning, label tidak meluber, overflow 0, error JavaScript 0.
  - Screenshot `scratch/lot-codes-map-390.png` diperiksa: B.07 dan labelnya terlihat penuh; badge kompas di kanan bawah area jalan.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #234: Konsolidasi Skema Pembayaran Detail Unit dan Simulasi KPR Bank Mitra (`index.html`, `app.js`, `scratch/detail-kpr-check.js`)

- **Context & Objective**: Halaman detail unit menampilkan skema pembayaran berlapis (3 kartu statis, kalkulator dengan tab KPR, dan grid perbandingan 4 skema) sehingga terasa double. Tujuan: satu presentasi terbaik plus simulator KPR setara halaman Beranda, harga terisi otomatis dari unit.
- **Key Changes Implemented**:
  - `index.html`: Hapus kartu statis "Pilihan Pembayaran Fleksibel" dan blok "Perbandingan Pembayaran". Kalkulator kini hanya `cash-keras`, `cash-12`, `cash-24`. Tambah seksi `#secDetailKprSim` "Simulasi KPR Bank Mitra" sebelum sticky bar: form harga/DP/tenor/bunga fix-berjenjang, kartu hasil, dan panel analisa penghasilan.
  - `app.js`: `recalculateDetailCalc()` menyimpan `currentDetailCalcBasePrice`; helper `syncDetailKprSim()` mengisi harga KPR dari kalkulator. Simulator KPR Beranda digeneralisasi dengan `kprSimState.home/.detail`, `kprState(scope)`, dan `kprEl(name, scope)`; semua handler menerima `scope` (`onKprPriceInput`, `onKprDpSlider`, `setKprRateMode`, `updateKprFromSlider`, `analyzeKprIncome`, `handleKprSimSubmit`, dll). Hapus skema KPR dari kalkulator detail, `onDetailKprSliderChange`, dan `selectDetailCompareScheme`.
  - Versi cache: `app.js?v=20261209_kpr_sim`, `styles.css?v=20261209_compass` (CSS KPR global dipakai ulang, tanpa CSS baru).
- **Verification**:
  - `node scratch/detail-kpr-check.js` PASS 15/15: satu blok skema, perbandingan dihapus, 3 pil skema, harga KPR otomatis Rp 698.000.000, angsuran Rp 4.529.382, pembayaran pertama Rp 260.829.382, plafon Rp 488.600.000, DP 30%, mode berjenjang menampilkan floating, analisa penghasilan jalan, kalkulator cash 12 bulan tetap, simulator KPR Beranda regresi PASS (Rp 5.932.879, DP 20%), tanpa overflow, tanpa error JavaScript.
  - `scratch/kpr-visual-2.js` pada 390px: seksi KPR (`secTop` 5877, tinggi 1964, scrollHeight 9462) dirender utuh; screenshot `kpr-*-390.png` dan `kpr-section-1280.png` diperiksa, tidak ada tumpang tindih sticky bar.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #235: Opsi KPR di Kalkulator Detail dan Istilah Pay Later (`index.html`, `app.js`, `styles.css`, `scratch/detail-kpr-check.js`, `scratch/kpr-tab-visual.js`)

- **Context & Objective**: Skema pembayaran detail unit perlu opsi KPR di `calc__inputs`; simulasi KPR baru muncul setelah opsi itu dipilih. Istilah Cash Tempo/Cash Bertahap diganti Pay Later.
- **Key Changes Implemented**:
  - `index.html`: Pil skema menjadi 4: Cash Keras, Pay Later 12 Bln, Pay Later 24 Bln, KPR Bank. Seksi `#secDetailKprSim` diberi `is-hidden` default. Judul, deskripsi, hint, FAQ, tab pembayaran Beranda, pricelist site plan memakai Pay Later. Versi cache: `styles.css?v=20261209_paylater`, `app.js?v=20261209_kpr_tab`.
  - `app.js`: `recalculateDetailCalc()` mendeteksi `schemeVal === 'kpr'`, menyembunyikan `.calc__result`, menampilkan seksi KPR, mengisi harga, menjalankan `updateKprFromSlider('detail')`, dan menulis sticky bar `KPR Rp ...`. Pindah ke skema cash mengembalikan hasil kalkulator dan menyembunyikan seksi KPR. Label skema, ringkasan config, katalog harga, dan surat memakai Pay Later.
  - `styles.css`: Aturan `is-hidden` scoped untuk `.kpr-sim-rate-field`, `.kpr-sim-afterfix`, `.kpr-sim-income-result`, `#secDetailKprSim`, dan `.calc__result` detail. Efek samping positif: field bunga floating dan blok setelah fix kini benar-benar tersembunyi pada mode Fix.
  - `scratch/detail-kpr-check.js`: 21 cek (4 pil, label Pay Later, KPR tersembunyi default, muncul saat dipilih, sticky KPR, kembali ke cash). `scratch/kpr-tab-visual.js`: bukti visual dan display field fix/berjenjang.
- **Verification**:
  - `node scratch/detail-kpr-check.js` PASS 21/21.
  - `node scratch/kpr-tab-visual.js`: mode Fix `fixedYears/floating/afterFix = none`; mode Berjenjang `flex`; screenshot `paylater-calc-390.png`, `kpr-tab-open-390.png`, `kpr-tab-tiered-390.png` diperiksa.
  - Regresi: `scratch/verify-lot-codes.js` PASS 10/10; `scratch/siteplan-fixes-check.js` PASS 16/16.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #236: Verifikasi Tab Pembayaran Beranda (Cash Keras, Pay Later, KPR) di Mobile (`styles.css`, `index.html`, `scratch/home-payment-tabs-check.js`)

- **Context & Objective**: Setelah label diganti Pay Later, pastikan tab pembayaran Beranda beserta panel dan simulatornya tetap berfungsi di mobile 390px, termasuk tap target.
- **Key Changes Implemented**:
  - `scratch/home-payment-tabs-check.js`: 17 cek untuk label tab, visibilitas panel, perhitungan cash, DP/cicilan Pay Later 12/24 bulan, plafon/angsuran KPR, slider DP/tenor, simulator KPR lanjutan (mode fix/berjenjang), overflow, tap target, dan error JavaScript.
  - `styles.css`: `.payment-tab-btn` naik dari 34px ke 44px tinggi (min-height dan height) agar memenuhi target sentuh mobile.
  - `index.html`: Versi `styles.css` naik ke `20261209_tap44`.
- **Verification**:
  - `node scratch/home-payment-tabs-check.js` PASS 17/17 pada 390px: Cash Keras total Rp 698 Juta; Pay Later DP Rp 279 Juta, cicilan 12 bln Rp 34,9 jt, 24 bln Rp 17,5 jt; KPR plafon Rp 513 Juta, angsuran Rp 4,3 jt; slider DP 40% dan tenor 25 tahun bereaksi; simulator KPR lanjutan Rp 5.932.879 dan field berjenjang tampil; overflow 0; tab tinggi 44px; error JS 0.
  - Screenshot `scratch/room6-fresh-390.png` dan `scratch/room6-paylater-fresh-390.png` diperiksa: panel Penuh, tanpa kliping, tab 2 baris rapi.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #237: Restrukturisasi Showcase Beranda, Rotasi Paket Unit, dan Pencahayaan Video (`index.html`, `app.js`, `styles.css`, `scratch/beranda-reorg-check.js`)

- **Context & Objective**: Rapikan Beranda: ringkasan statistik klaster dipindah ke bawah carousel, suffix KT/KM dihapus, ikon diperbesar, frame paket dipisah dari detail klaster dan ditaruh di bawah site plan, paket berganti otomatis Platinum/Diamond/Gold, serta foto video disamakan cahayanya dengan foto paket/klaster.
- **Key Changes Implemented**:
  - `index.html`: Panel `#showcaseStatsPanel` baru berisi `.showcase-stats-grid` dan kicker klaster aktif, ditempatkan setelah `#clusterShowcaseDisplay`. Kartu paket dihapus dari showcase dan blok `#berandaPaketUnit` baru (tetap memakai `.cluster-showcase-right` + `.showcase-diamond-card`) ditaruh setelah `.beranda-home-siteplan`, sebelum video. Paket memakai data Platinum, Diamond, Gold dengan spesifikasi tanpa KT/KM. Cache version menjadi `20261209_beranda_reorg`.
  - `app.js`: `renderShowcaseSlide()` tidak lagi mencetak stats; `renderShowcaseStats(key)` mengisi panel dan dipanggil dari `syncShowcaseClusterUI()`. Tambah `BERANDA_PACKAGES`, `renderBerandaPackage()`, `initBerandaPackageRotation()`, timer rotasi 6500 ms yang berhenti saat hover/focus atau panel tidak aktif, dan dots 44px untuk memilih paket. Nilai K. TIDUR/K. MANDI memakai angka tanpa suffix.
  - `styles.css`: Stats panel full-width dengan ikon 30px dan SVG 17px; grid 3 kolom di mobile, 6 kolom mulai 720px. Kartu klaster melebar penuh dan panel stats `align-items: stretch` di desktop. Blok paket baru mengikuti lebar site plan. Filter video menjadi `brightness(1.05) contrast(1.02) saturate(1.06) sepia(0.1) hue-rotate(-4deg)` dan overlay hijau diganti gradasi hangat `rgba(255, 190, 110, ...)`.
  - `scratch/beranda-reorg-check.js`: 28 cek layout, isi stats, rotasi manual/otomatis, target sentuh, filter video, overflow 360/375/390/414, dan desktop 1280.
- **Verification**:
  - `node scratch/beranda-reorg-check.js` PASS 28/28: stats di luar slide dan di bawah carousel, mengikuti klaster aktif (Nagoya 11 Unit, Osaka 8 Unit), tanpa KT/KM, ikon 30px, paket di bawah site plan dan di atas video, rotasi Diamond/Gold/otomatis Platinum, dots 44px, filter video hangat, overflow 0 di semua lebar, desktop 6 kolom dengan panel selebar carousel, error JavaScript 0.
  - Screenshot diperiksa: `scratch/beranda-showcase-reorg-390.png`, `scratch/beranda-package-reorg-390.png`, `scratch/beranda-video-warm-390.png`, `scratch/beranda-showcase-reorg-1280.png`, `scratch/beranda-package-reorg-1280.png`, `scratch/beranda-video-warm-1280.png`.
  - Regresi: `scratch/home-payment-tabs-check.js` PASS 17/17; `scratch/detail-kpr-check.js` PASS 21/21; `scratch/verify-lot-codes.js` PASS 10/10; `scratch/siteplan-fixes-check.js` PASS 16/16.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #238: Perbaikan Rotasi Paket, Relokasi Stats/CTA, dan Video Beranda (`index.html`, `app.js`, `styles.css`, `scratch/beranda-reorg-check.js`)

- **Context & Objective**: Kartu `.showcase-diamond-card` tidak terlihat berganti. Stats dan CTA harus pindah ke bawah dots paket. Video dan hero CTA harus pindah ke atas section showcase sebagai dua frame terpisah.
- **Key Changes Implemented**:
  - `app.js`: Rotasi paket memakai tiga gambar berbeda (`view-plat`, `view-diamond`, `view-gold`), interval 5000 ms, dan tidak lagi berhenti saat hover atau focus. `renderBerandaPackage()` memperbarui badge, judul, spesifikasi, harga, gambar, alt, aria-label, dan dots, dengan fade 180 ms.
  - `index.html`: `#berandaPaketUnit` kini berurutan kartu paket, dots, `#showcaseStatsPanel`, lalu `.showcase-cta-bar`. `.landing-video-card` dan `.hero-cta-action` menjadi anak langsung `#panelBeranda` tepat sebelum `#secBerandaUnitShowcase`, tetap dua frame terpisah. Showcase klaster hanya berisi carousel.
  - `styles.css`: Stats dan CTA memakai margin nol di dalam blok paket. Video diberi `flex: 0 0 auto` dan frame `min-height: 180px`; sebelumnya kartu kolaps menjadi 2px karena menjadi flex child langsung `#panelBeranda` dengan `overflow: hidden`.
  - Cache version menjadi `20261209_beranda_reorg3` pada `styles.css`, `app.js`, dan gambar paket.
- **Verification**:
  - `node scratch/beranda-reorg-check.js` PASS 37/37: stats dan CTA di bawah dots, video dan hero CTA di atas showcase serta terpisah, kartu paket 222px, kartu video 205px, frame video 203px, rotasi Diamond/Gold/otomatis Platinum dengan gambar berbeda, dots 44px, filter video hangat, overflow 0 pada 360/375/390/414, desktop 6 kolom, error JavaScript 0.
  - Screenshot diperiksa: `scratch/beranda-package-stats-390.png` (paket, dots, stats, CTA), `scratch/beranda-video-warm-390.png` (video hangat penuh di atas CTA dan showcase), `scratch/beranda-showcase-reorg-390.png` (showcase hanya carousel).
  - Regresi: `scratch/home-payment-tabs-check.js` PASS 17/17; `scratch/detail-kpr-check.js` PASS 21/21; `scratch/verify-lot-codes.js` PASS 10/10; `scratch/siteplan-fixes-check.js` PASS 16/16.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #239: Alur Site Plan Tanpa Paket, Filter Paket per Klaster, Pause Slideshow, FAQ IPL, Gate Simpan Desain, dan Panduan Halaman (`index.html`, `app.js`, `styles.css`, `scratch/flow-guides-check.js`)

- **Context & Objective**: Buka Site Plan dari Beranda harus dimulai tanpa paket terpilih dan semua kavling aktif. Pengunjung perlu filter paket per klaster dengan notifikasi saat kombinasi kosong, alur navigasi linier, slideshow yang berhenti saat disentuh, FAQ IPL, validasi simpan desain sebelum pembayaran, dan panduan visual sekali per halaman yang bisa dilewati.
- **Key Changes Implemented**:
  - `index.html`: FAQ "Berapa biaya IPL..." dengan jawaban Rp 5.000/meter per bulan (keamanan 24 jam, sampah, kebersihan) tepat setelah FAQ keamanan. `#siteplanPackageChooser` berisi chip Semua/Platinum/Diamond/Gold, jumlah kavling, catatan, dan empty state. Indikator langkah `1 Klaster - 2 Paket - 3 Kavling`. Cache version `20261209_flow_guides`.
  - `app.js`: `openFullSiteplanFromBeranda()` mereset tier dan filter sebelum pindah; `syncSiteplanPackageChooser()` menyinkronkan hitungan/active state; `notifyNoPackageUnits()` menampilkan toast debounce; `selectSiteplanPackageFilter()` dan `focusSiteplanPackageChooser()` menjalankan filter tanpa berpindah halaman. `updateSiteplanBottomCta()` menonaktifkan CTA saat kavling di luar paket. Slideshow showcase, paket, fasilitas, dan video berhenti permanen saat klik/sentuh. `requireSavedDetailLayout()` memblokir pesanan bila desain kustom belum disimpan. `PAGE_GUIDE_CONFIG` dan fungsi panduan menampilkan overlay sekali per halaman dengan tombol Kembali/Lanjut/Lewati/Selesai.
  - `styles.css`: Gaya chooser paket, indikator langkah, empty state, target sentuh chip 44px (2 kolom mobile, 4 kolom desktop), dan layer panduan halaman dengan highlight target serta tombol 44px.
  - `scratch/flow-guides-check.js`: 46 cek end-to-end untuk alur site plan, paket kosong/berisi, CTA, FAQ, pause slideshow, gate desain, dan panduan halaman.
- **Verification**:
  - `node --check app.js` OK.
  - `node scratch/flow-guides-check.js` PASS 46/46: Site Plan terbuka dengan tier null dan 15 kavling aktif; Osaka + Gold menampilkan empty state dan toast; Platinum Nagoya menandai 9 kavling dan chip count cocok; pindah klaster mempertahankan filter; CTA menolak kavling di luar paket; chip 44px; FAQ IPL setelah FAQ keamanan dengan tarif dan cakupan; paket/klaster/video/fasilitas berhenti setelah interaksi; pesanan diblokir saat desain belum disimpan dan lanjut setelah disimpan; panduan tampil/skip/tersimpan per halaman; overflow 0 pada 360/375/390/414; desktop filter 4 kolom tanpa overflow; tanpa error JavaScript.
  - Screenshot diperiksa: `scratch/siteplan-package-chooser-390.png`, `scratch/siteplan-package-chooser-1280.png`, `scratch/page-guide-unitdetail-360.png`.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #240: Sinkronisasi Fasilitas, Layout Ruang 4, Zoom/Geser Gambar Ruang 2-7, dan Alur Ruang Kunci (`index.html`, `app.js`, `styles.css`, `scratch/rooms-fix-check.js`, `scratch/room-zoom-overlap.js`)

- **Context & Objective**: Chip fasilitas tidak memperbarui judul utama, header studio Ruang 4 bertumpuk, gambar ruang belum bisa diperbesar/digeser, dan tombol Ruang 7 harus mengarah ke WhatsApp atau payment gateway sesuai jenisnya.
- **Key Changes Implemented**:
  - `app.js`: `updateFacilityView()` kini memperbarui `#facilityTitle` dan `alt` gambar selain tag/sub/desc, serta mereset zoom. `setupRoomImagePanZoom()` menambahkan kontrol `- / Reset / +` 44px dan drag pan (skala 1-3) pada `.room-visual-frame`; `resetRoomMediaZoom()` dipanggil saat gambar fasilitas atau unit berubah. `openQuickModal('visit'|'video')` membuka popup dengan tautan WhatsApp `62882007392379` dan pesan terisi; `openQuickModal('booking')` diarahkan ke `startRoom7UnitBooking()`.
  - `startRoom7UnitBooking()` memprioritaskan kavling yang tampil di ringkasan Ruang 7 (Nagoya B.02-B.04) agar booking B.02/B.03 seharga Rp 698 Juta, bukan kavling default A.02 (Rp 990 Juta).
  - `styles.css`: gaya `.room-zoom-controls` dan tombol 44px, perilaku `touch-action` (scroll vertikal di 1x, drag saat zoom), serta grid mobile `.lot-scale-header-bar` dua baris dengan toolbar static agar tidak menimpa skala.
  - `index.html`: versi cache `styles.css?v=20261209_rooms_fix` dan `app.js?v=20261209_rooms_fix2`.
  - Aset ruang 2/5/6/7 tetap memakai render resmi yang sudah tajam; pergerakan gambar ditambahkan lewat zoom dan drag.
- **Verification**:
  - `node --check app.js` OK.
  - `node scratch/rooms-fix-check.js` PASS 14/14: judul/tag/alt fasilitas ikut berubah (clubhouse, gate, gym), zoom in/drag/reset Ruang 2, kontrol Ruang 5/6/7, tautan WA kunjungan dan video call, booking B.02 dengan harga Rp 698.000.000, payment gateway aktif dengan pending order, header Ruang 4 rapi, serta overflow 0 pada 360/375/390/414.
  - `node scratch/room-zoom-overlap.js` PASS pada 360/375/390/414: tombol zoom 44x44, tidak menimpa tag/indikator, tanpa overflow.
  - Regresi: `node scratch/flow-guides-check.js` PASS 46/46; `node scratch/siteplan-booking-check.js` PASS 8/8; `node scratch/room-bar-theme-check.js` PASS.
  - Screenshot diperiksa: `scratch/room-zoom-2-390.png`, `scratch/room-zoom-5-390.png`, `scratch/room-zoom-6-390.png`, `scratch/room-zoom-7-390.png`, `scratch/rooms-fix-room4-header-390.png`, `scratch/rooms-fix-payment-390.png`.
- **Status**: Selesai, belum di-commit.

### [2026-12-09] Progress #241: Instalasi Skill Global, Aturan Sesi, dan Caveman Medium

- **Context**: Menyatukan skill Antigravity, aturan global OpenCode, progress memory, dan kompresi token Caveman medium.
- **Key Changes Implemented**:
  - `~/.config/opencode/AGENTS.md`: aturan sesi, progress 3-5 entri, cache deep lookup, skill wajib, Clean Architecture, mobile bottom bar, RTK, dan Caveman medium.
  - `~/.config/opencode/skills/`: antislop, antislop-code, antislop-ui, antislop-layoutmobile, antislop-copywriting, antislop-human, rtk, caveman, dan unslop.
  - `~/.config/opencode/vendor/caveman`: clone resmi repo Caveman; skill medium dipasang global.
  - `AGENTS.md`: panduan proyek The Park Townhouse.
  - `scripts/progress.mjs`: baca 5 entri terakhir, cache riwayat lama ke `.opencode/cache/progress-history.md`.
  - `.gitignore`: abaikan cache agent.
- **Verification**:
  - `node --check scripts/progress.mjs` OK.
  - `node scripts/progress.mjs tail 5` menampilkan #236-#240.
  - `node scripts/progress.mjs older 5 --query "Progress #200"` menemukan #200 dan menulis cache 488 entri.
  - Skill global terdeteksi oleh OpenCode.
  - Commit `d2862f0` berhasil di-push ke `origin/main`.
- **Status**: Selesai dan sudah di-commit.

### [2026-12-09] Progress #242: Pembersihan Banner Paket Site Plan, Galeri Klaster Geser + Lightbox, dan Highlight Unit Terpilih (`index.html`, `app.js`, `styles.css`)

- Context: Hapus `.siteplan-active-package-banner`, sembunyikan peta site plan saat klaster tidak memiliki unit paket, ubah `.cluster-photo-card` menjadi galeri geser multi-foto dengan lightbox, dan bedakan warna unit terpilih di Site Plan.
- Changes: `index.html` menghapus `#siteplanActivePkgBanner`, menambah track geser + tombol prev/next + dots + `#clusterPhotoLightbox` serta cache `20261209_siteplan_gallery`; `app.js` menambah `CLUSTER_PHOTOS.*.gallery`, `renderClusterPhotoGallery`, `openClusterPhotoLightbox`, dan menyembunyikan `#pageSiteplanMapContainer` saat `matchCount === 0`; `styles.css` memberi warna gold kontras untuk marker/pil `.is-active`, galeri snap-scroll, dan lightbox 44px.
- Verification: `node --check app.js server.js admin.js` OK; `node scratch/siteplan-gallery-check.js` PASS 14/14 (360/375/390/414/1280 px, overflow 0, 0 error); `node scratch/flow-guides-check.js` PASS 46/46.
- Status: done.

### [2026-12-09] Progress #243: Hapus Label Paket di Peta, Back Detail Unit ke Site Plan, Hapus Flow Steps, dan Tombol Pintu Awal Berbentuk Pintu Tertutup (`index.html`, `app.js`, `styles.css`)

- Context: Hapus tulisan Paket Gold/Diamond/Platinum pada pin peta, arahkan tombol back Detail Unit kembali ke halaman asal (Site Plan), hapus `.siteplan-flow-steps`, sembunyikan `.floating-return-btn` di Site Plan, dan ubah ikon Pintu Awal menjadi pintu ganda tertutup.
- Changes: `index.html` menghapus `.siteplan-flow-steps`, mengganti SVG refresh `#floatingReturnBtn` dengan `.floating-door-emblem` pintu ganda tertutup, serta memperbarui cache `20261209_map_door`; `app.js` menghapus `cmp-tier` dan `cluster-pill-sub` dari pin/popup Leaflet, melacak `unitDetailReturnTab` di `openUnitDetail`/`closeUnitDetail`, dan menyembunyikan `#floatingReturnWidget` saat `SitePlan` aktif; `styles.css` menata `.floating-return-btn` dan `.floating-door-emblem` (>= 44 px).
- Verification: `node --check app.js` OK; `node scratch/map-door-back-check.js` PASS 11/11 (360/375/390/414/1280 px, overflow 0, 0 error); `node scratch/siteplan-gallery-check.js` PASS 14/14.
- Status: done.

### [2026-12-09] Progress #244: Samakan Tombol Back Site Plan dengan Detail Unit (`index.html`, `styles.css`)

- Context: Tombol back di halaman Site Plan masih memakai panah + bingkai lingkaran, berbeda dari tombol back di Detail Unit.
- Changes: `index.html` menyamakan `.siteplan-back-btn` dengan `.btn-detail-nav-back.btn-back-icon-only` memakai chevron `#f7ecd6` dan memperbarui cache `styles.css?v=20261209_siteplan_back`; `styles.css` menghapus border dan latar lingkaran `.siteplan-back-btn` dengan ukuran 44x44 px.
- Verification: `node scratch/map-door-back-check.js` PASS 12/12 (44x44 px, border 0px, bg transparan, chevron cocok, overflow 0 pada 360/375/390/414/1280 px, 0 error).
- Status: done.

### [2026-12-09] Progress #245: Tombol Close Lightbox Detail Unit & Pintu Awal Logo Pintu Tanpa Tulisan (`index.html`, `styles.css`)

- Context: Tombol close lightbox Detail Unit kurang terlihat di mobile, dan tombol Pintu Awal perlu memakai logo pintu melengkung tanpa tulisan.
- Changes: `index.html` mengganti isi `#floatingReturnBtn` dengan `assets/drive/logo-door.png` tanpa label teks serta memperbarui cache `styles.css?v=20261209_door_logo_close`; `styles.css` menata `.floating-return-door-only` (`48x58 px` pintu lengkung gelap-emas) dan mengunci `#unitPhotoLightboxModal` (`max-height: 92dvh`, `.lightbox-title-wrap { min-width: 0 }`, `.btn-lightbox-close` kontras `44x44 px` berbingkai emas).
- Verification: `node scratch/map-door-back-check.js` PASS 14/14 (logo pintu 48x58 px tanpa teks, close lightbox 44x44 px di dalam viewport dan menutup bersih, overflow 0 pada 360/375/390/414/1280 px, 0 error).
- Status: done.

### [2026-12-09] Progress #246: Perbesar Tombol Pintu Awal & Laporan Harian IT 9 Desember 2026 (`index.html`, `styles.css`, `reports/laporan-2026-12-09/`)

- Context: Perbesar tombol pintu `.floating-return-door-only`, beri jarak lebih tinggi di atas bottom bar, dan susun Laporan Harian Divisi IT 9 Desember 2026 (teknis + kesiapan + 7 snapshot lampiran).
- Changes: `styles.css` menaikkan `.floating-return-widget` ke `calc(126px + env(safe-area-inset-bottom, 16px))` dan memperbesar `.floating-return-door-only` menjadi `58x70 px` (logo `38x50 px`); `index.html` memperbarui cache `styles.css?v=20261209_door_logo_xl2`; `reports/laporan-2026-12-09/` berisi `laporan.html`, 7 snapshot `assets/*.png`, dan `Laporan_Harian_Divisi_IT_09_Desember_2026_Taufika.pdf`.
- Verification: `node scratch/map-door-back-check.js` PASS 14/14 (ukuran 58x70 px, `gapAboveBar: 39`, overflow 0 pada 360/375/390/414/1280 px, 0 error); PDF berhasil dirender A4.
- Status: done.

### [2026-12-09] Progress #247: Perbaiki Penyembunyian Pintu Awal di Site Plan & Sinkronisasi Snapshot Laporan (`index.html`, `styles.css`, `reports/laporan-2026-12-09/`)

- Context: Snapshot 01/02/07 sebelumnya masih menangkap overlay transisi pintu dan snapshot 04 masih menampilkan tombol Pintu Awal di Site Plan akibat aturan CSS `:has(.landing-bottom-bar.is-visible)`.
- Changes: `styles.css` menambahkan `#phoneShell:has(#panelSitePlan.is-active) .floating-return-widget` dan `#landingPageView:has(#panelSitePlan.is-active) .floating-return-widget { display: none !important; }`; `index.html` memperbarui cache `styles.css?v=20261209_door_siteplan_hide`; `scratch/capture-report-2026-12-09.js` menunggu transisi pintu selesai sebelum mengambil snapshot dan merender ulang `Laporan_Harian_Divisi_IT_09_Desember_2026_Taufika.pdf`.
- Verification: `node scratch/map-door-back-check.js` PASS 14/14; seluruh 7 snapshot `assets/*.png` diperiksa dan sesuai halamannya; PDF dirender ulang.
- Status: done.

### [2026-12-09] Progress #248: Auto-Zoom Room 1/5/6, Frame Solid `.nav-hint-locked`, & Alur Denah/Customizer Room 4 (`index.html`, `app.js`, `styles.css`)

- Context: Hapus tombol zoom manual pada Room 1/5/6 menjadi auto zoom in/out, beri frame solid pada `.nav-hint-locked` Room 4, sembunyikan frame denah/customizer sebelum kavling disimpan, dan samakan tampilan denah asli + launcher customizer Room 4 dengan Detail Unit.
- Changes: `app.js` melewati `.room-zoom-controls` untuk `#room-1`, `#room-5`, `#room-6`, menambahkan `syncRoom4FloorplanAndCustomizer()`, `toggleRoom4CustomDenah()`, `buildCustomizerLauncherMarkup()`, dan memakai ulang `renderUnitDetailFloorplanGallery(lb, 'room4FloorplanGallerySec')`; `index.html` menyembunyikan `#customizerCard` (`hidden`), menambah `#room4FloorplanGallerySec`, dan memperbarui cache `20261209_room_zoom_denah`; `styles.css` menambahkan `@keyframes roomAutoZoomPulse` untuk Room 1/5/6 dan frame hijau solid `#11332a` berbingkai emas pada `#roomBarPane4 .nav-hint-locked`.
- Verification: `node --check app.js` OK; `node scratch/room156-room4-denah-check.js` PASS 13/13 (overflow 0 pada 360/375/390/414/1280 px, 0 error).
- Status: done.

### [2026-12-09] Progress #249: Pembaruan Snapshot & Lampiran Laporan Harian 9 Desember 2026 (`reports/laporan-2026-12-09/`)

- Context: Sinkronkan lampiran snapshot laporan harian agar mencerminkan perubahan terbaru Room 5 (auto-zoom tanpa tombol) dan Room 4 (frame `.nav-hint-locked` solid + denah resmi).
- Changes: `scratch/capture-report-2026-12-09.js` memperbarui `06-ruang-5-sync-zoom-390.png` dan menambah `08-ruang-4-denah-390.png`; `reports/laporan-2026-12-09/laporan.html` memperbarui keterangan Gambar B.6 dan menambah Gambar B.7 (Ruang 4) serta B.8 (Desktop 1280 px); PDF dirender ulang.
- Verification: Seluruh 8 snapshot `assets/*.png` diperiksa langsung sesuai halamannya; `Laporan_Harian_Divisi_IT_09_Desember_2026_Taufika.pdf` terbarui.
- Status: done.

### [2026-12-09] Progress #250: Pembesaran Skala Font Ramah Usia per User Persona & Hook (`app.js`, `index.html`)

- Context: Perbesar ukuran font, floor minimum (`minBase`), dan `line-height` sesuai rentang usia tiap persona P1-P6 (23-65 tahun) saat diakses lewat hook URL.
- Changes: `app.js` memperbarui `PERSONA_TYPOGRAPHY` (`p1` 1.04x / min 10.5px, `p4` 1.06x / min 10.5px, `p3` 1.08x / min 11px, `p2` 1.10x / min 11.5px, `p5` 1.18x / min 12px, `p6` 1.24x / min 12.5px) dan menerapkan `line-height` pada `document.body` di `applyPersonaTypography()`; `index.html` memperbarui cache `app.js?v=20261209_persona_fonts`.
- Verification: `node --check app.js` OK; `node scratch/persona-font-check.js` PASS 37/37 (seluruh 6 hook aktif, `body` 16.64-19.84 px, overflow 0 pada 360/375/390/414/1280 px, 0 error).
- Status: done.

### [2026-12-09] Progress #251: Lewati Validasi Kanvas Saat Customizer Room 4 Tidak Dibuka (`app.js`, `index.html`)

- Context: Menekan Simpan Desain Ruangan di Room 4 tanpa membuka studio kustomisasi sempat diblokir oleh `findCanvasGaps()` ("2 kanvas belum penuh").
- Changes: `saveRoomCustomization()` di `app.js` hanya menjalankan `findEmptyCustomRooms()` dan `findCanvasGaps()` ketika `.denahku-studio-wrapper` aktif di `#room4DenahkuStudioContainer`; jika pengguna memakai denah asli, simpan langsung berhasil dan membuka tombol lanjut. Cache `app.js?v=20261209_save_room_fix` di `index.html`.
- Verification: `node --check app.js` OK; `node scratch/room156-room4-denah-check.js` PASS 14/14 (`saved: true`, `nextDisabled: false`, overflow 0 pada 360/375/390/414/1280 px, 0 error).
- Status: done.

### [2026-12-09] Progress #252: Responsive Auto-Layout Frame saat Skala Font Berubah (`styles.css`, `app.js`, `index.html`)

- Context: Pastikan seluruh halaman, header, bottom bar, banner, tombol, FAQ, dan kartu tetap rapi, responsif, dan auto-layout tanpa keluar frame saat skala font persona (hingga `1.24x`) aktif.
- Changes: `app.js` mengecualikan `.siteplan-lot-marker` di `buildPersonaFontRulesCss()` agar pin peta tetap proporsional; `styles.css` mengubah tinggi tetap/`nowrap` menjadi auto-layout responsif pada `.top-header`, `.landing-bottom-bar` / `.bottom-nav-tab`, `.faq-question-btn`, `.map-actions-row` tombol, `.theme-banner-wrap`, `.btn-theme-page`, `.ch-area-img-box`, `.sp-spec-item`, `.siteplan-stat-cell`, `.spec-badge-count`, dan `.bookmark-badge`; `index.html` memperbarui cache `20261209_responsive_font_frames`.
- Verification: `node --check app.js` OK; `node scratch/persona-font-check.js` PASS 37/37 (0 overflow pada 360/375/390/414/1280 px, 0 console/page error); audit frame lintas tab & Room 1-7 bersih.
- Status: done.

### [2026-12-09] Progress #253: Hapus `cermin-persona-tabs` di Ruang Cermin (`index.html`)

- Context: Hapus pilihan tab persona manual (`cermin-persona-tabs`) di halaman Ruang Cermin (`#room-2`) sesuai permintaan.
- Changes: `index.html` menghapus blok `.cermin-persona-nav` dan `#cerminPersonaTabs` (`.cermin-persona-tabs`) dari `#cerminContentCard` di `#room-2`, sambil mempertahankan kuis default dan hook URL persona.
- Verification: `node scratch/persona-font-check.js` PASS 37/37; pemeriksaan `#room-2` mengonfirmasi `.cermin-persona-tabs` tidak ada (`hasTabs: false`), `quizVisible: true`, `overflow=0`, dan 0 console/page error.
- Status: done.

### [2026-12-09] Progress #252: Pemulihan `styles.css` & Auto-Layout Responsif untuk Seluruh Skala Font Persona (`index.html`, `styles.css`)

- Context: Pastikan seluruh halaman tetap rapi, responsif, auto-layout, dan tidak terpotong/melebihi frame saat skala font persona membesar hingga P6 (`1.24x`, `minBase 12.5px`), sekaligus memulihkan bagian akhir `styles.css` yang sempat terpotong diff preview.
- Changes: `styles.css` dipulihkan penuh dari `5060db0` (34.315 baris) lalu ditambah aturan auto-layout `html[data-persona-hook]`: `min-width: 0` + `overflow-wrap: break-word` pada kartu/sel, `height: auto; min-height: 44px; white-space: normal` pada seluruh tombol pil/chip/tab, `.faq-categories` dan `.social-link-pill` wrap rapi, `.social-links-grid` 1 kolom di `<=520px`, `.showcase-stats-grid` 2 kolom di `<720px`, dan `.house-specs-grid` 1 kolom di `<=520px` untuk P5/P6. Cache `styles.css?v=20261209_responsive_autolayout` di `index.html`.
- Verification: `node scratch/persona-layout-audit.js` (P6 di `360px`) PASS 13/13 view (`Beranda`, `Unit`, `SitePlan`, `Fasilitas`, `SuratCinta`, `UnitDetail`, `Room1`-`Room7`) dengan `overflowX: 0` dan `clipped: []`.
- Status: done.

### [2026-12-09] Progress #253: Tombol Pintu Awal Menjadi Logo Emas Murni Tanpa Bingkai/Latar (`index.html`, `styles.css`)

- Context: Ganti tampilan `.floating-return-btn.floating-return-door-only` menjadi gambar logo pintu emas transparan (`assets/drive/logo-door.png`) tanpa latar gelap maupun bingkai kotak/lengkung.
- Changes: `styles.css` menghapus `background`, `border`, `box-shadow`, `backdrop-filter`, dan garis tengah `::after` pada `.floating-return-door-only` / `.floating-door-portal`, serta memperbesar logo menjadi `64x74 px` dengan `drop-shadow` halus; cache `styles.css?v=20261209_door_logo_pure` di `index.html`.
- Verification: `node scratch/map-door-back-check.js` PASS 14/14 (`width: 64`, `height: 74`, `gapAboveBar: 43`, overflow 0 pada `360/375/390/414/1280 px`, 0 error).
- Status: done.

### [2026-12-09] Progress #254: Perbaiki Pemenggalan Kata Tombol FAQ & Audit Zero-Clipping Semua Frame (`index.html`, `styles.css`)

- Context: Tombol `.faq-cat-btn` (`Legalitas`, `Pembayaran`, `Fasilitas`) sempat terpenggal di tengah kata karena `.faq-category-pills` memaksa 4 kolom sempit dan `overflow-wrap: break-word`.
- Changes: `styles.css` mengatur `.faq-category-pills` menjadi `display: flex; flex-wrap: wrap; gap: 8px`, `.faq-cat-btn` memakai `flex: 1 1 auto; white-space: nowrap; min-height: 44px; padding: 8px 14px`, serta seluruh tombol pil/chip memakai `overflow-wrap: normal; word-break: normal`. Cache `styles.css?v=20261209_faq_pills_wrap` di `index.html`.
- Verification: `node scratch/midword-audit.js` dan `node scratch/persona-layout-audit.js` (`P6` di `360px`) PASS 13/13 view (`Beranda`, `Unit`, `SitePlan`, `Fasilitas`, `SuratCinta`, `UnitDetail`, `Room1`-`Room7`) dengan `overflowX: 0`, `clipped: []`, dan tanpa pemenggalan kata tombol.
- Status: done.

### [2026-12-09] Progress #255: Samakan Ukuran Font Navbar Room 1-7 dengan Navbar Dashboard (`index.html`, `styles.css`)

- Context: Ukuran font navbar `.top-header` pada Room 1-7 (`17px` / `8.5px`) berbeda dari navbar dashboard `.landing-navbar` (`11.5px` / `10px`).
- Changes: `styles.css` menyamakan `.top-header .brand-title` (`11.5px`, `font-weight: 700`, `Cormorant Garamond`), `.top-header .brand-subtitle` (`10px`, `font-weight: 500`, `Cormorant Garamond`), serta `.replay-btn` / `.cards-pill` (`10px`, `Plus Jakarta Sans`). Cache `styles.css?v=20261209_room_navbar_font` di `index.html`.
- Verification: Computed style Chrome menunjukkan `.top-header .brand-title` = `11.5px` (`700`, `0.345px`) dan `.brand-subtitle` = `10px` (`500`, `normal`), identik dengan `.landing-navbar`, `overflow: 0`.
- Status: done.

### [2026-12-09] Progress #256: Warna Pintu Masuk pada `.floating-door-portal` & Navbar Room 1-7 Identik di Semua Hook (`index.html`, `styles.css`)

- Context: Berikan warna seperti pintu masuk (`.door-arch-frame` + `.door-leaf`) pada `.floating-door-portal` dan samakan ukuran font `.top-header` Room 1-7 dengan `.landing-navbar` pada seluruh hook persona (`default`, `P1`-`P6`).
- Changes: `styles.css` menyamakan aturan dasar `.brand-title` (`11.5px / 700`) dan `.brand-subtitle` (`10px / 500`) agar `#personaFontStyle` menskalakannya identik dengan `.landing-navbar` di semua hook, serta memberi bingkai `linear-gradient(180deg, #75644a 0%, #3d3327 55%, #1b1713 100%)` dan latar `radial-gradient(circle at 50% 48%, #1d2c23 0%, #141f18 68%, #0e1510 100%)` pada `.floating-return-door-only` / `.floating-door-portal` (`60x72 px`). Cache `styles.css?v=20261209_door_color_navbar_hooks` di `index.html`.
- Verification: Uji Chrome pada 7 hook (`default`, `?keluarga`, `?usaha`, `?profesional`, `?perantau`, `?upgrade`, `?hadiah`) menunjukkan ukuran font `.top-header` 100% identik dengan `.landing-navbar` (`11.5/10` s/d `15.5/15.5 px`); `node scratch/map-door-back-check.js` PASS 14/14.
- Status: done.

### [2026-12-09] Progress #254: Hapus `.room-zoom-controls` di Ruang Cermin & Ruang Kunci + Perbaikan Overlap `.sp-spec-item` (`app.js`, `styles.css`, `index.html`)

- Context: Hapus tombol zoom manual (`.room-zoom-controls`) pada Ruang Cermin (`#room-2`) dan Ruang Kunci (`#room-7`), serta perbaiki overlap teks `Sarana & Clubhouse 254,25 m²` dengan `RTH 119,60 m²` di `.siteplan-top-specs-box`.
- Changes: `app.js` menambahkan `#room-2` dan `#room-7` ke pengecualian `setupRoomImagePanZoom()`; `styles.css` menambahkan `#room-2 .room-visual-img` dan `#room-7 .room-visual-img` ke `roomAutoZoomPulse` serta mengubah `.siteplan-top-specs-box` ke `repeat(2, minmax(0, 1fr))` dan `.sp-spec-item` agar membungkus rapi; `index.html` memperbarui cache `20261209_room27_no_zoom`.
- Verification: `node --check app.js` OK; pemeriksaan Playwright `/?hadiah` (390 px) mengonfirmasi `room2: 0`, `room7: 0` `.room-zoom-controls`, seluruh `.sp-spec-item` `sw === cw` (`158`), `overflow=0`, dan `errs: []`.
- Status: done.

### [2026-12-10] Progress #257: Perbaiki Tata Letak Form Penghasilan KPR di Semua Hook (`index.html`, `styles.css`)

- Context: Pada `.kpr-sim-income-form` (Beranda & Detail Unit), `<label>` tidak diberi `grid-column: 1 / -1`, sehingga pada grid 2 kolom label `Penghasilan Bulanan` terjepit di kolom kiri dan tombol `Analisa` terlempar ke baris kedua kolom sempit lalu terpotong (`Ana/lisa`).
- Changes: `styles.css` memberi `grid-column: 1 / -1` pada `.kpr-sim-income-label`, `white-space: nowrap; min-width: max-content` pada `.kpr-sim-income-btn`, serta menumpuk 1 kolom (`minmax(0, 1fr)` + tombol 100%) pada `<= 480px` dan pada hook `P5`/`P6`. Cache `styles.css?v=20261209_kpr_income_layout` di `index.html`.
- Verification: `node scratch/kpr-hooks-check.js` pada seluruh 7 hook (`default`, `?keluarga`, `?usaha`, `?profesional`, `?perantau`, `?upgrade`, `?hadiah`) menunjukkan `lblLines: 1`, `lblAboveInp: true`, `btnW: 326`, `btnH: 48`, `btnSingleLine: true`, dan `overflow: 0`.
- Status: done.

### [2026-12-10] Progress #255: Perbaikan Overlap Frame Room 1–7, Kontras Teks Room 4, Posisi `.facade-policy-box`, & Pil FAQ (`index.html`, `styles.css`)

- Context: Perbaiki frame saling menimpa/terpotong di Room 2 (`#cerminVisualTag` di lengkung arch), Room 5 (`#facilityVisualFrame` di lengkung bawah), pil FAQ (`Semua Pertanyaan` / `Pembayaran`), teks gelap di `#room4FloorplanGallerySec`, serta pindahkan `.facade-policy-box` tepat di atas `.customizer-actions` pada Room 4.
- Changes: `index.html` memindahkan `.facade-policy-box` ke atas `.customizer-actions` dan memperbarui cache `20261210_room_frames_contrast`; `styles.css` memusatkan `#room-2 #cerminVisualTag` di puncak arch, menambah padding bawah `#facilityVisualFrame .room-visual-overlay`, mengatur `flex-wrap: wrap` + `white-space: normal` pada `.faq-category-pills` / `.faq-cat-btn`, mengubah `#mapFilterDropdownBar` menjadi `height: auto; flex-wrap: wrap`, serta memberi warna terang (`#fbf9f4`, `#e5d3af`) pada `#room4FloorplanGallerySec`.
- Verification: Pemeriksaan seluruh hook (`default`, `p1`–`p6`) mengonfirmasi `r2TagSafe: true`, `facadeAboveActions: true`, `r5PadBottom: 50.7`, `faqClip: false`, `overflow: 0`, kontras Room 4 `#fbf9f4` / `#e5d3af`, 0 error; `room156-room4-denah-check.js` 13/14 (1 gagal hanya karena cek lama mengharapkan tombol zoom di Room 2 & 7 yang memang sudah dihapus).
- Status: done.

### [2026-12-10] Progress #256: Perbaikan Frame Hero Beranda, Legenda Siteplan, Filter Peta, & Tombol Modal Surat Cinta (`styles.css`, `index.html`)

- Context: Perbaiki 5 temuan visual pada hook `p5` dan `p6`: teks hero Beranda saling menimpa, catatan legenda siteplan rata kanan, dropdown filter peta terpotong, serta tombol `.btn-surat-modal-proceed` terpotong di modal Surat Cinta.
- Changes: `styles.css` mengubah `#panelBeranda .top-photo-viewport` menjadi flex-column auto-height agar `.top-photo-content` dan `.top-video-info-bar` tersusun rapi tanpa menimpa, menghapus `margin-left: auto` pada `.psd-legend-note`, memberi `flex: 1 1 160px` pada `.map-filter-group` agar dropdown peta wrap rapi tanpa memotong teks, dan memberi `flex-shrink: 0; height: auto; min-height: 44px; padding: 10px 16px` pada `.btn-surat-modal-proceed`; `index.html` memperbarui cache `20261210_p5p6_frames_fix`.
- Verification: `node scratch/persona-font-check.js` PASS 37/37; pemeriksaan `p5` (`/?upgrade`) dan `p6` (`/?hadiah`) pada 360 px mengonfirmasi `heroNoOverlap: true`, `legendLeftAligned: true`, `selWidths: [228,219]` / `[223,214]`, `.btn-surat-modal-proceed` `scrollHeight === clientHeight` (`59`), `overflow=0`, 0 error.
- Status: done.

### [2026-12-10] Progress #257: Naikkan Floor `clamp()` Font Persona & Label Metrik Beranda untuk `p5`/`p6` (`app.js`, `styles.css`, `index.html`)

- Context: Label `.b-metric-cell span` pada Beranda masih berukuran `9.92 px` di hook `p5`/`p6` karena `#panelBeranda .b-metric-cell span` memakai `clamp(8px, 2vw, 9.5px)` dan `scalePxFontValue()` sebelumnya hanya menerapkan `minBase` untuk nilai `px` tunggal.
- Changes: `app.js` memperluas `scalePxFontValue()` agar `minBase` juga mem-floor batas `px` di dalam `clamp(...)`; `styles.css` menaikkan `#panelBeranda .b-metric-cell span` menjadi `clamp(10px, 2.5vw, 11.5px)` dan mengatur `.beranda-metrics-grid` menjadi 2 kolom di layar sempit (`<=520px`) untuk `p5`/`p6`; `index.html` memperbarui cache `20261210_metric_label_font`.
- Verification: `node --check app.js` OK; `node scratch/persona-font-check.js` PASS 37/37; pemeriksaan Beranda pada 390 px mengonfirmasi `.b-metric-cell span` membesar ke `14.16 px` (`p5`) dan `15.5 px` (`p6`) dengan grid 2 kolom, `overflow=0`, 0 error.
- Status: done.

### [2026-12-10] Progress #258: Rapikan Frame p5/p6 (Stats Bar, Spec Box, Bottom Bar) & Surat Modal Full-Screen Tanpa Scroll (`styles.css`, `app.js`, `index.html`)

- Context: Pada hook `p5`/`p6`, sel `.siteplan-stats-grid` di Room 4 hanya 78,7 px sementara label `Prasarana` butuh 100 px (teks berdesakan), `.siteplan-top-specs-box` wrap tidak rata, label bottom bar melebihi tab 86 px, dan modal Surat Cinta overflow (scroll) 243-362 px.
- Changes: `styles.css` membuat `.siteplan-stats-grid` 2x2 pada `<=520px` untuk `p5`/`p6`, menumpuk label/nilai `.sp-spec-item` dengan ukuran `rem` (13/14,5 px), mengecilkan `.b-text` bottom bar (`0.84375rem` p5, `0.875rem` p6), dan menjadikan surat modal full-screen `100dvh` tanpa border/scroll pada `<=640px` (close 44 px, badge/date `rem`); `app.js` menambahkan `fitSuratPrologueModal()` (zoom isi surat agar selalu muat, dipanggil saat open/resize/fonts ready, dihapus saat close) dan Escape untuk menutup modal; `index.html` membungkus isi surat dengan `.surat-modal-letter`, menambah `role="dialog"`/`aria-label`, dan memperbarui cache `20261210_p5p6_frames_surat`.
- Verification: `node --check app.js/server.js/admin.js` OK; `persona-font-check.js` PASS 37/37; audit `p5`/`p6` pada 360/390/414 px semua tab dan Room 1-7 `overflow=0`, 0 error; modal `scrollable=false` di 360x640, 390x844, 414x896, 1280x800; klik Surat Cinta: open, Escape, tombol X, dan tombol proceed semua menutup, 0 error; stats bar label maks 99 px di sel 155 px; spec box item rata 42 px; bottom bar label maks 83 px di tab 86 px.
- Status: done.

### [2026-12-10] Progress #259: Surat Cinta Kembali Jadi Pop-Up Terpusat & Rapikan Label Bottom Bar/Pager p5/p6 (`styles.css`, `index.html`)

- Context: Modal Surat Cinta sempat dibuat full-screen sehingga terasa memenuhi layar dan menyisakan ruang kosong besar; label bottom bar `Katalog Unit` dan tombol `Tema Sebelumnya` juga masih melewati batas tombol pada 360 px di `p5`/`p6`.
- Changes: `styles.css` mengembalikan `.surat-modal-card` menjadi kartu popup terpusat (`height: auto`, `max-height: calc(100dvh - 24px)`, radius 24 px, backdrop padding 12 px) dengan zoom fit tetap aktif; mengecilkan `.b-text` menjadi `0.8125rem` (p5) dan `0.78125rem` (p6); memberi `font-size: 0.8125rem !important` pada `.btn-theme-page.btn-theme-prev` / `.btn-theme-page.btn-theme-next` via selector lebih spesifik agar menang dari stylesheet persona; `index.html` memperbarui cache `styles.css?v=20261210_surat_popup_labels2`.
- Verification: `node --check app.js/server.js/admin.js` OK; `scratch/surat-popup-functional.js` PASS untuk default/p5/p6 di 360x640, 375x667, 390x844, 414x896 (kartu <= viewport - 16 px, margin kiri-kanan sama, radius 24 px, `scrollable=false`, tombol proceed terlihat, close 44x44, tutup via X/backdrop/Escape/proceed, `body.overflow` pulih, 0 error); `scratch/theme-pager-widths.js` PASS 360-520 px (teks 13 px di dalam tombol, `overflow=0`); audit `p5`/`p6` 360/390 semua tab + Room 1-7 `docOverflow=0`, tanpa `y-clip`, satu-satunya temuan tersisa adalah badge bookmark 4 px yang memang menonjol di sudut tombol; `persona-font-check.js` PASS 37/37.
- Status: done.

### [2026-12-10] Progress #260: Audit Frame p1-p4 & Stats Bar 2x2 untuk Semua Persona (`styles.css`, `index.html`)

- Context: Audit p1-p4 (`?keluarga`, `?usaha`, `?profesional`, `?perantau`) di semua tab dan Room 1-7 menemukan label `Prasarana` keluar sel `.siteplan-stat-cell` pada `p2` (360/390) dan `p3` (360) karena grid 4 kolom hanya selebar 71 px, sementara label butuh 76-81 px. Temuan lain hanya badge bookmark 4 px yang memang desainnya.
- Changes: `styles.css` memperluas aturan stats bar 2x2 (grid, padding sel, border pemisah baris/kolom) dari `p5`/`p6` menjadi `html[data-persona-hook]` di `<=520px`, sehingga p1-p4 ikut mendapat sel selebar 142 px; `index.html` memperbarui cache `styles.css?v=20261210_surat_popup_p1p4_stats`.
- Verification: `node scratch/p1p4-frames-check.js` PASS semuanya (nav 360-414 muat, stats 2x2 sel 142-143 px dengan label maks 81 px, popup surat 4 ukuran layar tanpa scroll dan tombol terlihat, pager tema muat, `overflow=0`, 0 error); audit `p1`-`p4` 360/390 semua tab + UnitDetail + Room 1-7 `docOverflow=0`, 96 OK, tanpa `y-clip`/teks keluar parent selain badge bookmark; regression `p5`/`p6` `docOverflow=0`; `persona-font-check.js` PASS 37/37; CSS brace check 0 masalah.
- Status: done.

### [2026-12-10] Progress #261: Audit Default Tanpa Persona & Batasi Override Stats/Pager ke Persona Saja (`styles.css`, `index.html`)

- Context: Audit default di 360/390 (semua tab, UnitDetail, Room 1-7) tidak menemukan frame berdesakan: stats 4 kolom muat (label maks 54 px di sel 71 px), nav dan pager tema muat, popup surat tanpa scroll. Namun selector `html[data-persona-hook]` ikut mengenai default karena `applyPersonaTypography()` menulis `data-persona-hook="default"`, sehingga default sempat berubah ke stats 2x2 dan pager 13 px.
- Changes: `styles.css` membatasi aturan stats 2x2 dan pager tema ke `html[data-persona-hook]:not([data-persona-hook="default"])` agar desain default 4 kolom dan ukuran pager aslinya tetap; `index.html` memperbarui cache `styles.css?v=20261210_surat_popup_default_scope`.
- Verification: `node scratch/default-frames-check.js` PASS (stats 4 kolom sel 71 px label maks 54 px, nav 360-414 muat, popup surat 4 ukuran layar tanpa scroll, pager 10,5 px muat, `overflow=0`, 0 error); audit default 360/390 24 OK, `docOverflow=0`, tanpa `y-clip` dan hanya badge bookmark yang menonjol 4 px; `scratch/p1p4-frames-check.js` PASS ulang semua; `persona-font-check.js` PASS 37/37; CSS brace check 0 masalah.
- Status: done.

### [2026-12-10] Progress #262: Audit Lengkap 375/414 untuk Default dan p1-p6 (`scratch`)

- Context: Verifikasi akhir apakah frame masih terlalu dekat atau tidak rapi di lebar 375 dan 414 untuk default serta semua hook p1-p6, mencakup semua tab, UnitDetail, dan Room 1-7.
- Changes: tidak ada perubahan kode aplikasi; menambah skrip audit `scratch/allhooks-375-414-audit.js`, `scratch/nav-375-414-check.js`, dan `scratch/allhooks-375-414-shots.js`.
- Verification: 14 kombinasi (7 kondisi x 2 lebar) melaporkan `issues=0` (tanpa `docOverflow`, teks keluar parent, atau `y-clip`), stats OK (default 4 kolom, persona 2x2), popup surat OK di 375x667 dan 414x896 (tanpa scroll, tombol terlihat, close 44x44), pager tema OK, 0 console error; nav PASS semua (tab 85-86 px, tinggi 52 px, label maks 80 px, `overflow=0`); screenshot stats default 414, stats p6 375, surat p6 375, dan bottom bar p5 375 diperiksa dan rapi.
- Status: done.

### [2026-12-10] Progress #263: Audit Desktop 768/1024/1280 dan Perbaikan Label Bar serta Pill Fasilitas (`styles.css`, `index.html`)

- Context: Audit lebar desktop 768, 1024, dan 1280 untuk default serta p1-p6 (semua tab, UnitDetail, Room 1-7) menemukan dua masalah: label bottom bar p5/p6 terpotong karena skala font persona (diperbaiki dengan selector ID `#landingBottomBar`), dan label pill "PEMERINTAHAN" di Beranda p6 1280 keluar 10 px dari baris karena nama fasilitas panjang mendorong pill `nowrap`.
- Changes: `styles.css` menambah `flex-wrap: wrap` pada `.nearby-facility-top` agar pill turun baris saat ruang sempit; aturan label bar p5/p6 memakai `#landingBottomBar .bottom-nav-tab .b-text { font-size: 0.75rem !important; }`; `index.html` cache menjadi `styles.css?v=20261210_nearby_wrap`.
- Verification: `node scratch/allhooks-desktop-audit.js` PASS 21/21 (7 kondisi x 3 lebar, `issues=0`, stats 4 kolom, nav/modal/pager OK, 0 error); `node scratch/p6-nearby-check.js` PASS di 360/390/768/1024/1280 (pill wrap, `docOverflow=0`); `node scratch/nav-375-414-check.js` PASS 28/28; `node --check` app/server/admin LULUS, CSS brace balance 0.
- Status: done.

### [2026-12-10] Progress #264: Kartu Paket Ekonomis Compact dan Glow Bottom Bar Lebih Halus (`index.html`, `styles.css`)

- Context: Kartu `package-ekonomis` tampil sama besar dan menonjol seperti tiga paket utama, padahal posisinya alternatif fleksibel. Glow ikon aktif bottom bar juga terlalu pekat. User meminta kartu Ekonomis lebih kecil/tidak terhighlight atau berupa tombol kecil, dan cahaya bar lebih smooth.
- Changes: `index.html` mengganti isi kartu Ekonomis menjadi panel ringkas `is-cta-compact` (tanpa gambar dan spec grid, badge + judul + harga + deskripsi singkat + tombol outline `btn-economis-cta`, `onclick` tetap `selectPackageTier('ekonomis')`), cache `styles.css?v=20261210_compact_eco_glow`; `styles.css` menambah gaya panel krem putus-putus tanpa shadow, badge `nowrap` dengan wrap baris, tombol outline tinggi 44 px, dan meredam glow ikon aktif dari `0 0 18px 0.7 / 0 4px 14px 0.45` menjadi `0 0 12px 0.32 / 0 3px 10px 0.22` di kedua aturan (base dan media mobile).
- Verification: `node scratch/unit-mobile-audit.js` PASS 14/14 (360/390, default + p1-p6, `issues=0`, tombol 157-194 x 44 px di dalam kartu, tanpa clip); `node scratch/allhooks-desktop-audit.js` PASS 21/21; `node scratch/allhooks-375-414-audit.js` PASS 14/14 setelah skrip diperbaiki memaksa bar tampil; `nav-375-414-check.js` PASS 28/28; klik CTA p6 390 membuka Site Plan dengan toast benar dan 0 error; screenshot p1-p5 (390 dan 1024) identik: bg `rgb(251,249,245)`, border atas `solid 4px rgb(183,195,186)`, shadow `none`, glow bar seragam; `node --check` LULUS, CSS brace balance 0.
- Status: done.

### [2026-12-10] Progress #265: File Deployment VPS (`ecosystem.config.js`, `deploy/`, `.env.example`, `.gitignore`)

- Context: Persiapan deploy ke VPS Ubuntu dengan Node 24 (wajib untuk `node:sqlite`), Nginx reverse proxy, HTTPS, dan backup SQLite. User meminta file deployment dibuat sekarang.
- Changes: `ecosystem.config.js` untuk PM2 (fork, 1 instance, `--env-file-if-exists=.env`, restart 300M, log di `logs/`); `deploy/nginx-the-park.conf` (HTTP proxy ke `127.0.0.1:3000`, gzip, header keamanan dasar); `deploy/the-park-townhouse.service` (systemd alternatif, `EnvironmentFile=.env`, proteksi filesystem dengan `ReadWritePaths=data`); `deploy/backup-db.sh` (backup `sqlite3 .backup`, retensi 14 hari); `deploy/README.md` (langkah pasang Node, PM2, Nginx, Certbot, ufw, cron, update, pindah DB); `.env.example`; `.gitignore` menambah `.env` dan `logs/`.
- Verification: `node --check ecosystem.config.js` LULUS dan config termuat (name, script, node_args, 300M); `bash -n deploy/backup-db.sh` LULUS; flag `--env-file-if-exists` terbukti didukung Node lokal v22.14. `nginx -t` dan `systemd-analyze verify` tidak bisa dijalankan di Windows, harus diuji di VPS.
- Status: done.

### [2026-12-10] Progress #266: Domain Produksi di Konfigurasi Deployment (`deploy/`)

- Context: User menetapkan domain produksi `theparktownhouse.giivepro.com`; konfigurasi masih memakai placeholder.
- Changes: `deploy/nginx-the-park.conf` `server_name` menjadi `theparktownhouse.giivepro.com`; `deploy/README.md` perintah Certbot memakai domain asli dan menambah catatan Cloudflare (A record ke IP VPS, Proxy DNS only sampai sertifikat selesai).
- Verification: DNS publik belum ada (`NXDOMAIN` dari 8.8.8.8), zona induk `giivepro.com` memakai Cloudflare. Record A subdomain harus dibuat setelah IP VPS diketahui; Certbot belum bisa dijalankan sebelum itu.
- Status: done.

### [2026-12-10] Progress #267: Deploy Produksi VPS Sukoharjo (`theparktownhousesukoharjo.giivepro.com`)

- Context: User memberi akses VPS `tartarus@77.216.192.122`, domain `theparktownhousesukoharjo.giivepro.com`, dan sudo sementara. Port 3000 dipakai aplikasi lain sehingga app memakai 3100. Sebelumnya domain menampilkan 9router karena belum ada vhost.
- Changes: commit `bc33b6b` memperbarui domain dan port di `deploy/` serta `.env.example`. Di VPS: repo di `/home/tartarus/apps/the-park-townhouse`, `.env` dengan `PORT=3100` dan `COOKIE_SECURE=true`, PM2 online dan autostart systemd, vhost `/etc/nginx/sites-enabled/the-park.conf` (hasil Certbot menambah blok 443), sertifikat Let's Encrypt berlaku sampai 2027-03-10, `sqlite3` terpasang, cron backup 02:00 ke `/home/tartarus/backups`.
- Verification: `nginx -t` sukses (warning hermes duplikat sudah ada sebelumnya), HTTP domain 301 ke HTTPS, beranda HTTPS 200 dengan title `The Park Townhouse`, `/admin` 200, `/api/health` ok, login/me/lots via HTTPS 200, backup uji 44K, PM2 service enabled.
- Status: done. Password admin ada di `.env` server dan wajib diganti saat login pertama.

### [2026-12-10] Progress #268: Laporan Harian Divisi TI Format L.4 dan Lampiran Screenshot

- Context: User meminta laporan harian 10-12-2026 mengikuti format `Laporan_Harian_Divisi_TI_09-12-2026_Format_L4.pdf` beserta tangkapan layar halaman sebagai lampiran.
- Changes: `scratch/l4-report-capture.js` menangkap enam layar produksi (beranda desktop dan mobile, ruang peta, ruang rumah, admin login, dialog wajib ganti password); `scratch/l4-report-build.js` merender `reports/laporan-2026-12-10/laporan.html` menjadi PDF A4 dengan header, footer, dan nomor halaman.
- Verification: PDF 8 halaman di `C:/Users/ASUS/Downloads/Laporan_Harian_Divisi_TI_10-12-2026_Format_L4.pdf`; halaman 1-2 berisi 8 bagian format L.4, halaman 3-8 berisi 6 lampiran; screenshot diperiksa visual; console produksi hanya 401 wajar dari cek sesi sebelum login.
- Status: done.

### [2026-12-11] Progress #269: Gambar Pintu Ruang Tamu, Frame 04/07 dan 05/07 Stabil, Mist Putih Beranda

- Context: User meminta gambar dalam rumah saat pintu terbuka, ukuran frame visual 04/07 dan 05/07 tetap saat chip fasilitas atau tab pembayaran diklik, dan cahaya atau awan putih smooth di bawah banner Beranda.
- Changes: `index.html` memakai `assets/drive/dalam-6.png?v=20261211_door_room` untuk `doorInteriorPreview` di overlay buka dan tutup, menambah `div.top-photo-cloud-mist` di banner, menaikkan cache CSS ke `styles.css?v=20261211_door_room_mist`, dan membersihkan em dash lama di title, meta, tiga teks kuis, serta satu deskripsi referral; `styles.css` mengunci `#room-5 #facilityVisualFrame` dan `#room-6 .room-visual-frame.stagger-item` pada `flex: 0 0 auto` dengan tinggi `clamp(250px, 38dvh, 420px)`, menambah mist gradien putih ber-blur statis, membuat info bar transparan dan caption hijau tua dengan shadow putih, serta membersihkan em dash dan banner komentar dekoratif pada blok baru.
- Verification: `node scratch/door-mist-frame-check.js` PASS 6/6 viewport (360, 375, 390, 414, 1024, 1440), mist 96 sampai 129 px z-index 3, caption `rgb(17,51,42)` dengan kontras 13.72:1 di atas putih, overflow 0, frame 04/07 sama sebelum dan sesudah klik, frame 05/07 sama sebelum dan sesudah tab, error 0; `unit-mobile-audit.js` 14/14, `allhooks-375-414-audit.js` 14/14, `allhooks-desktop-audit.js` 21/21, `nav-375-414-check.js` 28/28; `node --check app.js`, `server.js`, `admin.js` LULUS; CSS brace 4337/4337; grep em dash di `index.html` dan `styles.css` kosong.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #270: Pintu Masuk ke Ruang 01 dan Penomoran Label Ruang 01-07

- Context: User meminta setelah pintu terbuka langsung masuk Ruang 01 PINTU DEPAN, lalu baru lanjut ke Ruang 02 RUANG CERMIN, dan label langkah setiap ruang diberi nomor 01-07.
- Changes: `app.js` `finishOpening()` kini memanggil `goToRoomImmediate(1)`, `revealRoomStagger(1)`, `startHeroSparks()`, dan `updateRoomBottomBarUI(1)`; CTA `room-1` "Mulai perjalanan pulang" melanjutkan ke `room-2`; label di `index.html` menjadi `01 / 07 · PINTU DEPAN` sampai `07 / 07 · RUANG KUNCI`; cache `app.js` naik ke `v=20261211_entry_room1_steps`.
- Verification: `scratch/entry-room1-check.js` PASS 5/5 (360x640, 375x667, 390x844, 414x896, 1024x768): room-1 aktif, pane 1 tampil, pane 2 tersembunyi, tujuh label persis 01-07, klik pane 1 pindah ke room-2, overflow 0, error 0; `node --check app.js` LULUS.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #271: Caption Kartu Foto Cluster SitePlan Tidak Menimpa Baris Dots

- Context: Tangkapan layar kartu foto cluster di SitePlan menunjukkan judul dan label caption menimpa baris dots di bawah gambar.
- Changes: `styles.css` `.cluster-photo-caption` memakai `inset: auto 0 52px 0` agar caption duduk tepat di atas baris dots 52 px, dengan satu komentar singkat untuk angka tersebut; `index.html` menaikkan cache CSS ke `styles.css?v=20261211_cluster_caption`.
- Verification: `scratch/cluster-photo-inspect.js` PASS 6/6 (360, 375, 390, 414, 1024, 1440): `titleOverDots=0`, `subOverDots=0`, dots 4, overflow 0, error 0; screenshot `scratch/check-shots/cluster-photo-after-390.png`; `nav-375-414-check.js` 28/28 PASS; `unit-mobile-audit.js` 14/14 PASS; `allhooks-desktop-audit.js` 21/21 PASS; `node --check app.js`, `server.js`, `admin.js` LULUS; CSS brace 4337/4337.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #272: Peta CARTO, Label Kavling, Harga DB Ruang 06, Background Pintu, dan Guidance

- Context: Peta menampilkan error akses tile, site plan belum punya label unit terpilih, background setelah pintu terbuka tidak sama dengan ruang depan, harga Ruang 06 memakai teaser bukan lot terpilih, dan guidance memakai blur serta kartu tidak mengikuti target.
- Changes: `app.js` mengganti tile ke CARTO Voyager dengan atribusi OSM dan CARTO; menambah `selectedLotCluster` dan menetapkan cluster pada semua jalur pemilihan lot; `updatePaymentCalc()` memakai harga DB lot terpilih untuk cash, KPR, nama unit, dan ringkasan Ruang 07; guidance menghapus blur, memposisikan kartu di dekat highlight, menyimpan dan memulihkan posisi scroll panel aktif; `index.html` scene 1 memakai `dalam-6.png`, menambah label `siteplanSelectedLabel`, dan cache naik ke `v=20261211_final_fixes`; `styles.css` menambah gaya label dan scrim opacity.
- Verification: `scratch/verify-guidance-map-price.js`: 6/6 tile CARTO loaded, 0 respons gagal, label `Kavling A.02 · Tersedia · 88 m²`, harga Ruang 06 `Rp 990 Juta` sama dengan DB, scrim `backdrop-filter: none` dan opacity `0.62`, kartu tidak menimpa target, scene pintu dan preview sama-sama `dalam-6.png`, overflow 0, error 0; `scratch/verify-guide-steps.js`: tiga langkah kartu tidak menimpa tombol target; `scratch/debug-guide-restore2.js`: scroll 420 kembali 420 setelah guide ditutup; `nav-375-414-check.js` 28/28 PASS; `node --check app.js`, `server.js`, `admin.js` LULUS.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #273: Navigasi Desktop di Navbar Atas

- Context: Bottom bar mobile masih muncul sebagai dock melayang di desktop, dan navbar atas hanya terlihat di Beranda. Permintaan: pindahkan navigasi empat halaman ke navbar atas untuk desktop tanpa mengubah mobile atau tombol Pintu Awal.
- Changes: `index.html` menambah `.landing-desktop-nav` berisi tautan Beranda, Katalog Unit, Fasilitas, Surat Cinta; cache naik ke `v=20261211_desktop_nav`. `app.js` menambah helper `canShowLandingNavbar`, `getActiveLandingTabNorm`, `syncLandingNavbarVisibility`, dan `syncLandingDesktopNavState`; switch tab dan scroll handler memakai helper tersebut; `closeUnitDetail()` memulihkan navbar; resize ikut menyinkronkan. `styles.css` menyembunyikan bottom bar desktop kecuali Site Plan, menata nav desktop forest green/gold dengan target 44 px dan active underline, menyembunyikan header duplikat Katalog Unit dan Fasilitas di desktop, serta grid paket 3 kolom dan fasilitas 4 kolom pada layar 1100 px ke atas.
- Verification: `scratch/desktop-nav-check.js`: desktop Beranda/Unit/Fasilitas/SuratCinta navbar flex, bottom bar none, active link benar; Site Plan navbar none dan CTA bottom tampil; unit detail navbar none lalu pulih setelah close; overflow 0 dan error 0. `scratch/desktop-nav-mobile-check.js`: 16/16 PASS di 360/375/390/414, desktop nav none, bottom bar flex, navbar hanya Beranda, overflow 0. `scratch/desktop-nav-shots.js`: tanpa tabrakan brand-nav-actions di 768/800/1024/1280/1440, overflow 0. Screenshot `scratch/check-shots/desktop-after-*.png`. `node --check app.js`, `server.js`, `admin.js` LULUS; CSS brace 4354/4354.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #274: Tile Peta Tanpa Watermark dan Harga Sesuai Skema Pembayaran

- Context: Peta menampilkan watermark diagonal `API KEY REQUIRED` dari tile CARTO. Header `calc-fixed-price-box` selalu memakai harga cash walau pengguna memilih Pay Later atau KPR.
- Changes: `app.js` mengganti `BASE_TILE_URL` ke `tile.openstreetmap.org` tanpa `detectRetina`, menambah fallback sekali ke `services.arcgisonline.com` saat `tileerror`; `addBaseTileLayer` tetap dipakai semua peta. `updatePaymentCalc()` sekarang memilih harga dari skema aktif: Cash Keras dan Pay Later memakai `ck`, KPR memakai `kpr`; label header berubah menjadi `Estimasi Harga Cash Keras`, `Estimasi Harga Pay Later`, atau `Estimasi Harga KPR Bank`; harga Room 07 ikut skema. `index.html` menambah `id="calcPriceLabel"` dan cache naik ke `v=20261211_map_price_fix`.
- Verification: `scratch/map-tile-check.js` PASS, Beranda 18/18, peta taman 1/1, detail 18/18, zoom 18 12/12, semua dari `tile.openstreetmap.org`, 0 status non-200, 0 error console. `scratch/verify-map-price-scheme.js` PASS: tanpa request CARTO, Cash `Rp 990 Juta`, Pay Later `Rp 990 Juta`, KPR `Rp 1,04 Miliar`, harga Room 07 mengikuti. `scratch/verify-map-fallback.js`: OSM diblokir, 18/18 tile Esri tampil. `scratch/verify-price-mobile.js`: 360/375/390/414 lolos, box overflow 0, label dan harga tidak bertumpuk, document overflow 0, error 0. `node --check app.js`, `server.js`, `admin.js` LULUS.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #275: Tile Peta Utama Dipindah ke Esri

- Context: Screenshot baru menunjukkan OSM membalas halaman blokir 403 di banyak tile. Fallback lama tidak berguna karena halaman blokir OSM tetap dimuat sebagai gambar.
- Changes: `app.js` menjadikan `services.arcgisonline.com` World Street Map sebagai provider utama; OSM hanya fallback bila host Esri error. Atribusi berubah ke `Tiles © Esri`. `index.html` menaikkan cache ke `v=20261211_esri_map`.
- Verification: `scratch/map-tile-check.js` PASS, Beranda 18/18, peta taman 1/1, detail 18/18, zoom 18 12/12, semua dari `services.arcgisonline.com`, 0 status non-200, 0 request gagal, 0 error console. Screenshot mobile 390 `scratch/check-shots/map-esri-390.png` bersih tanpa watermark atau panel 403, 6/6 tile termuat. `scratch/verify-map-fallback.js` PASS: Esri diblokir, 18/18 tile OSM tampil. `scratch/verify-map-price-scheme.js` PASS, harga per skema tetap benar. `node --check app.js` LULUS.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #276: Grid Clubhouse Desktop Tiga Kolom

- Context: Screenshot desktop Fasilitas menunjukkan tiga kartu area clubhouse memakai grid dua kolom, sehingga kartu Resort Pool menggantung sendirian di baris kedua.
- Changes: `styles.css` menambah aturan desktop `@media (min-width: 768px)` yang membuat `.clubhouse-areas-grid` tiga kolom penuh. Mobile 390 tetap satu kolom, tablet 768 sampai desktop semua kartu satu baris. `index.html` menaikkan cache ke `v=20261211_clubhouse_grid`.
- Verification: `scratch/clubhouse-grid-check.js` di 390, 768, 918, 1440: 390 satu kolom, 768/918/1440 tiga kolom dan ketiga kartu `sameRow: true`, overflow 0, error 0. Screenshot `scratch/check-shots/clubhouse-grid-918.png`. CSS brace 4356/4356.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #277: Harga Pay Later Ruang Hitung Memakai CT12 dan CT24

- Context: Ruang Hitung menampilkan harga Pay Later memakai `ck`, padahal database punya kolom `ct12` dan `ct24` untuk tenor 12 dan 24 bulan.
- Changes: `app.js` membaca `ct12` dan `ct24` dari `getUnitActivePricing()`; total Pay Later, DP 40%, sisa pokok, dan cicilan bulanan memakai total CT sesuai tenor; header dan ringkasan Ruang 07 ikut harga CT; `formatRupiahMillion()` menerima presisi maksimal agar nilai seperti 1.139 juta tampil `Rp 1,139 Miliar`; `index.html` cache naik ke `v=20261211_paylater_ct`.
- Verification: `scratch/verify-paylater-ct.js` PASS untuk DB A.02: CT12 1.040.000.000 tampil `Rp 1,04 Miliar`, CT24 1.139.000.000 tampil `Rp 1,139 Miliar`, DP 416/456 jt, sisa 624/683 jt, cicilan 52,0/28,5 jt, header dan Ruang 07 sama; Cash tetap `Rp 990 Juta`, KPR tetap `Rp 1,04 Miliar`; 360/375/390/414 overflow 0, error 0. Screenshot `scratch/check-shots/paylater-ct12-390.png` dan `paylater-ct24-390.png`.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #278: Harga Pay Later Kalkulator Detail Unit Memakai CT12 dan CT24

- Context: Kalkulator Simulasi Pembayaran di halaman detail unit masih menghitung Pay Later 12 dan 24 dari harga cash dikali 1,05 atau 1,15, bukan dari kolom DB.
- Changes: `app.js` `recalculateDetailCalc()` membaca `ct12` dan `ct24` dari `getUnitActivePricing()`; harga jual, total pembayaran, DP 40%, DP netto, sisa, dan cicilan bulanan Pay Later memakai nilai CT; cash keras dan KPR tetap memakai `ck`; `index.html` cache naik ke `v=20261211_paylater_detail_ct`.
- Verification: `scratch/verify-detail-paylater-ct.js` PASS untuk DB A.02: CT12 `Rp 1.040.000.000`, cicilan `Rp 52.000.000`, DP `Rp 416.000.000`, sisa `Rp 624.000.000`; CT24 `Rp 1.139.000.000`, cicilan `Rp 28.475.000`, DP `Rp 455.600.000`, sisa `Rp 683.400.000`; cash tetap `Rp 990.000.000`; 360/375/390/414 overflow 0, error 0. Screenshot `scratch/check-shots/detail-paylater-ct12-390.png` dan `detail-paylater-ct24-390.png`. `scratch/verify-paylater-ct.js` tetap PASS.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #279: Pay Later Surat Cinta dari CT12/CT24 DB dan Bottom Bar Tanpa Frame

- Context: Kode kalkulator pembayaran Surat Cinta masih menurunkan harga Pay Later dari stage multiplier, dan bottom bar mobile tampil seperti kapsul berbingkai di area padding `.landing-content-scroll`.
- Changes: `app.js` `recalculateSuratPayment()` memakai `getUnitActivePricing().ct12` dan `.ct24` untuk skema serta kartu perbandingan, dan menormalkan nilai unit lama seperti `A.2` lewat label klaster; `styles.css` menghapus border kapsul bottom bar di `<=767.98px` dan meredam shadow; `index.html` cache naik ke `v=20261211_surat_ct_frameless`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; `scratch/verify-surat-paylater-ct.js` PASS 13/13 untuk B.02 (CT12 `Rp 733.000.000`, cicilan `Rp 36.650.000`; CT24 `Rp 803.000.000`, cicilan `Rp 20.075.000`; cash tetap `Rp 698.000.000`; alias `A.2` menjadi Osaka A.02); `scratch/verify-surat-ct-frameless.js` PASS di 360/375/390/414 (`borderColor` transparan, bar bukan anak `.landing-content-scroll`, overflow 0, error 0).
- Status: done. Belum commit atau push. Catatan: markup kalkulator Surat Cinta lama sudah tidak ada di `index.html` saat ini, jadi verifikasi memakai harness DOM untuk fungsi yang sama.






### [2026-12-11] Progress #280: Site Plan Bottom Action Flex Fill Frame Bar

- Context: CTA `bottom-bar-siteplan-action` hanya menempati sebagian bar dengan jarak vertikal tidak simetris, jadi tidak mengisi frame bottom bar secara otomatis.
- Changes: `styles.css` membuat `.bottom-bar-siteplan-action` pada Site Plan `display:flex; flex:1 1 auto; align-items:stretch; width:100%; padding:6px 0; box-sizing:border-box`, dan `.siteplan-bottom-cta` menjadi `flex:1 1 auto; width:100%; min-height:44px; height:auto` sehingga tombol mengisi frame dengan margin 6px; `index.html` cache naik ke `v=20261211_siteplan_action_full`.
- Verification: `scratch/verify-siteplan-action-full.js` PASS di 360/375/390/414/1440; action mengisi tinggi bar 64px dengan margin samping sama, tombol 52px (margin 6px atas dan bawah), overflow 0, error 0. Screenshot `scratch/check-shots/siteplan-bottom-after-390.png` dan `siteplan-bottom-after-crop-390.png`.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #281: Site Plan Action dan Unit Detail Bar Memenuhi Frame Scroll

- Context: `bottom-bar-siteplan-action` masih dibatasi lebar bottom bar kapsul, dan `unit-detail-sticky-bar` dibatasi 480px di tengah, sehingga keduanya tidak memenuhi frame `landing-content-scroll` terutama di desktop.
- Changes: `styles.css` menambah override di akhir file: saat Site Plan aktif, `.landing-bottom-bar` menjadi `left:0; width:100%; max-width:100%; padding:0` dengan transform buka/tutup tanpa `translateX`, dan action memakai `padding:6px 16px`; `.unit-detail-sticky-bar` menjadi `left:0; right:0; width:100%; max-width:100%; transform:none`. `index.html` cache naik ke `v=20261211_bars_fill_frame`.
- Verification: `scratch/verify-bars-fill-frame.js` PASS di 360/390/414/1440; action dan sticky bar sama lebar dengan frame (0 ke lebar viewport), CTA 16px dari tepi dan tinggi 52px, sticky bar 69px, overflow 0, error 0. Screenshot `scratch/check-shots/bars-frame-siteplan-390.png`, `bars-frame-unitdetail-390.png`, versi 1440 juga diambil. `scratch/verify-siteplan-action-full.js` dan `scratch/verify-surat-ct-frameless.js` PASS; `node --check` LULUS.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #282: Kartu Kavling Terpilih Auto Layout Penuh Frame

- Context: Kartu `#pageLotInspector` di Site Plan desktop menyusut sekitar 316px dan berada di tengah karena `margin: 16px auto` menonaktifkan stretch flex, sehingga tidak mengikuti lebar frame scroll. Grid skema pembayaran juga terkunci 2 kolom.
- Changes: `styles.css` menambah aturan `#pageMasterPlan/#secMasterPlan .kavling-detail-card` menjadi `width:100%; max-width:100%; margin-left:0; margin-right:0`, dan `.pbc-grid` memakai `repeat(auto-fit, minmax(120px, 1fr))`. `index.html` cache naik ke `v=20261211_inspector_autolayout`.
- Verification: `scratch/verify-inspector-autolayout.js` PASS di 360/390/768/1024/1440; kartu sama lebar dengan parent (332 di 390, 1152 di 1440), pricelist mengisi kartu, grid tetap 2 kolom di mobile dan 4 kolom di desktop, overflow 0, error 0. Screenshot `scratch/check-shots/lot-inspector-after-390.png` dan `lot-inspector-after-1440.png`. `verify-bars-fill-frame.js`, `verify-siteplan-action-full.js`, `verify-surat-ct-frameless.js` PASS; `node --check` LULUS.
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #283: Laporan Harian Divisi IT 11-12-2026 Format L.4

- Context: User meminta laporan harian atas pekerjaan 11 Desember 2026 (#269 sampai #282) mengikuti template `Laporan_IT_10-12-2026.pdf`, lengkap dengan snapshot halaman sebagai lampiran.
- Changes: `reports/laporan-2026-12-11/laporan.html` berisi delapan bagian Format L.4 (ringkasan eksekutif, KPI-IT-01 sampai 06, evaluasi, ketergantungan lintas divisi, RCA dan 5W2H, rencana SMART, register risiko, pengesahan) serta 11 lampiran tangkapan layar di `reports/laporan-2026-12-11/shots/`; `scratch/l4-report-build-2026-12-11.js` merender PDF A4 dengan header, footer, dan nomor halaman; `scratch/pdf-pages.ps1` merender PDF menjadi PNG per halaman.
- Verification: PDF `C:/Users/ASUS/Downloads/Laporan_IT_11-12-2026.pdf` 14 halaman A4, 3.151.358 byte, header dan footer tampil; snapshot `reports/laporan-2026-12-11/pages/page-01.png` sampai `page-14.png` diperiksa visual untuk halaman 1, 2, 3, 4, 5, 6, 7, dan 14 tanpa tumpang tindih; salinan snapshot ada di `C:/Users/ASUS/Downloads/Laporan_IT_11-12-2026_pages`; grep em dash pada `laporan.html` kosong.
- Status: done untuk laporan. Fitur di dalam laporan tetap KUNING dan belum tuntas sampai UAT bertanda tangan. PDF dan snapshot di Downloads. Belum commit atau push.

### [2026-12-11] Progress #284: Auto Layout Desktop Room 1-7

- Context: Semua room masih memakai kolom ponsel 620px di tengah layar desktop, sehingga foto dan kartu sempit, banyak ruang kosong, dan konten room 2 serta room 4 melewati bottom bar.
- Changes: `styles.css` menambah media `min-width:1024px` yang melebarkan `.app-main` ke 1240px dan mengubah `.room-section` menjadi CSS grid dua kolom content-sized (visual kiri, kartu kanan, progress row satu baris penuh). Room 4 memakai tab selebar frame, visual 16:9 di kiri, kartu spesifikasi di kanan, lalu site plan dan customizer selebar frame. Tinggi visual room 1, 2, dan 5 dibatasi mengikuti `100dvh` agar tidak menabrak bottom bar di layar desktop pendek. `index.html` cache naik ke `v=20261211_rooms_desktop_autolayout`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `scratch/verify-rooms-desktop-autolayout.js` PASS: room 1 stage bawah 738px vs bar atas 832px di 1440x900; room 4 customizer selebar 1152px, action bawah 793px vs bar 832px, overflowX 0; 360/375/390/414 horizontal overflow 0 dan console error 0 untuk room 1-7; screenshot room `desktop-room-*-final1440/final1280/final1024.png`, customizer `desktop-room-4-customizer-1440.png`, mobile `mobile-room-4-after-390.png`. Room 4 tetap dapat di-scroll di desktop (scrollHeight 1252 vs 848 di 1440).
- Status: done. Belum commit atau push.

### [2026-12-11] Progress #285: Bottom Bar Opak dan Breakpoint Desktop 900px

- Context: User melaporkan konten room 2 (opsi 02 dan 03) terlihat menembus bottom bar transparan, dan lebar desktop efektif bisa di bawah 1024px sehingga grid desktop tidak aktif.
- Changes: `styles.css` memindahkan breakpoint grid room ke `min-width:900px`, memberi `.room-bottom-bar` latar gradien hutan opak `#0c2119` ke `#0a1913` plus backdrop blur, dan membatasi tinggi kartu peta room 3 memakai `clamp(360px, calc(100dvh - 260px), 520px)` agar room 3 muat tanpa scroll di layar pendek. `index.html` cache naik ke `v=20261211_rooms_desktop_final`.
- Verification: `node --check app.js/server.js/admin.js` LULUS (tidak ada perubahan JS). `scratch/room-desktop-shots.js` di 900x700 dan 960x650: room 1-3, 5-7 fit penuh (scrollHeight = clientHeight), room 4 tetap scroll karena site plan dan customizer panjang, docOverflow 0, errors 0. `scratch/tmp-room2-leak.js` di 1920x650/600, 1440x700, 1366x600, 1024x600: kartu room 2 tidak menembus bar dan bar melaporkan gradient opak. `scratch/verify-rooms-desktop-autolayout.js` PASS: room 1 clear 738 vs 832, room 4 customizer action clear 793 vs 832, overflowX 0; 360/375/390/414 overflow 0, error 0. Screenshot `desktop-room-*-desktop900/desktop960/final960.png`, `leak-*`, `mobile-room-4-after-390.png`.
- Status: done. Belum commit atau push.

### [2026-12-13] Progress #286: Tema Soft Selling, Kunci Customizer, dan Panduan Fokus

- Context: User meminta tema soft selling di semua halaman dengan frame CTA WhatsApp Mr. Andara, margin desktop seragam, panduan yang memfokuskan frame dengan opacity lalu kembali ke posisi awal, ukuran furnitur dan canvas terkunci, fasad tidak dapat dikustom, tambah ruang tanpa error, serta audit tombol.
- Changes: `app.js` menambah `SOFT_SELL_FRAMES` dan `mountSoftSellFrames` untuk 9 frame di Beranda, Unit, SitePlan, Fasilitas (3 subpage), SuratCinta, Mitra, dan detail unit; semua CTA memakai `https://wa.me/628174983251` dengan pesan per halaman. Furnitur kehilangan handle resize dan input ukuran, diganti nilai terkunci plus rotasi; canvas dan kontrol LB terkunci dengan chip catatan. `placeCustomRoomOnFloor` memakai ID unik dan fallback render sehingga tambah ruang tidak error. Panduan memakai scrim fixed dengan lubang transparan dan border emas, lalu `restorePageGuideView` mengembalikan scroll snapshot. `styles.css` menambah gaya frame soft sell, chip kunci, scrim spotlight, dan penyamaan frame desktop 1240px plus gutter 24px. `index.html` menaikkan cache ke `v=20261213_softsell_locks` dan memperbaiki dua tautan WhatsApp placeholder ke nomor Andara.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `scratch/verify-softsell-locks.js` dan `scratch/verify-customizer-ui.js` PASS: frame desktop 1192px dan mobile 354-383px, tambah 2 ruang via klik UI menjadi 12 ruang tanpa error, `locked:true`, `resizeHandle:false`, `widthInput:false`, `canvasBar:false`, `lbDisabled:true`, overflow 0, console error 0. `scratch/verify-rotate-guide.js` membuktikan rotasi masih bekerja pada 3 properti dan `scratch/verify-guide-restore-isolated.js` mengembalikan scroll 360 ke 360. `scratch/audit-buttons.js` menemukan 107 handler inline tanpa fungsi hilang, 11 tautan WA ke satu nomor, 0 tautan kosong, dan semua tab berpindah tanpa error. `scratch/verify-rooms-desktop-autolayout.js` dan `scratch/verify-bars-fill-frame.js` PASS.
- Status: done. Belum commit atau push.

### [2026-12-13] Progress #287: Perbaikan Fokus Panduan dan Verifikasi Soft Selling

- Context: Panduan halaman sempat kehilangan fokus pada target besar (paket Beranda, peta Site Plan, kantong Mitra) sehingga kartu panduan menutupi frame yang disorot, terutama di mobile.
- Changes: `app.js` mengganti selector panduan Beranda ke `#berandaPackageCard`, Site Plan ke `#pageSiteplanMapContainer`, dan Mitra ke `#mitra-pocket-card.pocket-a`; `highlightPageGuideTarget` kini menyelaraskan target ke atas bila tidak ada ruang kartu di atas atau bawah. `index.html` menaikkan cache `app.js` ke `20261213_guide_fix`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/verify-softsell.js` 89/89 PASS (panduan 17 langkah desktop, spotlight, scroll restore, frame soft sell, Economis, kapsul fasilitas, customizer, room 1-7, 360/375/390/414, console error 0). `node scratch/diag-guide-mobile.js` tidak menemukan target tertutup atau kartu keluar layar di 360/375/390/414.
- Status: done. Belum commit atau push.

### [2026-12-13] Progress #288: Navbar Desktop Terpusat dan Jarak Pil Fasilitas

- Context: `.landing-desktop-nav` bergeser ke kanan karena flex `space-between` membagi sisa ruang dari grup kiri dan kanan yang lebarnya berbeda. Kapsul `.fasilitas-cluster-bar-wrap` hanya berjarak 4px dari navbar sehingga terlihat menempel.
- Changes: `styles.css` mengubah `.landing-navbar` menjadi grid `minmax(0,1fr) auto minmax(0,1fr)` pada lebar 768px ke atas, dengan brand rata kiri, nav tepat tengah, dan aksi rata kanan; teks brand disembunyikan di 768-899px agar nav tidak bertabrakan. Margin atas `.fasilitas-cluster-bar-wrap` naik dari 4px ke 16px dan margin bawah 18px. `index.html` menaikkan cache `styles.css` ke `20261213_nav_center`.
- Verification: `node scratch/verify-nav-fas.js` 16/16 PASS. Nav center sama dengan center bar (delta 0) di 768/800/900/1024/1280/1440, tanpa tumpang tindih dan overflow 0. Jarak kapsul fasilitas ke navbar 16px di 1440 dan 390. `node scratch/verify-softsell.js` 89/89 PASS, `node --check app.js/server.js/admin.js` LULUS, error 0.
- Status: done. Belum commit atau push.

### [2026-12-13] Progress #289: Brand Tablet Tetap Tampil dan Nav Tetap Terpusat

- Context: Progress #288 menyembunyikan teks brand di 768-899px. User meminta brand tetap tampil penuh sementara nav tetap tepat di tengah navbar.
- Changes: `styles.css` menghapus aturan sembunyikan `.landing-brand-text`, lalu pada media 768-899px menurunkan `.brand-name` ke 13px, memakai letter-spacing 0.04em, padding container nav 0, dan padding link 0 6px. Brand tetap satu baris dan logo 44px tidak diubah. `index.html` menaikkan cache `styles.css` ke `20261213_nav_brand_visible`.
- Verification: `node scratch/verify-nav-fas.js` 22/22 PASS. Delta center nav 0 di 768/800/900/1024/1280/1440; brand terlihat, tidak terpotong, satu baris; clearance brand ke nav 9px di 768 dan 25px di 800; overflow 0. `node scratch/verify-softsell.js` 89/89 PASS. Screenshot `scratch/shots-verify/nav-fas-Beranda-800.png` menunjukkan brand satu baris dan nav terpusat.
- Status: done. Belum commit atau push.

### [2026-12-13] Progress #290: Tombol Simpan Kavling Room 4 Terlihat di Desktop

- Context: Pada room 4 desktop, scroll maksimal berhenti dengan `.btn-save-siteplan` 49px di bawah bottom bar. Padding bawah section diabaikan grid room saat baris terakhir dirender, sehingga tombol tidak pernah terlihat penuh.
- Changes: `styles.css` menambah `#room-4 .siteplan-actions { padding-bottom: var(--bottom-bar-h, 72px); }` di media `min-width:900px` agar tombol naik di atas bar. Mobile tidak berubah. `index.html` menaikkan cache `styles.css` ke `20261213_room4_save_visible`.
- Verification: `node scratch/verify-room4-save.js` 12/12 PASS. Di 1440/1280/900 tombol berjarak 19-20px di atas bar, terdeteksi sebagai elemen teratas, klik membuka customizer dan banner sukses; 390 gap 28px. `node scratch/verify-softsell.js` 89/89 PASS, error 0. Screenshot `scratch/shots-verify/room4-real-scrolled-1440.png`.
- Status: done. Belum commit atau push.

### [2026-12-13] Progress #291: Frame Room 6 Sama dengan Room Lain

- Context: Frame visual room 6 desktop terkunci di tinggi `clamp(250px, 38dvh, 420px)` sehingga tampil mendatar 2.2:1, berbeda dari room lain yang memakai rasio 16:10.
- Changes: `styles.css` menambah override `#room-6 > .room-visual-frame.stagger-item` di media `min-width:900px`: `flex: 1 1 auto`, `height: auto`, `min-height: 0`, `max-height: none` dengan `!important` agar mengalahkan aturan fixed-height yang lebih spesifik. Mobile tidak berubah. `index.html` menaikkan cache `styles.css` ke `20261213_room6_frame`.
- Verification: `node scratch/verify-room6-frame.js` 23/23 PASS. Rasio room 6 1.58-1.59 di 900/1024/1280/1440, selisih maksimal 0.06 dari room 7, frame selalu di atas bottom bar dengan jarak 84-197px, overflow 0, error 0. Di 390x844 frame tetap 1.12 tanpa overflow. `node scratch/verify-room4-save.js` 12/12 PASS, `node scratch/verify-softsell.js` 89/89 PASS.
- Status: done. Belum commit atau push.

### [2026-12-14] Progress #292: Nav Kanan, Poster Surat Cinta, Grade Foto Seragam, Pintu Drive

- Context: User meminta nav desktop menempel ke aksi kanan, poster soft selling bernada surat cinta di setiap halaman, kontras cahaya semua foto disamakan kecuali hero atas, dan foto pintu awal serta latar ruang 1 diganti dari folder Drive.
- Changes: `styles.css` mengubah grid navbar 768px ke atas menjadi `minmax(0,1fr) auto auto` dengan jarak 8px dan nav `justify-self:end`; menambah `--photo-grade` dan menerapkannya ke seluruh foto (room, paket, site plan, fasilitas, galeri, lightbox, scene latar, pintu) dengan `!important`, kecuali `.top-photo-img`; menambah gaya `.love-letter-poster` responsif.
- Changes: `app.js` menambah 9 poster `SURAT UNTUK ANDA` (Beranda, Unit, SitePlan, 3 subpage Fasilitas, SuratCinta, Mitra, UnitDetail) yang seluruh kartunya menuju WhatsApp Mr Andara 628174983251 dengan pesan hangat.
- Changes: `assets/drive/int-r-tamu-1.jpg` diunduh dari folder Drive `1M2PLzyFaFh5CUnd7pii0krNuOPN0ai9U` (INT-R.TAMU 1) lalu dioptimalkan ke 1920px; dipakai untuk preview buka pintu, preview pintu tutup, dan latar ruang 1. Cache `index.html` naik ke `20261214_love_letter`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/verify-love-letter.js` 133/133 PASS (nav, 9 poster, filter seragam, hero dikecualikan, foto Drive, 360/375/390/414, overflow 0, console 0). `node scratch/verify-softsell.js` 89/89 PASS. `node scratch/verify-nav-fas.js` 22/22 PASS.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #293: Zoom Nagoya, Panorama, Lightbox Denah, dan Customizer Taman

- Context: User meminta site plan Nagoya bisa digeser dan diperbesar tanpa kehilangan pemilihan kavling, animasi panorama ruang 4 tidak berhenti setelah klik halaman, pil kavling tidak membuka detail unit, denah rumah punya tombol tutup saat diperbesar, label seksi ruang 4/7 dibersihkan, panduan SitePlan tidak error, surat cinta lebih singkat, dan customizer denah kembali dengan ruangan anti-tumpuk serta area kosong menjadi taman.
- Changes: `index.html` membungkus dua peta site plan dengan `.siteplan-zoom-viewport` dan `.siteplan-zoom-stage`, menambah kontrol geser dan zoom 100-250% yang hanya tampil untuk Nagoya. Modal `#floorplanLightbox` ditambah tombol tutup 44px, zoom, dan Escape. `#customizerCard` tidak lagi disembunyikan sebelum kavling dikonfirmasi.
- Changes: `app.js` menambah `applySiteplanZoom`, `syncSiteplanZoomForCluster`, `setSiteplanZoom`, dan `panSiteplanSide`; marker tetap memakai handler pilih kavling. Perbaikan panorama membuat `onPointerUp` hanya mereset idle saat benar-benar menggeser panorama. Handler navigasi ganda pada pil kavling dihapus. Panduan halaman memakai cek visibilitas nyata, retry target pertama, dan guard posisi kartu. Surat cinta dipersingkat menjadi dua kalimat.
- Changes: Drag ruangan kini menolak posisi yang bertumpuk tanpa `slideRoomWalls` atau pengecilan tetangga. Rotasi hanya ditolak bila bertumpuk atau keluar kanvas. `fillCanvasGapsWithGarden` mengisi sel kosong dengan ruangan `Taman` saat simpan, lalu menyimpan layout. Semua markup `.detail-sec-tag` dan `.detail-sec-desc` dihapus.
- Changes: `styles.css` menambah gaya viewport dan kontrol zoom, modal denah, serta memperbaiki grid desktop room 4 dari `grid-auto-rows: auto` ke `max-content` agar kartu site plan dan customizer tidak bertumpuk. Cache `index.html` naik ke `20261214_nagoya_zoom_fix`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-new-requests.js` 28/28 PASS di 1280 dan 390. `node scratch/check-responsive-new.js` 12/12 PASS di 360/375/390/414 tanpa overflow. `node scratch/check-desktop-grid-overflow.js` 4/4 PASS di 900/1024/1280/1440 tanpa tumpang tindih kartu. `node scratch/check-custom-layout-save.js` membuktikan simpan bertumpuk ditolak, simpan dengan celah menghasilkan 2 taman, layout tersimpan, dan error 0. `node scratch/check-floorplan-lightbox.js` PASS untuk tombol tutup 44px, zoom, klik tutup, dan Escape. `node scratch/check-panorama-click.js` PASS karena panorama tetap bergerak setelah klik. `node scratch/diag-siteplan-guide.js` PASS 3 langkah di 1280 dan 390 dengan console error 0. `node scratch/verify-softsell.js` 89/89 PASS.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #294: Poster Surat Cinta Ringkas

- Context: User meminta `.love-letter-poster` tampil sebagai poster tetapi jauh lebih kecil dan tidak memakan banyak tempat.
- Changes: `styles.css` mengubah poster dari kartu vertikal 960px menjadi kartu horizontal maksimal 640px dengan foto 124px. Padding, radius, shadow, judul, teks, tanda tangan, dan CTA diperkecil. Di bawah 760px foto menjadi 84px, teks 11.5px, dan CTA mengisi sisa lebar dengan tinggi 44px. Di bawah 380px foto 72px. Peran marketing disembunyikan di mobile agar baris tanda tangan tetap satu baris.
- Changes: `app.js` memendekkan isi surat menjadi satu kalimat ajakan. `index.html` menaikkan cache `styles.css` dan `app.js` ke `20261214_love_letter_compact`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-love-letter-compact.js` 48/48 PASS di Beranda, SitePlan, dan Unit pada 360/375/390/414/1280/1440. Tinggi kartu 193-197px di mobile dan 183-185px di desktop, CTA 44px, overflow horizontal 0, console error 0.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #295: Scroll Horizontal Filter Surat Cinta

- Context: `.surat-concept-filter-bar` tidak bisa digeser dengan roda mouse. CSS sebenarnya memakai `overflow-x: auto`, sentuhan sudah bekerja, tetapi scrollbar global disembunyikan dan roda vertikal tidak menggeser sumbu horizontal.
- Changes: `app.js` menambah `initSuratConceptFilterScroll` yang mengubah `wheel` vertikal atau horizontal menjadi `scrollLeft`. Scroll halaman tetap berlanjut saat bar sudah di ujung. `index.html` menaikkan cache `styles.css` dan `app.js` ke `20261214_surat_filter_scroll`.
- Verification: `node --check app.js` LULUS. `node scratch/check-surat-filter-scroll.js` 11/11 PASS. Roda mouse menggeser bar sampai maksimum 375px di 900, 251px di 1024, dan 35px di 1280, lalu kembali ke 0. Swipe sentuh 390 menggeser 185px. Console error 0.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #296: Poster Tengah, Zoom Gestur, dan Customizer Terpisah

- Context: User meminta poster surat cinta di tengah halaman, zoom site plan Nagoya tanpa tombol, ruangan customizer tidak saling terhubung saat digeser, dan denah unit ruang 4 baru terbuka setelah kavling disimpan.
- Changes: `app.js` memindahkan 9 poster ke anchor tengah tiap halaman. Zoom site plan kini memakai roda mouse dan pinch sentuh tanpa kontrol tombol; marker kavling tetap bisa dipilih setelah zoom. Auto isi taman dan snap tepi dinding dihapus. Drag ruangan memakai jarak 4px hanya untuk pasangan yang sudah terpisah di awal, sehingga ruangan bisa bergerak tanpa menempel ke tetangga baru. Kartu customizer ruang 4 disembunyikan sampai `hasSelectedSiteplanLot` bernilai true.
- Changes: `index.html` menghapus dua blok kontrol zoom dan menambah atribut `hidden` pada `#customizerCard`; cache naik ke `20261214_midpage_zoom_custom2`. `styles.css` menghapus gaya kontrol zoom.
- Verification: `node --check app.js` LULUS. `node scratch/check-midpage-zoom-customizer.js` 52/52 PASS: 9 poster berada di tengah, tidak ada tombol zoom, roda dan pinch zoom bekerja, kavling tetap terpilih, denah ruang 4 terkunci sebelum simpan, drag mouse dan sentuh menggeser ruangan tanpa menempel ke tetangga, simpan celah tidak menambah taman. Mobile 360/375/390/414 overflow 0, target nav 52px, console error 0.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #297: Hint Buka Pintu, Pil Jarak Ruang Peta, Navbar Desktop

- Context: User menanyakan guidance kunjungan pertama, pil jarak di Ruang Peta yang teksnya meluber dan bertumpuk, serta margin kiri kanan navbar desktop yang tidak sejajar konten halaman.
- Changes: `index.html` menambah hint "Klik atau ketuk untuk membuka pintu" di layar pintu dan menaikkan cache `styles.css` ke `20261214_room3_nav_hint`.
- Changes: `styles.css` menambah gaya hint dengan titik emas berdenyut yang hilang saat pintu mulai terbuka. Panduan halaman untuk Beranda, Unit, SitePlan, Fasilitas, SuratCinta, Mitra, dan UnitDetail memang sudah ada dan tetap dipakai.
- Changes: `#room-3 .dist-chip` kini membungkus teks (`white-space: normal`, `overflow-wrap: anywhere`) dan jumlah kolom memakai container query 480px, sehingga kartu sempit di desktop tetap 2 kolom dan tidak lagi 4 kolom sempit yang saling menimpa.
- Changes: Navbar desktop memakai gutter `max(24px, calc((100% - 1240px) / 2 + 24px))` agar tepi kiri brand dan tombol kanan sejajar dengan tepi konten 1240px.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-room3-nav-guide.js` 92/92 PASS: hint tampil lalu hilang, 8 pil tanpa tumpang tindih atau overflow di 360/375/390/414/520/620/768/1024/1440, navbar sejajar konten di 800/900/1024/1280/1440/1920, console error 0. `node scratch/verify-rooms-desktop-autolayout.js` semua ruang tanpa overflow. `node scratch/verify-nav-fas.js` 22/22 PASS. `node scratch/diag-siteplan-guide.js` PASS tanpa error.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #298: Desktop Rapih, Gambar Cluster, Harga Addon, dan Alur Hook

- Context: User meminta header Surat Cinta disembunyikan di desktop, ruang 1-7 lebih rapi, foto ruang rumah sesuai cluster di Drive, customizer ruang 4 sama dengan detail unit, harga berubah saat opsi tambahan dipilih, dan alur hooks mengikuti default tanpa mengubah tampilan hook.
- Changes: `styles.css` menyembunyikan `.surat-navbar-header` pada lebar 768px ke atas, memusatkan pasangan visual dan kartu ruang 1/2/3/5/6/7 di bawah baris progres desktop, menaikkan kontras label progres dan judul customizer ruang 4, serta merapikan grid desktop.
- Changes: `app.js` memetakan foto Nagoya, Tokyo, dan Osaka dari `assets/drive` ke panorama ruang 4/6, galeri detail, rekomendasi, kartu harga, preview site plan, dan thumbnail konfigurasi. `DETAIL_GALLERY_DATABASE` kini memakai facade dan gate tiap cluster.
- Changes: `app.js` menambah katalog `ADDON_CATALOG` dan menghitung total addon ke semua skema pembayaran. Addon tersimpan di `theParkSavedConfig` (`addons`, `addonTotalMillion`) dan tampil di modal konfigurasi. `index.html` menambah baris rincian addon untuk Cash, Tempo, dan KPR.
- Changes: `app.js` mengubah penanganan parameter persona agar hanya menerapkan tampilan hook, tanpa memaksa pindah ruang. Kunjungan pertama tetap melalui pintu lalu masuk Ruang 1, kunjungan ulang tetap ke Beranda, dan teks persona tetap muncul.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-taskb.js` 107/107 PASS di 390/768/900/1200/1440: header, layout ruang, citra cluster, harga addon, persistensi, paritas studio, dan alur hook. `node scratch/check-taskb-mobile.js` 44/44 PASS di 360/375/390/414: overflow 0, bottom bar utuh, addon mengubah harga, console error 0. Enam hook (`keluarga`, `usaha`, `profesional`, `perantau`, `upgrade`, `hadiah`) diuji kunjungan pertama dan ulang, semuanya mengikuti alur default. `node scratch/check-taskb-interactions.js` 7/7 PASS: klik label dan keyboard addon mengubah harga, klik tab unit mengganti facade, klik pintu hook masuk Ruang 1.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #299: Poster Surat Cinta Tiap Dua Frame

- Context: User meminta `.love-letter-poster` berada di tengah frame, tidak menempel pinggir, dan muncul setiap dua frame konten dengan pesan soft selling yang halus serta terhubung ke Mr Andara.
- Changes: `app.js` mengganti target poster tunggal dengan `LOVE_LETTER_POSTER_GROUPS`. Poster kini disisipkan setelah setiap frame kedua pada Beranda, Fasilitas, Mitra, dan UnitDetail. Halaman berframe tunggal memakai satu poster fallback. Tiga variasi teks lembut dipakai bergiliran, semua mengarah ke WhatsApp Mr Andara.
- Changes: `styles.css` memusatkan poster dengan `justify-self`, `align-self`, dan margin otomatis, serta menyisakan jarak dari tepi frame. `index.html` menaikkan cache `styles.css` dan `app.js` ke `20261214_love_rhythm`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-love-poster-rhythm.js` 385/385 PASS di 360/375/390/414/1440: jumlah poster, urutan tiap dua frame, center delta 0, inset tepi minimal 12px, CTA 44px, tautan Mr Andara, dan console bersih. `node scratch/check-love-letter-compact.js` 48/48 PASS, tinggi kartu 185px desktop dan 193-209px mobile. `node scratch/check-midpage-zoom-customizer.js` tetap 52/52 PASS.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #300: Login Kembali ke Halaman Sebelumnya

- Context: Setelah login berhasil, user tetap berada di panel akun, bukan kembali ke halaman yang sedang dibuka sebelum login.
- Changes: `app.js` menambah `authAfterLoginDestination` dan `finishAuthSuccess`. Login dan daftar dari tombol akun sekarang menutup overlay auth dan kembali ke tab, subhalaman, dan posisi scroll yang sama, dengan sesi `theParkAuthSession` tetap aktif.
- Changes: Alur booking, lanjut pesanan tertunda, dan logout dari pembayaran memakai tujuan `payment`, sehingga login setelahnya tetap membuka halaman pembayaran. Pending order lama tidak lagi memaksa login dari tombol akun pindah ke pembayaran.
- Changes: `index.html` menaikkan cache `styles.css` dan `app.js` ke `20261214_auth_return`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-auth-return.js` 20/20 PASS: daftar dan login kembali ke tab aktif dengan scroll 260/340 utuh, sesi tetap ada, pending lama diabaikan, booking lanjut ke pembayaran, logout dari pembayaran lalu login kembali ke pembayaran, console error 0.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #301: Variasi Tipe Poster Soft Selling dan Frame Auto Layout

- Context: Poster soft selling memakai satu tipe dan copy yang sama di setiap halaman. User meminta tipe poster lebih beraneka dan frame memakai auto layout.
- Changes: `app.js` menambah 3 tipe poster (`letter`, `photo`, `note`) dengan 6 copy bergilir, gambar rumah dan kawasan yang berbeda, label CTA berbeda, serta offset copy per halaman agar tipe pertama tiap halaman tidak seragam.
- Changes: `styles.css` mengubah frame poster menjadi grid auto-flow dengan kolom mengikuti tipe. `letter` memakai foto samping dengan lebar `clamp(84px, 22cqi, 146px)`, `photo` memakai foto penuh dengan panel surat di atasnya, dan `note` memakai kartu hijau tanpa foto dengan lebar maksimum 560px.
- Changes: `index.html` menaikkan cache `styles.css` dan `app.js` ke `20261214_poster_variety`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-love-poster-rhythm.js` 600/600 PASS di 360/375/390/414/1440: tipe tidak berulang dalam satu halaman, copy sesuai tipe, grid auto-flow, tiga tipe muncul, CTA 44px, tautan Mr Andara, overflow 0, console bersih.
- Verification: `node scratch/check-love-letter-compact.js` 48/48 PASS, tinggi 176-261px, lebar frame mengikuti konten tanpa overflow. `node scratch/check-midpage-zoom-customizer.js` 52/52 PASS dan `node scratch/check-auth-return.js` 20/20 PASS.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #302: Frame Room 1-7 Transparan Tanpa Garis

- Context: User meminta frame card Room 1-7 dan section ruang peta transparan, tanpa garis border.
- Changes: `styles.css` menambah override setelah aturan unified room card untuk `background`, `border`, `box-shadow`, dan `backdrop-filter` pada `.room-section .room-card`, `.room-card.compact-card`, serta `.room-section.room-peta-section`.
- Changes: `index.html` menaikkan cache `styles.css` dan `app.js` ke `20261214_room_transparent`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-room-transparency.js` 255/255 PASS di 360/375/390/414/1440: semua card Room 1-7 transparan, border 0, shadow none, blur none, section peta transparan, overflow 0, console bersih.
- Verification: `node scratch/verify-rooms-desktop-autolayout.js` LULUS tanpa error, `node scratch/check-room3-nav-guide.js` 92/92 PASS, `node scratch/check-love-poster-rhythm.js` 600/600 PASS, `node scratch/check-love-letter-compact.js` 48/48 PASS.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #303: Poster Lebih Beragam, Copy Ringkas, Catatan Ekonomis Tengah, Gap Desktop Rata

- Context: User meminta poster soft selling tidak bertipe sama, lebih beraneka, memakai frame auto layout, dan tidak banyak tulisan. User juga meminta `.katalog-ekonomis-note` berada di tengah serta jarak body ke navbar versi desktop sama untuk semua halaman.
- Changes: `app.js` menambah 2 tipe poster baru (`quote` dan `stamp`) sehingga total 5 tipe. Copy dipendekkan menjadi satu judul dan satu kalimat singkat, tipe quote tanpa paragraf, label tanda tangan dipersingkat menjadi `The Park Townhouse`, dan offset tiap halaman diatur ulang agar semua tipe muncul tanpa mengulang tipe dalam satu halaman.
- Changes: `styles.css` menambah gaya `quote` (kartu krem di tengah dengan CTA garis) dan `stamp` (foto kotak di samping dengan border putus-putus), termasuk ukuran mobile. Frame tetap memakai grid auto-flow dan kolom berbasis container query. Warna kicker quote dan catatan ekonomis dinaikkan agar kontras WCAG AA.
- Changes: `.katalog-ekonomis-note` kini memakai `margin: 14px auto 0` dan `text-align: center` di desktop maupun mobile.
- Changes: Desktop 768px ke atas memakai jarak 16px dari navbar ke konten pertama pada Beranda, Unit, Fasilitas, Surat Cinta, Site Plan, dan Mitra. `index.html` menaikkan cache `styles.css` dan `app.js` ke `20261214_poster_gap`.
- Verification: `node --check app.js/server.js/admin.js` LULUS. `node scratch/check-love-poster-rhythm.js` 640/640 PASS di 360/375/390/414/1440: 5 tipe muncul, copy pendek, grid auto-flow, CTA 44px, tautan Mr Andara, overflow 0, console bersih.
- Verification: `node scratch/check-desktop-navbar-gap.js` 42/42 PASS di 768/1280/1440: semua halaman gap 16px, catatan ekonomis center delta 0, overflow 0, console bersih. Screenshot poster letter, photo, note, quote, stamp, dan catatan ekonomis dicek visual di 1440 dan 390.
- Status: done. Belum commit dan belum push.

### [2026-12-14] Progress #304: Samakan Margin Room 1-7 dengan Halaman Beranda (`styles.css`, `index.html`)

- Context: Room 1-7 sebelumnya masih memakai `max-width: 1200px` di desktop dan `max-width: 620px` di tablet 768-899px, berbeda dari Beranda yang memakai `max-width: 1240px` dengan padding `24px` di >=768px serta `clamp(14px, 3.8vw, 18px)` di mobile.
- Changes: `styles.css` menambahkan aturan `.room-section` (Room 1-7) agar memakai `padding-left/right: clamp(14px, 3.8vw, 18px)` di mobile dan pada `@media (min-width: 768px)` menyamakan `.app-main` + `.room-section` ke `max-width: 1240px; margin: 0 auto; padding: 16px 24px ...`, serta menyamakan gutter `.top-header` dengan `.landing-navbar`; `index.html` memperbarui cache `20261214_room_beranda_margin`.
- Verification: `node scratch/verify-rooms-desktop-autolayout.js` PASS (`sectionWidth: 1240`, `customWidth: 1192`, `overflowX: 0`, `errors: []` pada 360/375/390/414 dan desktop); pemeriksaan margin lintas 360/375/390/414/768/1280/1440 px mengonfirmasi tepi Room 1-7 sejajar dengan Beranda (`overflow: 0`, `ERRS: []`).
- Status: done.

### [2026-12-14] Progress #305: Samakan Ukuran Frame Navbar Room 1-7 dengan Halaman Beranda (`styles.css`, `index.html`)

- Context: `.top-header` pada Room 1-7 sebelumnya berukuran tinggi `52px` dengan padding mobile `16px`, berbeda dari `.landing-navbar` di Beranda yang berukuran tinggi `61px` dan padding mobile `12px`.
- Changes: `styles.css` menyamakan `.top-header` menjadi `height: 61px; min-height: 61px; max-height: 61px; padding: 0 12px` di mobile (`auto` min-height `61px` saat `html[data-persona-hook]` aktif) dan `max(24px, calc((100% - 1240px) / 2 + 24px))` di `>=768px`; `index.html` memperbarui cache `20261214_room_navbar_parity`.
- Verification: Pemeriksaan Playwright di `360/390/768/1280/1440 px` mengonfirmasi `.top-header` dan `.landing-navbar` identik (`h: 61px`, padding `12/24/44/124px`, `overflow: 0`, `errors: []`); `node scratch/verify-rooms-desktop-autolayout.js` PASS (`errors: []`).
- Status: done.

### [2026-12-14] Progress #306: Samakan Ukuran Font Navbar Room 1-7 dengan Beranda (`styles.css`, `index.html`)

- Context: `.top-header .brand-title` di Room 1-7 sebelumnya tetap `11.5px` di tablet dan desktop, berbeda dari `.landing-navbar .brand-name` di Beranda (`13px` di 768-899px, `15px` di >=900px).
- Changes: `styles.css` menyamakan `.top-header .brand-title` dan `.brand-subtitle` ke `13px`/`0.04em` (`768-899px`) dan `15px`/`0.06em` (`>=900px`), `.brand-subtitle` `10px`, serta `.replay-btn` & `.cards-pill` `12px` di `>=900px`; `index.html` memperbarui cache `20261214_room_navbar_fonts`.
- Verification: Pemeriksaan Playwright di `390/768/1440 px` mengonfirmasi `titleFs` (`11.5px` / `13px` / `15px`), `titleLs` (`0.345px` / `0.52px` / `0.9px`), dan `subFs` (`10px`) identik antara Beranda dan Room 1-7, `overflow: 0`, `errors: []`.
- Status: done.

### [2026-12-14] Progress #307: Rapikan Grid Desktop Room 1-7 Tanpa Mengubah Margin (`styles.css`, `index.html`)

- Context: Pada desktop, Room 1 dan Room 2 sebelumnya menyisakan celah horizontal `109-135px` antara frame visual dan kartu kanan karena visual dipusatkan dalam kolom lebar, Room 4 kartu kanannya rata atas sementara room lain rata tengah, dan Room 5 memiliki rasio 4:3 yang berbeda dari 16:10.
- Changes: `styles.css` mengatur `#room-1, #room-2` memakai `grid-template-columns: minmax(0, clamp(420px, 46%, 560px)) minmax(380px, 1fr)` dengan visual `justify-self: start` (`margin: 0`) agar rapat ke margin kiri tanpa celah besar ke kartu kanan, menyamakan `column-gap: 32px` pada Room 3-7, memusatkan `#room-4 > #house360Frame` dan `.room-card` secara vertikal (`align-self: center`), serta menyamakan `#room-5 > #facilityVisualFrame` ke rasio `16 / 10` dengan `max-height` responsif; margin `.room-section` (`1240px`, `padding: 16px 24px`) tidak diubah. `index.html` memperbarui cache `20261214_room_desktop_polish`.
- Verification: `node scratch/verify-rooms-desktop-autolayout.js` PASS (`errors: []`, `overflowX: 0`); `node scratch/verify-room6-frame.js` PASS 23/23.
- Status: done.


### [2026-12-14] Progress #308: Lebarkan Ruang Teks & Spasi Layout Desktop Room 1-7 (`styles.css`, `index.html`)

- Context: User meminta agar pada versi desktop Room 1-7 jarak/lebar area tulisan dibuat lebih lebar dan layout terlihat lebih rapi tanpa mengubah margin halaman.
- Changes: `styles.css` (`@media (min-width: 900px)`) mengubah proporsi grid `.room-section` menjadi `minmax(0, 1.2fr) minmax(380px, 0.95fr)` dengan `column-gap: clamp(32px, 3.5vw, 48px)` dan `row-gap: 20px`, serta `#room-1, #room-2` menjadi `minmax(0, clamp(400px, 42%, 520px)) minmax(420px, 1fr)`; menaikkan spesifisitas `#room-2 > .room-card.compact-card` bersama `.room-section > .room-card` agar lebar penuh (`width: 100%; max-width: 100%; margin: 0`) dengan `padding: 20px 24px` dan `gap: 14px`; merapikan tipografi desktop (`.room-title` `line-height: 1.28`, paragraf `line-height: 1.65`, jarak opsi/chip `10px`, tombol opsi `padding: 12px 16px`). `index.html` memperbarui cache `20261214_room_desktop_text_space`.
- Verification: `node scratch/verify-room6-frame.js` PASS 23/23; `node scratch/verify-rooms-desktop-autolayout.js` PASS (`errors: []`, `overflowX: 0`); pengukuran Playwright di `1440x900` mengonfirmasi Room 1-2 `.room-card` `~672px` (`gap` Room 2 turun dari `166px` menjadi `22px`), Room 3-7 `~516px` (naik dari `398px`), `overflow: 0`, `errors: []`.
- Status: done.


### [2026-12-14] Progress #309: Samakan Layout Super App dengan Clubhouse & Gunakan Auto Layout (`index.html`, `styles.css`, `app.js`)

- Context: User meminta halaman Super App disamakan layoutnya dengan halaman Clubhouse dan memakai CSS Grid auto layout.
- Changes: `index.html` menyusun ulang `#fasilitasDetail_superapp` agar memakai struktur 4 `.landing-section-card` yang sama persis dengan `#fasilitasDetail_clubhouse` (`.f-detail-hero-wrap`, `.f-detail-stats-bar`, `.clubhouse-areas-grid` 3 kartu foto ekosistem, `.spacious-metrics-grid` 4 kartu ringkasan, `.floors-specs-grid` 3 pasang kartu untuk 6 fitur Super App, serta `.comfort-pillars-grid` + `.f-detail-footer-cta`); memperbarui cache `styles.css` dan `app.js` ke `20261214_superapp_clubhouse_layout`.
- Changes: `styles.css` menghapus batas `max-width: 500px` pada `#fasilitasDetail_superapp` dan `#panelFasilitas #fasilitasDetail_superapp { gap: 10px }` agar lebar dan ritmenya identik dengan Clubhouse (`1240px` di desktop); mengubah `.clubhouse-areas-grid`, `.spacious-metrics-grid`, `.floors-specs-grid`, dan `.comfort-pillars-grid` memakai CSS Grid `repeat(auto-fit, minmax(min(100%, ...), 1fr))` responsif.
- Changes: `app.js` memperbarui `LOVE_LETTER_POSTER_GROUPS` slot `fasilitas-superapp` ke `frames: ':scope > .landing-section-card'`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; `node scratch/check-love-poster-rhythm.js` PASS 640/640; `node scratch/check-desktop-navbar-gap.js` PASS 42/42; pemeriksaan Playwright di `360/375/390/414/1440 px` mengonfirmasi `#fasilitasDetail_superapp` dan `#fasilitasDetail_clubhouse` identik (`w: 360/375/390/414/1240`, `cards: 4`, `heroH: 220`, `overflow: 0`, `errs: []`).
- Status: done.


### [2026-12-15] Progress #311: Hapus Distance Chips Peta, Tambah Titik Radius 2 & 3, dan Sinkronkan dengan Nearby Facilities (`index.html`, `app.js`, `styles.css`)

- Context: User meminta frame `class="distance-chips"` pada bagian peta dihapus, titik pada radius 2 dan 3 ditambah di peta, serta disinkronkan dua arah dengan `class="beranda-nearby-facilities-block"`.
- Changes: `index.html` menghapus `#berandaDistanceChipsContainer` (`class="distance-chips"`) di peta Beranda, menambah opsi `Ibadah` dan `Rekreasi` di `#berandaMapFacilitySelect`, serta menambah chip `Transportasi` dan counter dinamis `#nearbyAllCountBtn` di `#nearbyFilterChips`; memperbarui cache `styles.css` dan `app.js` ke `20261215_map_radius_sync`.
- Changes: `app.js` menambah 5 titik Radius 2 (`pasar-ir-soekarno`, `polres-sukoharjo`, `pemkab-sukoharjo`, `masjid-agung-baiturrahmah`, `sman1-sukoharjo`) dan 6 titik Radius 3 (`stasiun-sukoharjo`, `smpn1-sukoharjo`, `rs-nirmala-suri`, `terminal-sukoharjo`, `taman-pakujoyo`, `sentra-niaga-telukan`) ke `NEARBY_17_LOCATIONS` (total 28 lokasi) beserta ikon `mosque` dan `park` di `getCategoryIconSvg()`; menyinkronkan `applyBerandaMapFilters()`, `filterNearbyFacilities()`, `renderBerandaNearbyList()`, dan `openFacilityDetail()` agar filter radius dan kategori antara peta Leaflet dan `#berandaNearbyBlock` selalu sama.
- Changes: `styles.css` menambah state `.nearby-facility-card.is-active` dan badge `.nearby-cat-pill.cat-transportasi`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `360/390/414/1440 px` mengonfirmasi `#berandaDistanceChipsContainer` hilang (`false`), Radius 2 menampilkan 22 kartu / 24 marker (`Semua (22)`), Radius 3 menampilkan 28 kartu / 30 marker (`Semua (28)`), klik chip `Transportasi` menyinkronkan `#berandaMapFacilitySelect` ke `transportasi` (2 kartu & 2 marker), `overflow: 0`, dan zero page error.
- Status: done.


### [2026-12-15] Progress #312: Perbaiki Tile Fallback Peta (403 OSM) dan Tag HTML Super App (`index.html`, `app.js`)

- Context: User melaporkan peta menampilkan tile `403 Access blocked (osm.wiki/Blocked)` dan sisi kanan halaman Beranda menampilkan potongan teks sempit (`Tanya Marketing` dan teks Super App).
- Changes: `app.js` mengganti `FALLBACK_TILE_URL` dari `tile.openstreetmap.org` (yang memblokir request localhost/burst dengan HTTP 403) menjadi CartoDB Voyager (`basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png`) serta memicu fallback hanya setelah minimal 3 kali `tileerror`.
- Changes: `index.html` membersihkan sisa tag `.sa-luxe-*`/`.sa-tile` yang tercampur dan tag `<svg>`/`<div>` yang belum tertutup di `#fasilitasDetail_superapp` serta menutup `#fasilitasDetail_hospitality` sebelum `</section>` `#panelFasilitas` (sehingga `divOpen === divClose`); memperbarui cache ke `20261215_fix_map_and_superapp_html`.
- Verification: `divOpen: 955, divClose: 955, secOpen: 20, secClose: 20`; `node --check app.js` LULUS; Playwright di `390x844` dan `1440x900` mengonfirmasi `#panelFasilitas` `display: none` di Beranda, tile peta termuat (`6` dan `18` tile) dengan `blockedTiles: []`, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #313: Samakan Peta Ruang 3/7 dengan Peta Beranda (`index.html`, `app.js`)

- Context: User meminta peta pada Ruang Peta 3/7 (`#room-3` / `#parkLeafletMap`) disamakan dengan peta di halaman Beranda.
- Changes: `index.html` menyamakan opsi `#mapRadiusSelect` (`all`, `1`, `2`, `3`) dan `#mapFacilitySelect` (`all`, `internal`, `olahraga`, `ibadah`, `edukasi`, `kesehatan`, `pemerintahan`, `rekreasi`, `belanja`, `transportasi`) di `#room-3` agar identik dengan Beranda; memperbarui cache ke `20261215_room3_map_parity`.
- Changes: `app.js` menyamakan `setupLeafletMap` untuk `#parkLeafletMap` (zoom awal `14.5`, sumber 28 titik `NEARBY_17_LOCATIONS`, plus `parkClusterMarkersList`), mengekstrak helper bersama `filterLeafletMapLayers()` + `normalizeRadiusKey()` agar `handleMapRadiusFilter()` dan `handleMapFacilityFilter()` menggabungkan filter radius dan kategori persis seperti `applyBerandaMapFilters()`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `390x844` dan `1440x900` mengonfirmasi Ruang 3 memiliki `30` marker fasilitas + `3` marker klaster, `rMatch: true`, `fMatch: true`, Radius 2 menyaring ke `24` marker, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #314: Tambahkan Frame `beranda-nearby-facilities-block` Tersinkron di Ruang Peta 3/7 (`index.html`, `styles.css`, `app.js`)

- Context: User meminta agar Ruang Peta 3/7 (`#room-3`) menyertakan frame `class="beranda-nearby-facilities-block"` yang tersinkron dengan petanya seperti di halaman Beranda.
- Changes: `index.html` menambahkan `#room3NearbyBlock` (`class="beranda-nearby-facilities-block room3-nearby-block"`) beserta `#room3NearbyFilterChips` (9 chip kategori + counter dinamis `#room3NearbyAllCountBtn`) dan `#room3NearbyListGrid` di `#room-3`; memperbarui cache ke `20261215_room3_nearby_sync`.
- Changes: `styles.css` menempatkan `#room-3 > .beranda-nearby-facilities-block` full-width (`grid-column: 1 / -1`) di bawah pasangan peta & kartu pada desktop (`>= 900px`).
- Changes: `app.js` mengekstrak `NEARBY_CONTEXTS`, `syncNearbyChipsAndList()`, dan `renderNearbyListForContext()` untuk merender dan menyinkronkan Beranda dan Ruang 3 tanpa duplikasi, menambah `renderRoom3NearbyList()` di `handleRoom3Enter()` serta `filterRoom3NearbyFacilities()`, dan menyinkronkan `handleMapRadiusFilter()`, `handleMapFacilityFilter()`, dan `openFacilityDetail()` dengan `#room3NearbyBlock`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `390x844` dan `1440x900` mengonfirmasi `#room3NearbyBlock` tampil (`blkW: 361` dan `1193`), 28 kartu awal (`Semua (28)`), Radius 2 menyaring ke 22 kartu (`Semua (22)`) / 24 marker, klik chip `Transportasi` menyinkronkan `#mapFacilitySelect` ke `transportasi` (2 kartu & 2 marker), `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #315: Beri Jeda Frame Antar Konten Soft Selling Mr Andara (`app.js`, `index.html`)

- Context: User meminta agar konten soft selling yang terhubung dengan Mr Andara (`.love-letter-poster` dan `.soft-sell-frame`) tidak disusun atas-bawah berdempetan, melainkan diberi jeda dengan frame lain.
- Changes: `app.js` menghapus entri duplikat `fasilitas-superapp` di `LOVE_LETTER_POSTER_GROUPS` dan menambah `isSoftSellBlock()` + `insertPosterWithGap()` pada `mountLoveLetterPosters()` dan `mountFallbackLoveLetterPoster()` agar ketika elemen setelah anchor adalah `.soft-sell-frame` (seperti di SitePlan, Fasilitas Clubhouse, dan Fasilitas Super App), poster disisipkan sebelum anchor sehingga selalu terpisah oleh minimal satu frame konten. `index.html` memperbarui cache `20261215_softsell_spacing`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright mengonfirmasi `adjacentPairs: []` di seluruh 8 mount (`Beranda`, `Unit`, `SitePlan`, `Clubhouse`, `SuperApp`, `SuratCinta`, `Mitra`, `UnitDetail`), `errs: []`.
- Status: done.


### [2026-12-15] Progress #316: Perbaiki Overlap Grid Desktop Ruang Peta 3/7 (`styles.css`, `index.html`)

- Context: Pada desktop Ruang Peta 3/7 (`#room-3`), `#room3NearbyBlock` menimpa `#mapVisualCard` dan `.room-card` serta bagian atas peta terdorong ke bawah navbar karena `#room-3` masih memakai `grid-template-rows: auto minmax(0, 1fr)` (2 baris tetap) seperti room tanpa blok ketiga.
- Changes: `styles.css` (`@media (min-width: 900px)`) mengeluarkan `#room-3` dari aturan 2-baris `grid-template-rows: auto minmax(0, 1fr); align-content: stretch` agar `#room-3` memakai `grid-auto-rows: max-content; align-content: start` (seperti `#room-4`), serta memberi `margin-top: 8px; margin-bottom: calc(var(--bottom-bar-h, 72px) + 12px)` pada `#room-3 > .beranda-nearby-facilities-block` agar tidak tertutup bottom bar. `index.html` memperbarui cache `20261215_room3_desktop_fix`.
- Verification: Playwright di `390x844`, `1280x800`, dan `1440x900` mengonfirmasi `noHeaderOverlap: true`, `noMapNearbyOverlap: true`, `noCardNearbyOverlap: true`, `overflow: 0`, `errs: []` (`1440x900`: `hdrBottom: 61`, `progTop: 83`, `mapBottom: 637`, `blkTop: 646`).
- Status: done.


### [2026-12-15] Progress #317: Hapus `.room-card` di Ruang Peta 3/7 & Rapikan Layout Full-Width (`index.html`, `styles.css`)

- Context: User meminta elemen `.room-card.compact-card.stagger-item` pada Ruang Peta 3/7 (`#room-3`) dihapus dan layout halamannya dirapikan.
- Changes: `index.html` menghapus `.room-card.compact-card` (beserta `#distanceChipsContainer` lama dan prompt teks) dari `#room-3`, menyisakan progress row, peta `#mapVisualCard`, dan `#room3NearbyBlock`; memperbarui cache `20261215_room3_full_map`.
- Changes: `styles.css` (`@media (min-width: 900px)`) membuat `#room-3 > .map-visual-card` dan `#room-3 > .beranda-nearby-facilities-block` membentang penuh (`grid-column: 1 / -1; width: 100%`) dengan tinggi peta `clamp(360px, calc(100dvh - 280px), 480px)` agar sejajar dengan blok fasilitas di bawahnya tanpa ruang kosong di kanan.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `360x800`, `390x844`, `1280x800`, dan `1440x900` mengonfirmasi `hasRoomCard: false`, `mapW === blkW` (`332`, `360`, `1193`), `noHeaderOverlap: true`, `noMapNearbyOverlap: true`, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #318: Samakan Style `room3-nearby-block` dengan Tema Ruang 1-7 (`styles.css`, `index.html`)

- Context: User meminta agar `class="beranda-nearby-facilities-block room3-nearby-block"` pada Ruang Peta memakai gaya visual yang sama dan selaras dengan halaman Ruang 1-7.
- Changes: `styles.css` menambahkan aturan khusus `.room-section .beranda-nearby-facilities-block.room3-nearby-block` agar container luar transparan (`background: transparent; border: 0`), eyebrow `#dfb96d`, judul `#f6f3ec`, subjudul krem transparan, chip filter `min-height: 44px` bergaya kaca forest dengan status aktif gradien emas `#dfb96d -> #c59b48` berteks `#11332a`, serta kartu `.nearby-facility-card` forest gelap `rgba(17, 51, 42, 0.62)` bertepi emas tipis; grid kartu memakai `repeat(auto-fill, minmax(min(100%, 260px), 1fr))` dengan `gap: 10px`. `index.html` memperbarui cache `20261215_room3_theme_sync`.
- Verification: Playwright di `360x800`, `390x844`, `1280x800`, dan `1440x900` mengonfirmasi `blkBg: rgba(0, 0, 0, 0)`, `titleColor: rgb(246, 243, 236)`, `chipH: 44`, `cardBg: rgba(17, 51, 42, 0.62)`, `mapW` sejajar `blkW`, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #319: Redesign Hero Beranda & Section 3 Langkah Mengikuti Referensi (`index.html`, `styles.css`)

- Context: User meminta tampilan Beranda disusun ulang mengikuti komposisi visual referensi (hero 2 kolom dengan kartu preview bertumpuk di kanan + strip metrik + 3 langkah di bawahnya) dengan tetap memakai palet forest green, gold, dan cream `DESIGN.md`.
- Changes: `index.html` memperbarui `#berandaTopVideoBanner` menjadi `.bth-editorial-hero` dengan `.bth-hero-left` (eyebrow, judul Cormorant Garamond, subjudul, tombol CTA `Lihat Pilihan Unit`) dan `.bth-hero-right` (kartu bertumpuk `.bth-residency-card` untuk `Klaster Nagoya` yang membuka detail unit serta `.bth-hero-facts` + tombol `Jadwalkan Survei`), serta menambah `.beranda-how-it-works` (`Tiga Langkah Menuju Rumah`) dengan 3 kartu interaktif (`Pilih Klaster & Unit`, `Tinjau Site Plan`, `Survei & Booking`) di bawah `#berandaMetricsGrid`; memperbarui cache `20261215_beranda_hero_editorial`.
- Changes: `styles.css` menambahkan styling `.bth-editorial-hero`, `.bth-hero-grid`, `.bth-residency-card` + `.bth-residency-stack`, `.bth-hero-facts`, dan `.beranda-how-it-works` / `.bhw-steps-grid` responsif (1 kolom mobile, 2 kolom hero & 3 kolom langkah di `>= 768px`) dengan target sentuh minimal `44px`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `360/375/390/414/768/1440 px` mengonfirmasi `ctaH: 44`, `linkH: 44`, `stepsCount: 3`, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #320: Ganti `.unit-detail-guide-btn` ke `class="landing-bookmark-btn has-saved"` (`index.html`, `styles.css`, `app.js`)

- Context: User meminta tombol `class="unit-detail-guide-btn"` di header Detail Unit diganti menjadi tombol `class="landing-bookmark-btn has-saved"` untuk unit tersimpan.
- Changes: `index.html` mengganti tombol `.unit-detail-guide-btn` di `#unitDetailView` menjadi `<button type="button" class="landing-bookmark-btn has-saved" id="detailSavedUnitsBtn" onclick="openSavedUnitsModal()">` dengan ikon bookmark dan badge `#detailSavedUnitsCountBadge`; memperbarui cache `20261215_detail_bookmark_btn`.
- Changes: `styles.css` menambahkan `.unit-detail-floating-header .landing-bookmark-btn` ke aturan tombol navbar `44x44 px` agar sejajar dengan header beranda.
- Changes: `app.js` menyinkronkan `#detailSavedUnitsCountBadge` di `updateSavedUnitsBadge()`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `390x844` dan `1440x900` mengonfirmasi `oldBtn: false`, `cls: "landing-bookmark-btn has-saved"`, `44x44 px`, `badgeText: "2"`, klik membuka `#savedUnitsModal` (`aria-hidden="false"`), `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #321: Sembunyikan Scrollbar `.landing-content-scroll` di Desktop (`styles.css`, `index.html`)

- Context: Setelah konfirmasi dengan user, maksud permintaan menyembunyikan `.landing-content-scroll` di desktop adalah menyembunyikan scrollbar-nya saja agar isi halaman tetap tampil dan dapat digulir.
- Changes: `styles.css` menambahkan aturan `@media (min-width: 768px)` untuk `.landing-content-scroll` (`scrollbar-width: none !important; -ms-overflow-style: none !important`) dan `.landing-content-scroll::-webkit-scrollbar` (`display: none !important; width: 0 !important; height: 0 !important`). `index.html` memperbarui cache `20261215_hide_landing_scrollbar`.
- Verification: Playwright di `1440x900` mengonfirmasi `display: "flex"`, `scrollbarWidth: "none"`, `clientW: 1440 === offsetW: 1440`, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #322: Kembalikan Beranda Sebelumnya & Terapkan Copy Soft Selling (`index.html`, `app.js`)

- Context: User meminta tampilan halaman Beranda dikembalikan seperti sebelumnya dan seluruh copy menggunakan prinsip soft selling.
- Changes: `index.html` mengembalikan `#berandaTopVideoBanner` (`.top-photo-viewport`, `.top-photo-overlay-green`, `.top-photo-glow-radial`, `.top-photo-cloud-mist`, `.top-photo-content`, `.top-video-info-bar`) dan `.beranda-hero-box` tanpa `.bth-editorial-hero` maupun `#berandaHowItWorks`, serta mengganti copy hard-selling (`Harga Perdana Mulai` -> `Harga Mulai`, `Unit Terbatas` -> `Skala Kawasan Tenang`, `Lihat Unit Presale · Booking Rp 5 Juta` -> `Lihat Pilihan Unit & Rincian Harga`, kalimat FAQ presale promo -> penjelasan tenang tanda jadi, dan `Pesan Kavling + Denah Ini` -> `Pilih Kavling & Denah Ini`); memperbarui cache `20261215_beranda_soft_selling`.
- Changes: `app.js` mengganti CTA kartu unit di `renderLandingUnits()` dari `Pesan Kavling Ini` menjadi `Pilih Kavling Ini`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; `node scratch/check-desktop-navbar-gap.js` lulus semua cek gap 16px dan overflow 0 (`40/42`, hanya transient `ERR_CONNECTION_RESET` resource eksternal di `@768`/`@1440`); Playwright `390x844` dan `1440x900` mengonfirmasi hero lama aktif (`hasOldHero: true`), `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #323: Hapus Ruang Kosong Bottom Bar pada Mode Desktop (`styles.css`, `index.html`)

- Context: Pada mode desktop (`>= 768px`), `#landingBottomBar` sudah disembunyikan, namun `.landing-content-scroll` dan `#panelSitePlan` masih menyisakan `padding-bottom: 110px` sehingga muncul area kosong di bagian bawah seluruh halaman desktop.
- Changes: `styles.css` (`@media (min-width: 768px)` dan `@media (min-width: 1024px)`) mengubah `padding-bottom` pada `.landing-content-scroll`, `.landing-page-view.has-saved-config .landing-content-scroll`, dan `#panelSitePlan` dari `110px` menjadi `28px`, tanpa mengubah clearance `96px` pada mobile. `index.html` memperbarui cache `20261215_desktop_bottom_padding`.
- Verification: Playwright di `390x844` (`barDisp: flex`, `scrollPadB: 96px`) serta `768x1024`, `1280x800`, dan `1440x900` (`barDisp: none`, `scrollPadB: 28px`, `siteplanPadB: 28px`), `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #324: Perbaiki Warna `.room-step-label` & Latar Putih Saat Refresh Room 1-7 (`styles.css`, `app.js`, `index.html`)

- Context: User melaporkan tulisan `.room-step-label` di Room 1-7 terlihat mati/redup, dan saat refresh di halaman room kadang muncul dengan latar belakang putih dan teks tidak terlihat.
- Changes: `styles.css` mengganti `.room-section .room-step-label` di mobile dan `@media (min-width: 900px)` (sebelumnya `#6f5420`) menjadi `#f2dfc0 !important` dengan `text-shadow: 0 1px 4px rgba(0, 0, 0, 0.45)`, menyamakan `.step-dot` menjadi `rgba(247, 236, 214, 0.38)` / `#f0d79a`, serta mengunci `#phoneShell:not(.has-landing-active) { background-color: #0b1c15 !important }` agar latar Room 1-7 tidak pernah jatuh ke `#ffffff`.
- Changes: `app.js` memastikan `parallaxBgStage.style.display = 'block'` di seluruh alur masuk room (termasuk `goToRoom()`). `index.html` memperbarui cache `20261215_room_label_and_bg`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `390x844` dan `1440x900` untuk Room 1-7 mengonfirmasi `lblColor: rgb(242, 223, 192)`, `shellBg: rgb(11, 28, 21)`, `bgDisp: block` sebelum dan sesudah `page.reload()`, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #325: Hapus Peta Detail Unit, Ringkas Konten, & Jadikan Deskripsi Dropdown (`index.html`, `app.js`, `styles.css`)

- Context: User meminta peta di halaman Detail Unit (`.unit-detail-section-card` `#detailNearbyRadiusSec`) dihapus, konten dibuat ringkas (hanya yang penting), dan bagian deskripsi dimasukkan ke dropdown.
- Changes: `index.html` menghapus `#detailNearbyRadiusSec` (peta radius unit) dan `#detailSuratCintaSec` (prosa panjang), meringkas 4 poin `Kenyamanan Hidup & Spesifikasi` menjadi satu baris inti per item, serta mengubah `.detail-desc-block` menjadi `<details class="detail-desc-dropdown" id="detailDescDropdown">` (tertutup default, berisi `#detailStoryDesc` dan `#detailClusterComparisonSec`); memperbarui cache `20261215_unit_detail_concise`.
- Changes: `app.js` memindahkan anchor `unitdetail-mid` di `SOFT_SELL_FRAMES` ke `#detailSitePlanSec`.
- Changes: `styles.css` menambahkan styling `.detail-desc-dropdown`, `.detail-desc-summary` (`min-height: 44px`), rotasi chevron saat terbuka, dan `.detail-desc-dropdown-body`.
- Verification: `node --check app.js/server.js/admin.js` LULUS; Playwright di `390x844` dan `1440x900` mengonfirmasi `hasMap: false`, `hasSurat: false`, `isOpenInit: false`, `sumH: 44`, `isOpenAfter: true`, `overflow: 0`, `errs: []`.
- Status: done.


### [2026-12-15] Progress #326: Hapus Logo Pintu Pembuka & Rapikan Tampilan Desktop (`index.html`, `styles.css`)

- Context: User meminta logo (`.opening-logo-emblem`) pada layar pembuka pintu (`#openingOverlay`) dihapus, dan tampilan versi desktopnya dibuat lebih rapi, seimbang, serta sesuai prinsip UI/UX.
- Changes: `index.html` menghapus `<img class="opening-logo-emblem">` di `#openingOverlay` dan membungkus elemen pembuka ke `.opening-stage-grid` dengan subjudul `TOWNHOUSE · SUKOHARJO`; memperbarui cache `20261215_opening_desktop_ux`.
- Changes: `styles.css` menghilangkan animasi pulsa terus-menerus pada `.opening-tap-hint-dot` (`animation: none`) dan pada `@media (min-width: 900px)` menata `.opening-stage-grid` menjadi 2 kolom seimbang (`max-width: 960px`): tipografi judul, caption, serta tombol pill `#openingTapHint` (`min-height: 44px`) di kolom kiri dan portal pintu lengkung proporsional (`276-336px` x `390-470px`) di kolom kanan dengan latar gradien forest-gold.
- Verification: Playwright di `390x844`, `1280x800`, dan `1440x900` mengonfirmasi `hasLogo: false`, `sideBySide: true` di desktop (`hintH: 44`, `doorW: 307/336`), `enteredRoom1: true` setelah klik pintu, `overflow: 0`, `errs: []`.
- Status: done.

### [2026-12-15] Progress #327: Kembalikan website ke kondisi commit 4d5f410

- Context: Pengguna meminta mengembalikan website ke kondisi sebelum perubahan tombol bottom bar ruang 1-7.
- Changes: Mengembalikan [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html), [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css), dan [progress.md](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/progress.md) ke commit `4d5f410`.
- Verification: Playwright di `http://127.0.0.1:3000/` (`390x844` dan `1440x900`) lulus: `fpDisplay: none`, klik `#openingOverlay` sukses (`aria-hidden="true"`), `overflow: 0`, `pageErrors: 0`.
- Status: done

### [2026-12-15] Progress #328: Style tombol .room-bar-pane ruang 1-7 menjadi warm champagne gold

- Context: Pengguna meminta tombol di dalam `class="room-bar-pane"` pada ruang 1-7 memakai gaya warm champagne gold seperti gambar referensi.
- Changes: Memperbarui `.room-bar-pane .btn-primary-forest` menjadi `.room-bottom-bar .room-bar-pane .btn-primary-forest` beserta `:hover` di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css) baris 3007, serta memperbarui query CSS di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html) ke `styles.css?v=20261215_room_gold_cta`.
- Verification: `styles.css` brace balance `depth: 0` (36913 baris); Playwright di `http://127.0.0.1:3000/` (`390x844` dan `1440x900`) lulus: `fpDisplay: none`, tombol ruang 1-7 `color: rgb(17, 51, 42)`, `backgroundImage: linear-gradient(135deg, rgb(243, 205, 130) 0%, rgb(231, 189, 109) 100%)`, `borderRadius: 12px`, `fontWeight: 700`, `height: 44`, `overflow: 0`, `pageErrors: 0`.
- Status: done

### [2026-12-15] Progress #329: Ubah warna tombol bottom bar ruang 1-7 menjadi rgba(223, 185, 109, 0.85)

- Context: Pengguna meminta warna tombol bottom bar pada ruang 1-7 menggunakan `rgba(223, 185, 109, 0.85)`.
- Changes: Mengubah `background` pada `.room-bottom-bar .room-bar-pane .btn-primary-forest` menjadi `rgba(223, 185, 109, 0.85) !important` (`:hover` `rgba(223, 185, 109, 0.95) !important`) di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L3007-L3023) dan memperbarui query CSS ke `styles.css?v=20261215_room_gold_rgba` di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L22).
- Verification: Playwright di `http://127.0.0.1:3000/` (`390x844` dan `1440x900`) pada ruang 1-7 lulus: `backgroundColor: rgba(223, 185, 109, 0.85)`, `backgroundImage: none`, `color: rgb(17, 51, 42)`, `height: 44`, `overflow: 0`, `pageErrors: 0`.
- Status: done

### [2026-12-15] Progress #330: Sesuaikan skala font mode desktop untuk default dan semua hooks p1-p6

- Context: Pengguna meminta ukuran font pada mode desktop untuk semua hooks dan default diperbesar agar tidak terlalu kecil tanpa mengubah mode mobile.
- Changes: Menambahkan `PERSONA_TYPOGRAPHY_DESKTOP` (`default`, `p1`..`p6`), `isDesktopTypographyViewport()` (`min-width: 768px`), dan listener perubahan breakpoint di `initPersonaTypographyObserver()` dalam [app.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/app.js#L1442-L1638), serta memperbarui query JS ke `app.js?v=20261215_desktop_font_scale` di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L5419).
- Verification: `node --check app.js` lulus; Playwright (`390x844` dan `1440x900`) untuk `default` dan `p1`..`p6` lulus dengan `overflow: 0` dan `pageErrors: 0` (mobile tetap identik `default` 16px/`10.5px` min; desktop naik ke min `14px` pada `default` hingga `17.55px` pada `p6`).
- Status: done

### [2026-12-15] Progress #331: Pulihkan tampilan buka pintu, perbaiki tile peta fallback, dan tambah pratinjau postingan medsos

- Context: Pengguna meminta mengembalikan tampilan awal buka pintu seperti semula, menjelaskan dan memperbaiki peta yang menampilkan "API KEY REQUIRED", serta menampilkan postingan terakhir medsos di `landing-section-card`.
- Changes:
  - Mengembalikan `#openingOverlay` di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L54-L90) dan menghapus `.opening-stage-grid` di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css) ke tampilan awal dengan `.opening-logo-emblem`.
  - Mengganti `BASE_TILE_URL` ke `server.arcgisonline.com` (`maxNativeZoom: 18`) dan `FALLBACK_TILE_URL` dari `basemaps.cartocdn.com` (yang meminta API key) ke `mt1.google.com/vt/lyrs=m` di [app.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/app.js#L8163-L8187).
  - Menambahkan `.social-latest-posts-wrap` berisi 3 kartu pratinjau postingan terakhir dummy `@theparktownhouse` (Instagram, TikTok, YouTube) di `#secMediaSosialResmi` pada [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L1867-L1904) dan CSS-nya di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L36808-L36915).
- Verification: `node --check app.js` dan brace balance `styles.css` (`depth: 0`) lulus; Playwright (`390x844` dan `1440x900`) lulus: `hasLogoEmblem: true`, `hasStageGrid: false`, `cartoRequests: []`, `loadedTiles: 7/7` (mobile) & `19/19` (desktop), `socialCardCount: 3`, `overflow: 0`, `pageErrors: 0`; ketiga aset gambar medsos `200 image/jpeg`.
- Status: done

### [2026-12-15] Progress #332: Rapikan posisi badge dan ukuran ikon .landing-bookmark-btn

- Context: Badge angka pada `.landing-bookmark-btn.has-saved` sebelumnya memakai `top: -4px; right: -4px` terhadap kotak tombol 44x44px sehingga tampak melayang jauh dari ikon bookmark.
- Changes: Menyamakan ukuran SVG `22x22px` untuk `.landing-navbar` dan `.unit-detail-floating-header`, serta memposisikan `.bookmark-badge` ke `top: 4px; right: 4px` dengan `min-width: 17px; height: 17px; padding: 0 4px; border: 1.5px solid #11332a` di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L31424-L31448), lalu memperbarui query CSS ke `styles.css?v=20261215_bookmark_badge_align` di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L22).
- Verification: Brace balance `styles.css` (`depth: 0`); Playwright (`390x844` dan `1440x900`) untuk `#landingBookmarkBtn` dan `#detailSavedUnitsBtn` lulus: `44x44px`, `svg: 22x22px`, `badgeTop: 4px`, `badgeRight: 4px`, `badgeH: 17px`, `overflow: 0`, `pageErrors: 0`.
- Status: done

### [2026-12-15] Progress #333: Nonaktifkan cache 1 jam untuk CSS dan JS di server.js

- Context: Browser pengguna masih menampilkan layout pintu masuk versi lama dari cache saat membuka localhost:3000/?p1, padahal di server kode terbaru (127.0.0.1:3000/?p1) .opening-brand dan .opening-caption sudah kembali terpusat seperti semula.
- Changes: Mengubah header Cache-Control di [server.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/server.js#L453) agar .html, .css, dan .js memakai 
o-store (tidak di-cache 3600 detik).
- Verification: 
ode --check server.js lulus; Playwright di http://127.0.0.1:3000/?p1 (1440x900) mengonfirmasi ovDisplay: flex, ovFlexDir: column, .opening-brand terpusat (x: 644, y: 153), .opening-caption terpusat (x: 546, y: 680).
- Status: done

### [2026-12-15] Progress #334: Rapatkan badge .bookmark-badge ke ikon bookmark pada .landing-bookmark-btn

- Context: Badge angka pada .landing-bookmark-btn.has-saved masih berjarak dari ikon bookmark karena offset 	op/ight terlalu keluar.
- Changes: Menambahkan .landing-navbar .landing-bookmark-btn .bookmark-badge dan .unit-detail-floating-header .landing-bookmark-btn .bookmark-badge dengan 	op: 7px; right: 7px; min-width: 17px; height: 17px; padding: 0 4px; border: 1.5px solid #11332a serta menyamakan SVG 22x22px di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L31426-L31450), lalu memperbarui query CSS ke styles.css?v=20261215_bookmark_badge_tight di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L22).
- Verification: Playwright (390x844 dan 1440x900) pada #landingBookmarkBtn dan #detailSavedUnitsBtn lulus: 44x44px, svg: 22x22px, adgeTop: 7px, adgeRight: 7px, adgeH: 17px, overflow: 0, pageErrors: 0.
- Status: done

### [2026-12-15] Progress #335: Perbaiki auto layout frame hooks p5 dan p6 pada navbar dan kalkulator KPR

- Context: Pada hooks p5 dan p6, teks brand navbar meluber ke 4 baris menabrak hero dan form .kpr-sim-income-form memotong label "Penghasilan Bulanan" serta tombol "Analisa" per huruf karena grid 2 kolom diisi 3 anak.
- Changes: Menambahkan grid-column: 1 / -1 pada .kpr-sim-income-label di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L12781-L12785), serta menambahkan aturan auto-layout untuk .landing-navbar (.landing-brand-text, .brand-name, .brand-loc, .landing-desktop-nav-link), .kpr-sim-income-form, .room-card, .landing-section-card, dan .unit-detail-section-card di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L36943-L37028), lalu memperbarui query CSS ke styles.css?v=20261215_p5_p6_autolayout di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L22).
- Verification: Playwright (390x844 dan 1440x900) untuk p5 dan p6 lulus: 
avH: 61, randNameH: 18-21, randLocH: 17-21, labelW: 326 (mobile) / 626 (desktop), tnW: 326 (mobile) / 104 (desktop), tnH: 48, overflow: 0, pageErrors: 0.
- Status: done

### [2026-12-15] Progress #336: Kembalikan ukuran font desktop semula dan rapikan badge row kartu paketan

- Context: Pengguna meminta merapikan layout kartu paketan (PAKET DIAMOND/PLATINUM) atau mengembalikan ukuran font desktop sebelumnya untuk semua hooks.
- Changes:
  - Menghapus PERSONA_TYPOGRAPHY_DESKTOP di [app.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/app.js#L1442-L1605) agar ukuran font mode desktop kembali memakai PERSONA_TYPOGRAPHY semula (default dan p1..p6).
  - Merapikan .pkg-card-badge-row (gap: 8px; min-height: 48px) dan .pkg-tier-badge (white-space: nowrap; flex-shrink: 0) serta anak kanannya (min-width: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis) di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L24000-L24027).
  - Memperbarui query CSS & JS di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html) (styles.css?v=20261215_pkg_badge_and_font_restore, pp.js?v=20261215_font_restore).
- Verification: 
ode --check app.js dan brace balance styles.css (depth: 0) lulus; Playwright (1440x900) lulus: default odyFont: 16px, pkgBadgeRowHeights: [48,48,48]; p5 odyFont: 18.88px, pkgBadgeRowHeights: [57,57,57]; p6 odyFont: 19.84px, pkgBadgeRowHeights: [60,60,60]; overflow: 0, pageErrors: 0.
- Status: done

### [2026-12-15] Progress #337: Ubah soft selling menjadi poster bergambar klik ke WA dan samakan lebar navbar detail unit

- Context: Pengguna meminta blok soft selling tampil seperti poster bergambar dengan bahasa puitis tanpa tombol "WhatsApp Mr. Andara" yang terlihat namun seluruh frame tetap mengarah ke WA Mr. Andara, serta menyamakan ukuran navbar detail unit dengan halaman lain.
- Changes:
  - Menambahkan SOFT_SELL_POSTER_MEDIA (foto kawasan asli di ssets/drive/) dan mengubah uildSoftSellFrameHtml di [app.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/app.js#L6320-L6363) menjadi <a class="soft-sell-frame soft-sell-poster" href="https://wa.me/628174983251?text=..."> tanpa .ssf-cta/.ssf-wa.
  - Memperbarui gaya poster .soft-sell-frame (2 kolom visual + teks forest/champagne di desktop, 1 kolom di mobile, .ssf-cta, .ssf-wa { display: none !important; }) dan menambahkan full-bleed width untuk .unit-detail-page-container .unit-detail-floating-header di @media (min-width: 900px) pada [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css).
  - Memperbarui query aset di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html) (styles.css?v=20261215_poster_softsell_and_unit_nav, pp.js?v=20261215_poster_softsell).
- Verification: 
ode --check app.js dan brace balance styles.css (depth: 0) lulus; Playwright (390x844 dan 1440x900) lulus: llAnchorsToWa: true, hasImages: true, 
oVisibleButtons: true, unitNavW: 390/1440, unitNavH: 61, overflow: 0, pageErrors: 0.
- Status: done

### [2026-12-15] Progress #338: Tambah tombol simpan unit di detail unit, tabel DB saved units, dan cookie session user

- Context: Pengguna meminta tombol simpan unit di halaman detail unit agar unit yang disimpan masuk ke database unit tersimpan dan memakai cookie session user.
- Changes:
  - Menambahkan tabel isitor_saved_units serta helper listVisitorSavedUnits, ddVisitorSavedUnit, emoveVisitorSavedUnit, syncVisitorSavedUnits di [db.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/db.js).
  - Menambahkan cookie session 	pt_visitor (HttpOnly; SameSite=Lax; Path=/; Max-Age=2592000) dan endpoint GET/POST /api/saved-units di [server.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/server.js).
  - Menambahkan tombol #detailSaveUnitBtn (Simpan Unit Ini / Unit Tersimpan) di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L2684-L2693), styling .btn-detail-save-unit di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L37056-L37098), dan sinkronisasi hydrateSavedUnitsFromServer() + syncSavedUnitToServer() di [app.js](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/app.js#L7344-L7426).
- Verification: 
ode --check db.js, 
ode --check server.js, 
ode --check app.js, dan brace balance styles.css (depth: 0) lulus; Playwright (1440x900) lulus: hasVisitorCookie: true, cookieHttpOnly: true, klik #detailSaveUnitBtn mengubah label ke Unit Tersimpan, dan setelah localStorage.removeItem + reload tetap terisi ["A.02", "B.04", "B.02"] (adge: "3") dari DB, pageErrors: 0.
- Status: done

### [2026-12-15] Progress #339: Pulihkan styles.css dan pastikan modal lightbox hidden saat load awal

- Context: File styles.css di working tree sempat kehilangan 43 baris akhir .detail-save-action-row/.btn-detail-save-unit dan .photo-lightbox-backdrop[hidden] belum di-set display: none !important sehingga #floorplanLightbox sempat mencegat klik saat load awal.
- Changes: Memulihkan styles.css dari 9a4f4ad, menambahkan .photo-lightbox-backdrop[hidden], .floorplan-lightbox-backdrop[hidden] { display: none !important; } di [styles.css](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/styles.css#L16039-L16042), serta memperbarui query CSS ke styles.css?v=20261215_fix_lightbox_and_save di [index.html](file:///c:/Users/ASUS/.gemini/antigravity/scratch/the-park-townhouse/index.html#L22).
- Verification: Playwright (390x844 dan 1440x900) lulus semua: pDisplay: none, klik #openingOverlay sukses, poster soft selling posterWa: true + 
oWaBtn: true, unitNavW: 390/1440 (unitNavH: 61), #detailSaveUnitBtn Unit Tersimpan, hasVisitorCookie: true, overflow: 0, pageErrors: 0.
- Status: done

### [2026-12-15] Progress #340: Verifikasi aturan global agent dan pasang plugin RTK OpenCode

- Context: Pengguna meminta RTK, antislop, caveman medium, progress.md, dan auto push aktif sebagai aturan global.
- Changes: Skills global (rtk, antislop, antislop-code, antislop-ui, antislop-layoutmobile, antislop-copywriting, antislop-human, unslop, caveman) terverifikasi di ~/.config/opencode/skills, aturan global di ~/.config/opencode/AGENTS.md, dan plugin RTK OpenCode dipasang di ~/.config/opencode/plugins/rtk.ts lewat rtk init -g --opencode agar perintah shell dan git otomatis memakai rtk.
- Verification: rtk 1.2.1; rtk hook opencode "git status" mengembalikan {"command":"rtk git status"}; node scripts/progress.mjs tail 5 dan older --index lulus dengan cache .opencode/cache/progress-history.md (592 entri lama); hash AGENTS.md global tetap CC9C80D7 (plugin hanya menambah file).
- Status: done

### [2026-12-15] Progress #341: Pisahkan unit tersimpan per visitor dan samakan navbar detail unit dengan beranda

- Context: Setiap pengunjung baru selalu melihat unit tersimpan A.02 dan B.04 karena seed lokal, dan navbar detail unit melebar keluar container di desktop serta memakai gutter berbeda dari beranda.
- Changes: getSavedUnits di app.js tidak lagi mengisi unit contoh dan memvalidasi isi localStorage, sehingga unit tersimpan hanya berasal dari session visitor sendiri di DB. Aturan CSS detail header sekarang memakai tinggi dan gutter beranda (12px di <=420px, 24px di 768px, formula 1240px di desktop) dengan full-bleed yang tidak overflow.
- Verification: node --check app.js dan brace balance styles.css lulus. Playwright dua context terpisah: keduanya mulai kosong, context A menyimpan A.02 lalu reload tetap 1, context B tetap 0. Navbar 360/375/390/414/768/900/1440 px: tinggi 61, padding dan contentX identik dengan beranda, overflow 0, pageErrors 0.
- Status: done

### [2026-12-15] Progress #342: Tombol hapus unit yang jelas di halaman unit tersimpan

- Context: Tombol hapus lama hanya karakter x berukuran 16x23 px sehingga sulit terlihat dan disentuh.
- Changes: Mengganti tombol menjadi "Hapus" dengan ikon tempat sampah, target 44x44 px, warna merah lembut, focus ring emas, dan aria-label per kavling di app.js. Menambah removeSavedUnit yang menghapus dari state, DB, badge, dan menampilkan toast. Baris harga dan aksi kartu kini wrap agar harga tidak terpotong.
- Verification: node --check app.js dan brace styles.css (depth 0) lulus. Playwright 360/375/390/414 px: tombol 77x44 terlihat, klik menghapus A.02, kartu 3 ke 2, badge 2, toast muncul, localStorage dan DB tetap tanpa A.02 setelah reload, overflow 0, pageErrors 0.
- Status: done

### [2026-12-15] Progress #343: Selaraskan layout detail unit, tambah addons, dan kunci simpan unit ke akun login

- Context: Halaman detail unit masih full-bleed tanpa gutter dan jarak atas seperti halaman lain, belum punya opsi item tambahan, dan unit tersimpan masih bisa dipakai tanpa login.
- Changes: Hero dan dome detail kini memakai gutter 14-18px di mobile, 24px di tablet, 24px plus frame 1240px di desktop, jarak atas 12/16px, dan card radius 18-24px. Section addons-section dirender di detailAddonsSec dengan total +Rp dan pilihan tersimpan per kavling di theParkDetailAddons. Simpan unit kini butuh akun: tombol menampilkan Masuk untuk Simpan, klik membuka login, lalu menyimpan unit yang tertunda. API /api/saved-units memakai header X-TPT-User, menolak POST tanpa akun dengan 401, dan data disimpan per scope akun di DB.
- Verification: node --check app.js, server.js, db.js dan brace styles.css depth 0 lulus. Playwright: gate login tampil, register menerapkan pending save (badge 1), logout mengosongkan badge, akun B mulai kosong, login ulang memulihkan daftar akun A, reload tetap tersimpan. Addons +Rp 15 Juta tersimpan setelah reopen detail. Layout 360/375/390/414/768/900/1440 px: x hero sama dengan katalog, overflow 0, pageErrors 0. API A.01 hanya terlihat untuk akun pengirim, akun lain kosong.
- Status: done

### [2026-12-15] Progress #344: Navbar detail unit full width dan gutter sama dengan Beranda di desktop

- Context: Di desktop, container detail unit dibatasi 1240px dengan overflow-x hidden, sehingga navbar hijau terpotong selebar 1240px walaupun isinya sudah sejajar Beranda.
- Changes: styles.css menambahkan override min-width 900px `.unit-detail-page-container { overflow: visible }` agar navbar 100vw bisa melukis sampai tepi viewport. Tinggi 61px, padding gutter max(24px, (100vw - 1240px)/2 + 24px), dan posisi sticky tetap sama seperti Beranda.
- Verification: node --check app.js dan server.js lulus, brace styles.css depth 0. Playwright 768/900/1024/1280/1440/1920: header x=0, width=viewport, height=61, back/logo x 24/24/44/124/364 sama, actionsRight sama, sticky y=0 setelah scroll, overflowX false, pageErrors 0. Detail consistency dan saved/addons regression tetap lulus.
- Status: done

### [2026-12-15] Progress #345: Margin navbar dan bottom bar Site Plan serta Detail Unit mengikuti body desktop

- Context: Di desktop, navbar dan bottom bar Site Plan masih full viewport dengan padding 16px, dan bottom bar Detail Unit selebar layar, sehingga tepinya tidak sejajar kolom body 1240px seperti halaman lain.
- Changes: styles.css menambah blok min-width 900px. Navbar Site Plan dan bottom bar-nya kini memakai frame min(1192px, 100% - 48px) terpusat dengan padding 0, tombol kembali di tepi frame, dan animasi translateY tetap. Bottom bar Detail Unit memakai frame yang sama dengan posisi tengah. Mobile dan tablet di bawah 900px tidak berubah.
- Verification: node --check app.js dan server.js lulus, brace styles.css depth 0. Playwright 390/768/900/1024/1280/1440/1920: pada 900+ tepi nav/bar sama persis dengan body (x/w 24/852, 44/1192, 124/1192, 364/1192), sticky dan transform tetap, target 44x44, overflowX false, error hanya tile peta eksternal yang diblokir. verify-siteplan-action-full lulus untuk geometri mobile 360/375/390/414 (tidak berubah).
- Status: done

### [2026-12-15] Progress #346: Navbar dan bottom bar Site Plan serta Detail Unit memakai gutter Beranda

- Context: Progress #345 membuat navbar dan bottom bar menjadi kotak 1192px terpusat, sedangkan Beranda memakai bar full-bleed dengan konten di gutter body. Keduanya jadi tidak identik.
- Changes: styles.css menghapus frame inset dan memakai pola Beranda: bar selebar viewport, padding kiri/kanan max(24px, (100vw - 1240px)/2 + 24px). Navbar Site Plan full-bleed dengan tombol kembali di gutter, action bottom bar memakai padding gutter, bottom bar Detail Unit full-bleed dengan harga dan Book Now di gutter. Navbar Detail Unit kembali memakai aturan 768px yang sudah sama dengan Beranda. Mobile dan tablet di bawah 900px tidak berubah.
- Verification: node --check app.js dan server.js lulus, brace styles.css depth 0. Playwright 390/768/900/1024/1280/1440/1920: pada 900+ padding nav/bar sama dengan padding Beranda dan x body (24/24, 44/44, 124/124, 364/364), back/save/CTA/harga/Book Now tepat di tepi body, bar x=0 selebar viewport, sticky aman setelah scroll, overflowX false, pageErrors 0. Regresi detail layout 360-1440, addons dan gate login lulus.
- Status: done

### [2026-12-16] Progress #347: Auto layout header detail unit dan rhythm frame WhatsApp

- Context: Header detail unit masih menumpuk identity, harga, dan aksi tanpa grid yang rapi. Frame WhatsApp juga berdekatan dan punya margin atas/bawah tidak seimbang.
- Changes: index.html dan styles.css memakai grid auto layout untuk detail-dome-header, memisahkan identity, specs, dan action, lalu merapikan tag spesifikasi serta ikon lingkaran. app.js menjaga minimal 3 frame konten di antara poster WhatsApp dan hanya membuang poster berlebih bila host tidak cukup. styles.css menyamakan margin vertikal poster 18-24px, menambah flex-shrink 0, dan menyembunyikan kartu KPR detail saat is-hidden.
- Verification: node --check app.js, server.js, admin.js lulus; brace styles.css 0 masalah; git diff --check bersih. Playwright 360/390/414/900/1440: 185/185 cek frame WhatsApp lulus, selalu 3 frame konten, margin atas/bawah sama, overflow 0, pageErrors 0. detail-consistency 360-1440 dan addons/auth lulus; kartu KPR detail tetap tampil saat skema KPR dipilih.
- Status: done

### [2026-12-16] Progress #348: Satu jenis font untuk semua halaman, kecuali wordmark THE PARK TOWNHOUSE

- Context: Judul dan teks masih campur Cormorant Garamond dan Plus Jakarta Sans, sehingga tipografi terasa beda antar halaman.
- Changes: styles.css memakai Plus Jakarta Sans untuk seluruh judul, teks, kontrol, peta, dan kode, menghapus alias --font-serif, serta menambah --font-brand khusus wordmark. Wordmark .brand-name, .brand-title, .brand-subtitle, .opening-brand-title, .opening-brand-sub, dan .footer-title tetap Cormorant Garamond. Button, input, select, textarea, dan kontrol Leaflet kini mewarisi keluarga font yang sama. admin.css dan admin.html memakai Plus Jakarta Sans saja. index.html dan app.js memakai var(--font-sans) untuk sisa inline style.
- Verification: node --check app.js, server.js, admin.js lulus; brace styles.css 0 masalah; git diff --check bersih. font-uniform-check 0 pelanggaran pada Beranda, Unit, Fasilitas, SitePlan, SuratCinta, Mitra, Persona, UnitDetail, dan Admin di 360/390/768/1440 px. font-clip-check 0 teks terpotong. verify-wa-frame-gaps 185/185, detail-consistency lulus, addons/auth lulus. verify-softsell 84/88: sisa gagal adalah selector guide SuratCinta dan frame fasilitas lama yang sudah usang, plus error tile ArcGIS eksternal. verify-siteplan-action-full gagal hanya karena ekspektasi margin desktop 16 px, sedangkan padding bar desktop memang 18 px.
- Status: done

### [2026-12-16] Progress #349: Tipografi Poppins lebih tenang, karusel Beranda, pilar dialog, peta cluster, dan daftar fasilitas ringkas

- Context: Poppins membuat teks terasa lebih tebal dan besar, daftar fasilitas masih berupa kartu berbingkai, kartu paket masih bergaris, pin peta menumpuk saat zoom, dan navbar subhalaman belum seragam.
- Changes: styles.css memetakan bobot 800/700 ke 600 dan 600 ke 500, strong 600, mengecilkan judul, harga, badge, dan kutipan. nearby-facilities-scroll-wrap jadi satu rail bergaris tipis dengan baris nama, kategori, jarak, dan estimasi waktu dari cluster. Kartu paket Diamond, Platinum, Gold, dan Ekonomis memakai gradasi lembut tanpa garis, begitu juga pkg-card-body dan pkg-card-badge-row. Markercluster Leaflet dipasang dan pin Beranda memakai satu grup cluster. app.js menambah karusel geser untuk postingan sosial dan testimoni dengan kontrol 44 px, dialog pilar dari kartu investasi, serta estimatorNearbyEta. Navbar Unit, Fasilitas, Surat Cinta, Site Plan, dan Detail Unit disamakan 56 px, judul clamp 13,5-16 px, aksi 44 px. index.html memuat aset cluster dan dialog pilar; query aset naik ke 20261216_type_gradient. Selector guide Unit dan Surat Cinta diarahkan ke elemen yang benar-benar tampil.
- Verification: node --check app.js, server.js, admin.js lulus; brace styles.css 0 masalah; git diff --check bersih. poppins-feature-check lulus untuk nav, overflow, karusel sosial, auto-slide testimoni, dialog pilar, cluster peta, dan daftar fasilitas. type-refine-check lulus untuk judul navbar tanpa potong, bobot teks, ETA fasilitas, dan kartu paket tanpa border. font-uniform-check 0 pelanggaran, font-clip-check 0 teks terpotong, verify-wa-frame-gaps 185/185, detail-consistency dan addons/auth lulus, verify-softsell 87/88. Overflow 0 pada 360, 375, 390, dan 414 px.
- Status: done

### [2026-12-16] Progress #350: Kembalikan latar krem detail unit dan bersihkan sisa error styles.css

- Context: Detail unit sempat dibuat putih penuh seperti Beranda, tetapi latar krem aslinya lebih nyaman. styles.css juga menyimpan artefak paste "... [truncated for diff preview]" dan blok .mitra-hub-card yang bersarang di .kavling-house-visual-card sehingga validator CSS melaporkan error.
- Changes: styles.css mengembalikan #unitDetailView, .unit-detail-page-container, .unit-detail-dome-sheet ke #fbf9f4, kartu section ke #fffdf9, dan border header ke #e9e1d4. Blok .mitra-hub-card dipindah ke top-level, aturan hover tidak lagi ganda, dan baris .mhc-top-banner dibersihkan menjadi padding plus gradasi hijau. Gradasi cahaya putih gold, border emas tipis kartu paket, dan judul Poppins tetap.
- Verification: parser css-tree 0 error (sebelumnya 2), brace styles.css 0 masalah, git diff --check bersih. surface-refine-check lulus overflow, sheen, package, detail krem, dan tanpa error. poppins-feature dan type-refine semua lulus, font-clip 0, font-uniform 0, verify-softsell 87/88, WA frame 185/185, detail addons dan auth bersih.
- Status: done

### [2026-12-16] Progress #351: Sheen surat cinta hanya di banner dan metrik fasilitas jadi rail ringkas

- Context: Gradasi cahaya pada theme-showcase-box menutup seluruh kartu termasuk area teks putih, sehingga warna gold terlihat bocor ke konten. Grid spacious-metrics-grid masih berupa empat kartu berbingkai dengan label panjang.
- Changes: styles.css memindahkan sheen dari .theme-showcase-box ke .theme-banner-wrap, overlay banner diberi z-index 2 agar judul tetap di atas cahaya, dan badan kartu kembali putih bersih. spacious-metrics-grid kini rail tanpa kartu: dua kolom di mobile, empat kolom mulai 600 px, pemisah garis tipis, nilai 15 px bobot 500, label 10 px, nilai total berwarna gold. index.html memendekkan label menjadi Keamanan, Pesan Fasilitas, Bayar IPL, Smart Home dan menaikkan query aset ke 20261216_compact_surat.
- Verification: css-tree 0 error, brace 0 masalah, git diff --check bersih. Cek browser 360/390/414/1440: overflow 0, kartu transparan tanpa border, sheen hanya di banner. poppins-feature dan type-refine lulus, font-clip 0, font-uniform 0, verify-softsell 87/88, WA frame 185/185, surface-refine dan detail addons lulus.
- Status: done

### [2026-12-16] Progress #352: Hapus love-letter-poster di antara video dan CTA Beranda

- Context: Poster love-letter "Ruang untuk pulang" muncul tepat setelah frame video dan sebelum hero CTA, sehingga alur hero terpotong.
- Changes: app.js menambah skipSlots pada grup Beranda dan melewati slot yang diblokir saat mount, jadi slot beranda-2 tidak diisi poster. Selector guide SuratCinta dipindah ke #themeShowcaseBox .theme-banner-wrap karena banner prologue sudah tidak ada di index.html. Query aset naik ke 20261216_no_hero_poster.
- Verification: node --check app.js lulus, brace 0 masalah, git diff --check bersih. Pengecekan DOM: tidak ada love-letter-poster di antara #landingVideoCard dan .hero-cta-action, poster tersisa di slot beranda-4 dan beranda-6, overflow 0, tanpa error console. verify-softsell 87/88, WA frame 185/185.
- Status: done

### [2026-12-16] Progress #353: Logo bank, navbar seragam, poster berjarak, frame paket, latar detail, dan halaman aktif bertahan

- Context: Bank masih berupa chip teks, navbar subhalaman beda tinggi, kontrol karusel Beranda memenuhi layar, poster terlalu rapat, frame kartu paket datar, latar detail berbeda dari Beranda, dan refresh selalu melempar ke Beranda.
- Changes: index.html dan assets/banks menampilkan enam logo bank di chip krem; dots Site Plan dihapus; query aset naik ke 20261216_refine_polish. app.js menghapus poster bawah Beranda, kontrol karusel Beranda, dan fallback poster; poster kini berjarak empat frame; snapshot localStorage theParkLastLandingTab, theParkLastLandingDetail, dan theParkLastFasilitasView memulihkan tab, subview Fasilitas, dan detail unit saat load tanpa mengganggu deep link atau tur pertama. styles.css menyeragamkan navbar subhalaman 61 px, membuat panah castle next transparan, memperkuat bingkai kartu Diamond gold, Platinum forest, Gold gold, dan menyamakan latar detail unit putih seperti Beranda.
- Verification: node --check app.js, server.js, admin.js lulus; css-tree 0 error; brace 0 masalah; git diff --check bersih. refresh-persist-check lulus 360/375/390/414/1440 untuk semua tab, subview Fasilitas, detail unit, pertama kali, dan deep link; overflow 0, tanpa error. verify-softsell 89/89, verify-wa-frame-gaps 185/185, surface-refine, type-refine, poppins-feature, font-uniform 0, font-clip 0.
- Status: done

### [2026-12-16] Progress #354: Kunjungan website, cache pengunjung, dan data kunjungan admin

- Context: Beranda belum menampilkan kunjungan pengunjung dan admin belum punya data kunjungan maupun cache pengunjung di database.
- Changes: db.js menambah tabel visitor_cache dan site_visits beserta recordSiteVisit, getVisitStats, listSiteVisits, listVisitorCache; kunjungan pengunjung sama dihitung ulang setelah jeda 30 menit. server.js menambah POST/GET /api/visits dengan cookie tpt_visitor dan GET /api/admin/visits yang mengembalikan ringkasan, kunjungan terbaru, dan cache pengunjung tanpa session id. app.js mencatat kunjungan saat load dan menampilkan total kunjungan serta pengunjung unik di strip Beranda; index.html dan styles.css menambah strip tersebut dan menaikkan query aset ke 20261216_visit_tracking. admin.html, admin.css, admin.js menambah tab Kunjungan Situs dengan empat ringkasan, tabel kunjungan terbaru, tabel cache pengunjung, kartu mobile, dan tombol muat ulang.
- Verification: node --check app.js, server.js, admin.js, db.js lulus; css-tree 0 error; brace 0 masalah; git diff --check bersih. scratch/visit-check.js 32/32 lulus termasuk origin, dedupe 30 menit, cookie, statistik, cache, auth admin, UI admin desktop/mobile, dan overflow 0 di 360/375/390/414. refresh-persist-check, verify-softsell 89/89, verify-wa-frame-gaps 185/185, surface-refine, type-refine, poppins-feature, font-uniform 0, font-clip 0.
- Status: done

### [2026-12-16] Progress #355: Dome detail unit transparan, kartu section bervariasi, dan latar showcase putih

- Context: Frame .unit-detail-dome-sheet masih berlatar putih dengan bayangan tebal dan kartu .unit-detail-section-card tampil seragam.
- Changes: styles.css menetapkan background #ffffff pada #unitDetailView, .unit-detail-page-container, dan .unit-detail-page-container.has-unit-showcase; .unit-detail-dome-sheet dibuat transparan tanpa bayangan dengan padding horizontal 0 agar sejajar hero stage; .unit-detail-section-card memakai gradasi halus, radius 16 px, garis atas aksen gold/forest bergantian (:nth-of-type(even)), highlight khusus .unit-detail-calc-wrapper, pemisah .detail-sec-head, serta transisi hover.
- Verification: node css_check.js (depth 0, bad []), git diff --check bersih, dan node scratch/detail-dome-transparent-check.js lulus di 360/375/390/414/1440 px (container #ffffff, dome transparan, kartu bergantian aktif, overflowX false, 0 error).
- Status: done

### [2026-12-16] Progress #356: Ketebalan font, hapus bpu-dots, detail unit tanpa krem, dan navbar fixed mobile

- Context: Ketebalan font belum terstruktur, frame castle-carousel-dots.bpu-dots masih tampil, detail unit masih memakai warna krem, dan navbar subhalaman mobile belum fixed seperti Beranda.
- Changes: index.html menghapus #berandaPkgDots (.castle-carousel-dots.bpu-dots). styles.css menyembunyikan .bpu-dots, merapikan hierarki ketebalan font (700 judul utama, 600 kartu/strong, 500 tag/label) dengan font-smoothing tanpa mengubah font-family, menghapus seluruh warna krem di #unitDetailView (mengikuti permukaan putih #ffffff, sage netral #f4f6f5/#f7f9f8, border #e5e8e6, aksen forest/gold ala Beranda), serta menyeragamkan navbar mobile (Site Plan, Fasilitas, Surat Cinta, Detail Unit, Katalog Unit) menjadi position: fixed, top: 0, left: 0, 100%, height 61px dengan padding-top: 61px pada container.
- Verification: node css_check.js (depth 0, bad []), git diff --check styles.css bersih, dan node scratch/ui-polish-check.js lulus di 360/375/390/414/1440 px (bpuDots removed, semua navbar mobile fixed 61px top 0 left 0 full-width, hasCream false, overflowX false, 0 error).
- Status: done

### [2026-12-16] Progress #357: Seluruh tombol geser carousel transparan

- Context: Tombol panah kanan (.castle-carousel-arrow.is-next) sudah transparan, sedangkan panah kiri (.is-prev) dan .carousel-btn masih memiliki latar putih, border, dan bayangan.
- Changes: styles.css memperluas aturan transparan (background transparent, border-color transparent, box-shadow none, backdrop-filter none) ke .castle-carousel-arrow, .is-prev, .is-next (termasuk :hover/:active), dan .carousel-btn.
- Verification: node css_check.js (depth 0, bad []), git diff --check styles.css bersih, dan node scratch/carousel-arrows-check.js lulus di 360/390/1440 px (bg rgba(0,0,0,0), shadow none, border transparent, blur none, 0 error).
- Status: done

### [2026-12-16] Progress #358: Kembalikan ketebalan font ke kondisi sebelum laporan harian

- Context: Pengguna meminta ketebalan dan style font dikembalikan persis seperti sebelum prompt laporan harian (commit 5575da4), sambil mempertahankan semua perbaikan layout lainnya.
- Changes: styles.css mengembalikan body letter-spacing ke -0.004em (menghapus font-smoothing dan aturan font-weight tambahan pada h1/h2/kartu/tag) serta mengembalikan judul navbar subhalaman mobile ke font-weight 500 dan letter-spacing 0.
- Verification: node css_check.js (depth 0, bad []), git diff --check styles.css bersih, dan node scratch/ui-polish-check.js lulus di 360/375/390/414/1440 px (titleWeight 500, semua navbar mobile fixed 61px, hasCream false, overflowX false, 0 error).
- Status: done

### [2026-12-16] Progress #359: Pastikan font kembali ke pre-report dan pertahankan navbar fixed serta panah transparan

- Context: File styles.css sempat tertimpa buffer lama saat commit 2c5c54f sehingga bobot font 700, selector navbar sticky, dan panah kiri putih muncul kembali.
- Changes: styles.css mengembalikan body letter-spacing -0.004em dan judul navbar mobile font-weight 500 tanpa aturan bobot tambahan, sekaligus memastikan selector spesifisitas tinggi navbar mobile fixed (Site Plan, Fasilitas, Surat Cinta, Detail Unit, Katalog Unit) dan seluruh panah carousel transparan tetap aktif.
- Verification: node css_check.js (depth 0, bad []), git diff --check styles.css bersih, node scratch/ui-polish-check.js lulus (360/375/390/414/1440 px, titleWeight 500, semua navbar mobile fixed 61px, hasCream false, overflowX false), dan node scratch/carousel-arrows-check.js lulus (360/390/1440 px, semua panah transparan, 0 error).
- Status: done

### [2026-12-16] Progress #360: Pairing font Crimson Pro + Commissioner dan tema neutral

- Context: Pengguna meminta pairing font Crimson Pro + Commissioner (kecuali wordmark THE PARK TOWNHOUSE yang tetap Cormorant Garamond), penyesuaian ukuran dan ketebalan, serta tema neutral.
- Changes: index.html dan styles.css memuat Google Fonts Crimson Pro dan Commissioner. styles.css mendefinisikan --font-display (Crimson Pro) untuk judul/heading editorial dengan weight 600 dan skala clamp yang proporsional, --font-sans (Commissioner) untuk body/kontrol/label dengan weight 400/500/600, mempertahankan --font-brand (Cormorant Garamond) khusus wordmark, serta menerapkan token dan permukaan tema neutral (#ffffff, #f5f5f5, border #e5e5e5, teks #171717/#525252) dengan aksen forest green dan gold.
- Verification: node css_check.js (depth 0, bad []), git diff --check styles.css bersih, dan node scratch/crimson-commissioner-check.js lulus di 360/375/390/414/1440 px (body Commissioner, heading Crimson Pro 600, wordmark Cormorant Garamond, background putih neutral, overflowX false, 0 error).
- Status: done

### [2026-12-16] Progress #361: Tampilan lebih simple, skala font seimbang, dan frame unit detail digabung

- Context: Pengguna meminta tampilan tidak seperti WordPress, lebih ringkas dan tidak banyak tulisan di semua halaman, ukuran font seimbang, serta seluruh `.unit-detail-section-card` di halaman detail unit digabung dalam satu frame.
- Changes: `app.js` menonaktifkan injeksi `mountSoftSellFrames` dan `mountLoveLetterPosters`. `index.html` meringkas teks subjudul/deskripsi di semua halaman, menggabung seluruh blok detail unit ke dalam satu `#unitDetailUnifiedCard.unit-detail-section-card` dengan `.unit-detail-section-item`, serta memperbarui versi query aset. `styles.css` menghilangkan bayangan dan tumpukan kartu berat, menyeimbangkan skala font (body 14px, heading 20-28px, tag >= 11.5px), dan memisahkan item detail unit dengan garis tipis.
- Verification: `node --check app.js`, `node css_check.js` (depth 0, bad []), dan `node scratch/simple-unified-check.js` lulus di 360/375/390/414/1440 px (0 error, overflow false, 1 `.unit-detail-section-card` terpadu, `softSellCount: 0`).
- Status: done

### [2026-12-16] Progress #362: Kembalikan logo bank pada .bank-badges-wrap

- Context: `.bank-badges-wrap` hanya menampilkan chip teks polos alih-alih logo resmi masing-masing bank.
- Changes: `index.html` mengembalikan 6 `<span class="bank-chip bank-chip-logo">` dengan `<img>` ke `assets/banks/` (`mandiri.svg`, `bca.svg`, `bri.svg`, `bni.png`, `btn-syariah.png`, `bsi.svg`). `styles.css` memastikan latar `#ffffff`, border `#e5e5e5`, dan tinggi logo proporsional pada `.bank-badges-wrap .bank-chip.bank-chip-logo`.
- Verification: `node css_check.js` (`depth: 0, bad: []`) dan verifikasi Playwright di `390px` memastikan 6 logo bank termuat (`complete: true`, `naturalWidth > 0`), latar `rgb(255, 255, 255)`, dan `overflow: false`.
- Status: done

### [2026-12-16] Progress #363: Filter FAQ 3 kategori, hapus social-links-grid, tampilkan kunjungan Beranda, dan haluskan shine bottom bar

- Context: Pengguna meminta kategori "Semua Pertanyaan" di `.faq-category-pills` dihapus, `.social-links-grid` dihapus, Beranda menampilkan statistik kunjungan user yang tersimpan di database cache pengunjung dan terlihat di admin, serta shine bottom bar lebih halus.
- Changes: `index.html` menghapus tombol "Semua Pertanyaan" (menyisakan Legalitas aktif default, Pembayaran, Fasilitas), menghapus `.social-links-grid`, dan memasang `#berandaVisitStrip` (`#berandaVisitTotal`, `#berandaVisitUnique`) di `#panelBeranda` yang terhubung ke `/api/visits`, `visitor_cache`, `site_visits`, dan tab Kunjungan Situs admin. `app.js` menginisialisasi `filterFaqCategory('legalitas', ...)` saat `DOMContentLoaded` dan membersihkan baris placeholder yang sempat tersisip di baris 11554. `styles.css` menghaluskan `.landing-bottom-bar::before` shine, transisi tab, dan glow ikon aktif serta menata `.beranda-visit-strip` dengan tema neutral.
- Verification: `node --check app.js`, `node --check server.js`, `node --check admin.js`, `node css_check.js` (`depth: 0, bad: []`), dan Playwright di `390px` lulus (`faqBtns: ["Legalitas","Pembayaran","Fasilitas"]`, `visibleFaqCats` hanya `legalitas`, `socialLinksGridCount: 0`, `visitTotal: 116`, `visitUnique: 116`, `pageOverflow: false`).
- Status: done
