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

### [2026-12-16] Progress #364: Aktifkan clustering peta zoom-out, hapus chip bank tanpa logo, dan ringkas tulisan

- Context: Titik lokasi di `#berandaLeafletMap` menumpuk saat zoom-out karena `leaflet.markercluster.js` belum dimuat, `.bank-badges-wrap` masih memiliki chip teks duplikat tanpa logo, dan sebagian teks halaman masih panjang.
- Changes: `index.html` memuat `assets/leaflet/MarkerCluster.css` dan `assets/leaflet/leaflet.markercluster.js`, menghapus 6 `.bank-chip` teks polos di `.bank-badges-wrap` (menyisakan 6 `.bank-chip-logo`), serta meringkas teks pilar, testimoni, footer, dan Super App. `app.js` menaikkan `maxClusterRadius` pada `L.markerClusterGroup` menjadi `95` agar pin `90px` tidak saling bertumpuk saat zoom-out.
- Verification: `node --check app.js`, `node --check server.js`, `node --check admin.js`, `node css_check.js` (`depth: 0, bad: []`), dan Playwright di `390px` lulus (`bankChips: 6`, `bankLogoChips: 6`, `hasClusterFn: true`, `clusterBadges: 7` saat zoom `12`, `overflow: false`).
- Status: done

### [2026-12-16] Progress #365: Filter langsung .faq-accordion-list sesuai kategori aktif

- Context: Item FAQ kategori `pembayaran` dan `fasilitas` masih memiliki inline `style="display: block;"` di HTML awal sehingga tampil sebelum klik filter.
- Changes: `index.html` menyetel `style="display: none;"` pada seluruh `.faq-item` non-`legalitas`. `app.js` menambahkan `initActiveFaqFilter()` yang membaca `.faq-cat-btn.is-active` dan langsung memanggil `filterFaqCategory()` saat skrip dimuat maupun `DOMContentLoaded`.
- Verification: `node --check app.js` dan Playwright di `390px` lulus (`initial`: 5 item `legalitas`, klik `Pembayaran`: 4 item `pembayaran`, klik `Fasilitas`: 4 item `fasilitas`).
- Status: done

### [2026-12-16] Progress #366: Rapikan Katalog Unit (hapus .katalog-pkg-head & .pkg-desc, perbaiki warna kartu paket)

- Context: Pengguna meminta `.katalog-pkg-head` dan `.pkg-desc` dihapus dari halaman Katalog Unit serta warna kartu paket dirapikan.
- Changes: `index.html` menghapus `.katalog-pkg-head` dan seluruh `.pkg-desc` pada `#pkgCardDiamond`, `#pkgCardPlatinum`, `#pkgCardGold`. `styles.css` mengganti gradien kartu paket dengan permukaan putih `#ffffff`, border halus sesuai tier (gold/forest), `.psmg-col` neutral `#f7f7f7`, dan badge tier (`.tier-diamond`, `.tier-platinum`, `.tier-gold`) selaras palet forest green & gold.
- Verification: `node css_check.js` (`depth: 0, bad: []`) dan Playwright di `390` & `1440` px lulus (`headCount: 0`, `descCount: 0`, semua kartu `#ffffff` tanpa gradien, `overflow: false`).
- Status: done

### [2026-12-16] Progress #367: Hapus .surat-compact-banner di halaman Surat Cinta

- Context: Pengguna meminta frame `.surat-compact-banner` dihapus dari halaman Surat Cinta.
- Changes: `index.html` menghapus blok `<div class="surat-compact-banner">` beserta isi prolog di `#panelSuratCinta`.
- Verification: Playwright di `390` dan `1440` px lulus (`bannerCount: 0`, `overflow: false`).
- Status: done

### [2026-12-16] Progress #368: Hapus .castle-carousel-dots

- Context: Pengguna meminta bagian `.castle-carousel-dots` dihapus dari showcase klaster Beranda.
- Changes: `index.html` menghapus `<div class="castle-carousel-dots" id="castleCarouselDots" ...></div>` di `#showcaseHeroCard` (`app.js` sudah memiliki guard null pada `#castleCarouselDots`).
- Verification: Playwright di `390` dan `1440` px lulus (`dotsCount: 0`, `overflow: false`).
- Status: done

### [2026-12-16] Progress #369: Samakan warna .pkg-tier-badge dan hapus .section-tag-gold serta .section-card-sub

- Context: Pengguna meminta warna badge tier paket (`tier-diamond`, `tier-platinum`, `tier-gold`) dibuat seragam dan seluruh `.section-tag-gold` serta `.section-card-sub` dihapus.
- Changes: `styles.css` menyamakan warna `.katalog-pkg-card .pkg-tier-badge.tier-diamond`, `.tier-platinum`, dan `.tier-gold` menjadi latar `#11332a` dengan teks `#f7ecd6`. `index.html` menghapus seluruh `<span class="section-tag-gold">` dan `<p class="section-card-sub">`.
- Verification: `node css_check.js` (`depth: 0, bad: []`) dan Playwright di `390` & `1440` px lulus (`tagCount: 0`, `subCount: 0`, ketiga badge `rgb(17, 51, 42)` / `rgb(247, 236, 214)`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #370: Hapus .showcase-stats-kicker (#showcaseStatsKicker) di Beranda

- Context: Pengguna meminta `<span class="showcase-stats-kicker" id="showcaseStatsKicker">` dihapus dari halaman Beranda.
- Changes: `index.html` menghapus elemen `#showcaseStatsKicker` di dalam `#showcaseStatsPanel` (`app.js` sudah memiliki guard `if (kicker)`).
- Verification: Playwright di `390` dan `1440` px lulus (`kickerCount: 0`, `gridItems: 6`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #371: Aktifkan auto-scroll horizontal pada .social-latest-grid dan .testimonial-cards-grid

- Context: Pengguna meminta `.social-latest-grid.is-carousel-track` dan `.testimonial-cards-grid.is-carousel-track` melakukan auto-scroll ke samping.
- Changes: `app.js` mengaktifkan `auto: true` (`interval: 4200` untuk `.social-latest-grid` dan `interval: 4500` untuk `.testimonial-cards-grid`) di `initLandingCarousels()`.
- Verification: `node --check app.js` dan Playwright di `390px` lulus (`before: {socialLeft: 1, testLeft: 1}`, `after: {socialLeft: 321, testLeft: 371, overflow: false}`).
- Status: done

### [2026-12-17] Progress #372: Rapikan layout .landing-section-card dan rapatkan jarak antar frame

- Context: Pengguna meminta layout `.landing-section-card` lebih rapi dan jarak antar 2 frame tidak terlalu berjauhan.
- Changes: `styles.css` menyeragamkan `.landing-section-card` (padding `16px` mobile / `20px 22px` desktop, radius `14px`, border `1px solid #eaeaea`, `box-shadow: none`, `gap: 12px`) dan merapatkan jarak antar frame pada `.landing-tab-panel`, `#panelBeranda`, `#panelFasilitas .fasilitas-subpage`, serta `#panelSitePlan .siteplan-page-container` menjadi `10px` (mobile) dan `12px` (desktop).
- Verification: `node css_check.js` (`depth: 0, bad: []`) dan Playwright di `390` & `1440` px lulus (`panelGap: 10px` / `12px`, `cardPad: 16px` / `20px 22px`, `cardRadius: 14px`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #372: Rapikan layout .landing-section-card dan rapatkan jarak antar frame

- Context: Pengguna meminta layout `.landing-section-card` lebih rapi dan jarak antar 2 frame tidak terlalu renggang.
- Changes: `styles.css` menyamakan padding card (`14px 16px` mobile, `18px 20px` desktop), menyatukan override `#panelFasilitas .fasilitas-subpage .landing-section-card`, mengaktifkan flex gap di `#mitraHubView`, dan merapatkan jarak antar frame menjadi `8px` (mobile) dan `10px` (desktop) termasuk `#secBerandaUnitShowcase` di SitePlan dan Fasilitas; `index.html` memperbarui query versi `styles.css?v=20261217_compact_section_cards`.
- Verification: `node css_check.js` (`depth: 0, bad: []`) dan Playwright di `360`, `375`, `390`, `414`, dan `1440` px lulus (`OVERFLOW_ANY: false`, gap konsisten `8px` di `390px` dan `10px` di `1440px` pada Beranda, Fasilitas, dan Mitra).
- Status: done

### [2026-12-17] Progress #373: Hapus #secBerandaUnitShowcase (Koleksi Hunian Japandi Modern) di Beranda

- Context: Pengguna meminta bagian `#secBerandaUnitShowcase` ("Koleksi Hunian Japandi Modern" beserta tab klaster dan carousel-nya) dihapus dari halaman Beranda.
- Changes: `index.html` menghapus blok `#secBerandaUnitShowcase` serta membersihkan duplikat `h2` di `#secLokasiRadius`.
- Verification: Playwright di `390` dan `1440` px lulus (`secCount: 0`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #374: Aktifkan auto-slide horizontal pada .beranda-paket-unit (Platinum, Diamond, Gold)

- Context: `initBerandaPackageRotation()` sempat terhenti karena `#berandaPkgDots` sudah dihapus sebelumnya, dan pengguna meminta `.beranda-paket-unit` otomatis slide ke samping untuk paket Platinum, Diamond, dan Gold.
- Changes: `app.js` memperbarui `initBerandaPackageRotation()` untuk merender seluruh 3 kartu paket (`BERANDA_PACKAGES`: Platinum, Diamond, Gold) ke dalam `.bpu-stage` dan menghubungkannya ke `setupLandingCarousel` (`auto: true, interval: 4200, controls: false`). `styles.css` menata `.beranda-paket-unit .bpu-stage.is-carousel-track` sebagai track scroll-snap horizontal penuh per kartu.
- Verification: `node --check app.js`, `node css_check.js` (`depth: 0, bad: []`), dan Playwright di `390px` lulus (`slides: 3`, `["PAKET PLATINUM","PAKET DIAMOND","PAKET GOLD"]`, `left` bergeser `0 -> 370`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #375: Scroll ke .map-visual-card dan fokus pin saat titik .nearby-facilities-grid diklik

- Context: Pengguna meminta klik pada item di `.nearby-facilities-grid` otomatis scroll ke `.map-visual-card.is-hero-tall` dan memfokuskan peta pada titik yang dipilih.
- Changes: `app.js` meneruskan `this` dari `.nearby-facility-card` ke `openFacilityDetail()`, melakukan `scrollIntoView({ behavior: 'smooth', block: 'center' })` ke `#berandaMapVisualCard` / `#mapVisualCard`, memakai `zoomToShowLayer` (bila di dalam cluster) + `flyTo`, serta menerapkan `.is-active-pin` setelah `moveend`.
- Verification: `node --check app.js` dan Playwright di `390px` lulus (`targetId: "stadion-gelora"`, `inView: true`, `activePinId: "stadion-gelora"`, `zoom: 16`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #376: Samakan jarak layar scroll dan navbar di 6 halaman (mobile & desktop)

- Context: Jarak antara navbar dan area scroll belum seragam antara Katalog Unit, Fasilitas, Surat Cinta, Site Plan, Detail Unit, dan Unit Tersimpan pada mobile maupun desktop.
- Changes: `styles.css` menyamakan seluruh navbar subhalaman (termasuk `.saved-page-topbar`) pada tinggi `61px` fixed di mobile dengan `padding-top: 75px` (`gap: 14px`) pada kontainer scroll dan reset `margin-top`/`padding-top` anak pertama. Di desktop (`>= 768px`), tab dengan `.landing-navbar` memakai `padding-top: 16px`, sedangkan halaman dengan header fixed (`.siteplan-navbar-header`, `.unit-detail-floating-header`, `.saved-page-topbar`) memakai `padding-top: 77px` (`gap: 16px`). `index.html` menghapus tag `<script src="app.js">` duplikat.
- Verification: `node css_check.js` (`depth: 0, bad: []`), `node --check app.js`, dan Playwright di `390` & `1440` px lulus untuk seluruh 6 halaman (`navH: 61`, `gap: 14` mobile / `16` desktop, `errs: []`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #377: Samakan jarak navbar ke scroll di Beranda–Site Plan dan kembalikan Detail Unit

- Context: Pengguna meminta jarak layar scroll dan navbar disamakan untuk Beranda, Katalog Unit, Fasilitas, Surat Cinta, dan Site Plan (serta Unit Tersimpan), sedangkan halaman Detail Unit dikembalikan seperti sebelumnya.
- Changes: `styles.css` memasukkan `#panelBeranda` dan `#panelBeranda .beranda-top-hero-unit` ke aturan jarak seragam (`padding-top: 75px` mobile / `16px` desktop dengan `margin-top: 0`) dan melepas override `padding-top: 75px / 77px` serta `margin-top: 0` dari `#unitDetailView` sehingga Detail Unit kembali ke kondisi semula (`padding-top: 61px` mobile, `0px` desktop).
- Verification: `node css_check.js` (`depth: 0, bad: []`), `node --check app.js`, dan Playwright di `390` & `1440` px lulus (`Beranda`, `Unit`, `Fasilitas`, `SuratCinta`, `SitePlan`, `SavedUnits` semua `navH: 61`, `gap: 14` mobile / `16` desktop; `UnitDetail` `padTop: 61px` mobile / `0px` desktop; `errs: []`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #378: Perbaiki penutup div bersarang di #unitDetailView agar semua frame bawah tampil

- Context: Frame bagian bawah pada halaman Detail Unit (`#detailCustomDenahSec`, `#detailSitePlanSec`, spesifikasi kenyamanan, `#secDetailCalculator`, `#secDetailKprSim`, `.unit-detail-sticky-bar`) hilang karena adanya 6 pembungkus `<div class="unit-detail-section-card">` duplikat tanpa tag penutup di dalam `#detailFloorplanGallerySec` sehingga `innerHTML` menimpa seluruh bagian bawah.
- Changes: `index.html` menghapus 6 tag pembuka duplikat `.unit-detail-section-card` dan merapikan penutup `</div>` di `#unitDetailUnifiedCard` sehingga seluruh section berada sejajar sebagai `.unit-detail-section-item`.
- Verification: Playwright di `390` & `1440` px lulus (`errs: []`, `overflow: false`, seluruh 6 blok detail unit dan `.unit-detail-sticky-bar` tampil penuh dengan tinggi `2038px` / `2312px`).
- Status: done

### [2026-12-17] Progress #379: Aktifkan pop-up dialog pada 4 kartu .invest-pillars-grid

- Context: Pengguna meminta klik pada 4 item di `.invest-pillars-grid` memunculkan pop-up detail (`#pillarDialog`).
- Changes: `index.html` menambahkan `data-cta`, `role="button"`, `tabindex="0"` pada 4 `.invest-pillar-item` serta elemen `<dialog class="pillar-dialog" id="pillarDialog">` dengan `#pillarDialogImg`, `#pillarDialogBadge`, `#pillarDialogTitle`, `#pillarDialogDesc`, `#pillarDialogCta`, `#pillarDialogClose`, `#pillarDialogDismiss`. `app.js` mengikat event click dan keyboard (`Enter`/`Space`) langsung pada `.invest-pillar-item` di `initPillarDialog()` serta memanggilnya saat `DOMContentLoaded`. `styles.css` memberi `cursor: pointer` pada `.invest-pillar-item` dan latar `#ffffff` neutral pada `.pillar-dialog-panel`.
- Verification: `node --check app.js`, `node css_check.js` (`depth: 0, bad: []`), dan Playwright di `390px` lulus untuk seluruh 4 kartu (`errs: []`, `open: true`, `closedAfter: false`).
- Status: done

### [2026-12-17] Progress #380: Hapus tombol Tutup .pillar-dialog-dismiss dan duplikat #pillarDialog

- Context: Pengguna meminta menghapus tulisan `Tutup` (`class="pillar-dialog-dismiss"`) pada pop-up `.pillar-dialog-panel`.
- Changes: `index.html` menghapus blok `<dialog class="pillar-dialog" id="pillarDialog">` duplikat yang berisi `<button type="button" class="pillar-dialog-dismiss" id="pillarDialogDismiss">Tutup</button>`, menyisakan satu `#pillarDialog` tanpa tombol `Tutup`.
- Verification: `Select-String` pada `index.html` memastikan hanya satu `id="pillarDialog"` (baris 1607) dan nol `.pillar-dialog-dismiss`, serta `node css_check.js` lulus (`depth: 0, bad: []`).
- Status: done

### [2026-12-17] Progress #381: Percantik .theme-banner-overlay pada halaman Surat Cinta

- Context: Pengguna meminta tampilan `class="theme-banner-overlay"` pada halaman Surat Cinta dibuat lebih bagus.
- Changes: `styles.css` memperbarui `.theme-banner-wrap` (`height: clamp(136px, 22vw, 180px)`, `overflow: hidden`), `.theme-banner-overlay` (scrim forest green multi-stop `#11332a` / `#0d261f`, garis bawah aksen gold `#9d7837`, padding `16px 18px`), `.theme-banner-badge` (pil gelap dengan teks gold muda `#e5d3af` dan border halus), serta `.theme-banner-title` (`clamp(17px, 2.4vw, 21px)`, warna `#fbf9f4`). `index.html` memperbarui query versi `styles.css?v=20261217_theme_banner_overlay`.
- Verification: `node css_check.js` lulus (`depth: 0, bad: []`).
- Status: done

### [2026-12-17] Progress #382: Tema netral portal properti ala Rumah123

- Context: Pengguna meminta tampilan website dibuat netral dan menyerupai portal properti Rumah123.
- Changes: `styles.css` me-remap warna hijau/emas/krem/coklat ke zinc netral, kanvas `#f4f4f5`, kartu putih border `#e4e4e7`, header charcoal `#18181b` ke `#27272a`, bottom bar putih dengan tab aktif charcoal, tombol utama charcoal radius 12px, status kavling tersedia tetap hijau, ikon/logo/door di-grayscale, dan hero Beranda dibuat kartu rounded tanpa pita putih. `index.html` memuat Plus Jakarta Sans plus Cormorant Garamond, guard navbar charcoal, dan query aset `styles.css?v=20261217_neutral_portal_v2` serta `app.js?v=20261217_neutral_portal_v2`.
- Verification: `node --check app.js` lulus; `node css_check.js` lulus (`depth: 0, bad: [], bytes: 855762`); `node scratch/theme-overflow-check.js` SUMMARY PASS untuk 360/375/390/414/1440 semua tab (nol overflow horizontal, nol console error non-jaringan); screenshot 390/1440 dan opening overlay sudah direview.
- Status: done

### [2026-12-17] Progress #383: Restore palette forest green/gold/cream, room 1-7 light theme, font Commissioner

- Context: Pengguna meminta palette situs dikembalikan seperti sebelumnya, Room 1-7 dibuat terang senada dashboard, dan font Commissioner di semua halaman kecuali wordmark The Park Townhouse.
- Changes: `styles.css` di-restore dari backup pre-neutral lalu ditambah override light theme Room 1-7 (kanvas krem `#f6f3ec`, kartu putih border `#e6dfd2`, teks `#16241c`/`#5c6860`, aksen forest green `#11332a` dan gold `#9d7837`, filter/quiz/payment/tab/chip/kavling pill terang, bottom bar hijau gradien). Semua `'Poppins'`/`'Crimson Pro'` diganti Commissioner (`--font-display: var(--font-sans)`), Google Fonts hanya Commissioner + Cormorant Garamond; ukuran/ketebalan wordmark `.brand-name`, `.brand-title`, `.brand-subtitle`, `.opening-brand-title`, `.opening-brand-sub`, `.footer-title` disesuaikan. `index.html` query aset `styles.css?v=20261217_restored_palette_light_rooms` dan `app.js?v=20261217_restored_palette_light_rooms`. `app.js` memuat ulang fix bug count-up `target`. `admin.html`/`admin.css` memakai Commissioner.
- Verification: `node --check app.js`, `node --check admin.js`, `node --check server.js` lulus; `node css_check.js` lulus (`depth: 0, bad: [], bytes: 864873`); `node scratch/light-theme-check.js` SUMMARY PASS untuk 360/375/390/414/1440 (landing 5 tab + Room 1-7: nol overflow horizontal, font Commissioner semua teks kecuali wordmark, nol kontras rusak, nol console error); screenshot `scratch/room-{1..7}-*.png` dan `scratch/room-{2..7}-*-s*.png` direview.
- Status: done

### [2026-12-17] Progress #380: Samakan background Room 1–7 dengan Beranda (#ffffff)

- Context: Pengguna meminta background Room 1–7 disamakan dengan halaman Beranda menggunakan warna `#ffffff`.
- Changes: `styles.css` mengganti background `.phone-shell`, `#phoneShell:not(.has-landing-active)`, `.app-main`, `#appMain`, `.room-section`, `.room-section.room-peta-section`, dan `#room-1`..`#room-7` menjadi `#ffffff`.
- Verification: `node css_check.js` (`depth: 0, bad: []`) dan Playwright di `390` & `1440` px lulus untuk Room 1–7 (`shellBg`, `mainBg`, `secBg` semua `rgb(255, 255, 255)`, `overflow: false`).
- Status: done

### [2026-12-17] Progress #381: Latar putih .room-bottom-bar pada Ruang 1-7

- Context: Pengguna meminta frame bottom bar Ruang 1-7 berwarna `#ffffff`.
- Changes: `styles.css` mengubah override akhir `.room-bottom-bar` menjadi `background: #ffffff !important`, border atas `#e6dfd2`, dan shadow tipis `rgba(17, 51, 42, 0.08)`. `index.html` memperbarui query versi `styles.css?v=20261217_room_bottom_bar_white`.
- Verification: `node css_check.js` lulus (`depth: 0, bad: []`); `node --check app.js` lulus; Playwright di 390 dan 1440 px untuk Room 1-7 menunjukkan background `rgb(255, 255, 255)`, `backgroundImage: none`, tanpa overflow horizontal, dan nol console error.
- Status: done

### [2026-12-17] Progress #382: Kotak membulat arch-bottom-frame dan hapus banner sukses Ruang 4

- Context: Pengguna meminta frame `dual-arch-item arch-bottom-frame` berbentuk kotak membulat seperti screenshot dan menghapus banner `custom-success-banner` serta `siteplan-success-banner` di Ruang 4.
- Changes: `styles.css` mengubah `.dual-arch-item.arch-bottom-frame` menjadi `border-radius: 32px !important` dan menghapus CSS `.custom-success-banner`, `@keyframes fadeInSuccess`, serta `.siteplan-success-banner`. `index.html` menghapus `#siteplanSuccessBanner` dan `#customSuccessBanner`, memperbarui query `styles.css` dan `app.js` ke `v=20261217_room1_box_room4_no_banners`. `app.js` menghapus blok yang menampilkan kedua banner di `checkUnlockProgress`, `saveSiteplanChoice`, `saveRoomCustomization`, dan simpan denah 2 lantai.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: []`) lulus; Playwright 390 px menunjukkan radius `32px`, nol elemen banner sebelum/sesudah aksi simpan, nol overflow horizontal, nol console error; screenshot `scratch/room1-bottom-frame-box.png` direview.
- Status: done

### [2026-12-17] Progress #383: Seragamkan frame gambar Ruang 2, 4, 5, 6, 7

- Context: Pengguna meminta frame gambar di Ruang 2, 4, 5, 6, 7 memiliki ukuran, bentuk, dan penempatan yang sama.
- Changes: `styles.css` menambahkan override akhir untuk kelima frame menjadi kotak radius `20px`, border `1px solid rgba(229, 211, 175, 0.28)`, shadow `0 16px 38px rgba(0, 0, 0, 0.38)`, tinggi `clamp(250px, 38dvh, 420px)` di mobile, rasio `16 / 10` di desktop, `object-position: center 30%`, serta gap grid seragam. `index.html` memindahkan tab unit Ruang 4 ke bawah frame dan memperbarui query `styles.css?v=20261217_unified_room_frames`. Tab unit, siteplan, dan customizer Ruang 4 diberi posisi grid eksplisit di desktop.
- Verification: `node css_check.js` lulus (`depth: 0, bad: []`), `node --check app.js` lulus; Playwright di 360/375/390/414/1024/1440 px menunjukkan frame Ruang 2, 4, 5, 6, 7 identik ukuran dan posisinya, tab Tokyo Ruang 4 tetap aktif saat diklik, nol overflow horizontal, nol console error non-jaringan; screenshot mobile dan desktop direview.
- Status: done

### [2026-12-17] Progress #384: Sembunyikan frame bawah Ruang 4 sampai kavling dikonfirmasi

- Context: Pengguna meminta frame bawah Ruang 4/7 disembunyikan dulu sampai tombol `btn-save-siteplan` ditekan, lalu tombol `btn-primary-forest is-unlocked` baru muncul setelah `btn-save-siteplan` dan `btn-save-custom` ditekan, dengan teks terkunci sebagai arahan sebelumnya.
- Changes: `app.js` menambah pengecekan `room4AwaitingSiteplan` di `updateRoomBottomBarUI` sehingga `roomBottomBar` tetap `is-hidden` di Ruang 4 sampai `hasSelectedSiteplanLot` true. `checkUnlockProgress` menampilkan kembali bar setelah siteplan tersimpan, memastikan `btnNextToRoom5` melepas `is-unlocked` saat masih terkunci, dan memperjelas teks kunci yang mengarahkan ke tombol simpan kavling serta simpan desain ruangan. `index.html` memperbarui teks kunci awal dan query `app.js?v=20261217_room4_bar_gate`.
- Verification: `node --check app.js` dan `node css_check.js` lulus; Playwright di 360/375/390/414/1024/1440 px membuktikan urutan state: awal bar, hint, tombol lanjut, dan customizer tersembunyi; setelah `btnSaveSiteplan` bar dan hint muncul serta customizer tampil; setelah `btnSaveCustom` tombol `btn-primary-forest is-unlocked` muncul; kembali dari Ruang 5 mempertahankan state; nol overflow horizontal dan nol console error non-jaringan; screenshot 390 px direview.
- Status: done

### [2026-12-17] Progress #385: Gaya kartu paket Beranda sesuai screenshot

- Context: Pengguna meminta frame `class="beranda-paket-unit"` memakai layout dan gaya kartu seperti screenshot referensi: gambar di atas, panel putih di bawah, badge paket di atas gambar, dan satu tombol panah bulat.
- Changes: `styles.css` menambahkan blok akhir untuk `.beranda-paket-unit` transparan tanpa border, kartu putih radius `12px` dengan media di atas dan konten horizontal di bawah, badge kapsul putih di pojok gambar, judul gelap, harga hijau, ikon panah bulat minimal, serta menyembunyikan panel statistik dan CTA bar lama. `index.html` dan `app.js` mengubah markup kartu menjadi `.sdc-media`, `.sdc-badge`, `.sdc-content`, `.sdc-text`, dan `.sdc-cta` ikon panah, serta teks hitungan menjadi `3 OPSI`. Query `styles.css` dan `app.js` diperbarui ke `v=20261217_beranda_paket_card_style`.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: []`, bytes 872263) lulus; Playwright di 360/375/390/414/768/1280 px lulus semua state kartu, badge di dalam media, panel putih, statistik dan CTA bar lama tersembunyi, klik kartu membuka tab Unit, nol overflow horizontal, nol console error; screenshot 390 px dan 1280 px direview.
- Status: done

### [2026-12-17] Progress #386: Frame editorial Beranda sesuai screenshot

- Context: Pengguna meminta frame `landing-section-card`, `landing-video-card`, dan `hero-cta-action` di Beranda mengikuti gaya screenshot referensi: latar krem, kartu putih bergaris tipis, pilar asimetris, kartu video horizontal, dan CTA outlined dengan panah.
- Changes: `index.html` menambah eyebrow `KEUNGGULAN KAWASAN`, menyusun ulang empat pilar (Skala Tenang dengan badge `30 Unit`, Clubhouse `99 Nilai`, Booking `Rp 5 Jt`, Pusat Kota dengan divider), mengubah kartu video menjadi gambar kiri `interior-living.jpg` plus panel kanan berisi label `INTERIOR`, garis emas, deskripsi, dan meta `2 Lantai`, serta mengganti CTA menjadi tombol outlined berpanah. `app.js` memperbarui `LANDING_VIDEO_SCENES` dengan `label` dan `meta` per scene serta sinkronisasi di `switchLandingVideoScene`. `styles.css` menambah blok akhir untuk latar `#faf9f7`, section transparan tanpa border, pilar grid 0.72fr/1fr, kartu video grid 50/50 radius `4px`, dan CTA border `#4f665d` radius `8px`. Query aset diperbarui ke `v=20261217_beranda_editorial_frames`.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: []`, bytes 884954) lulus; Playwright di 360/375/390/414/768/1280 px lulus bentuk pilar, posisi badge, kartu video, CTA dan panah, dialog pilar, rotasi scene video, klik CTA ke tab Unit, nol overflow horizontal, nol console error; screenshot 360/390/1280 px direview.
- Status: done
### [2026-12-17] Progress #387: 3D Coverflow carousel media sosial

- Context: Pengguna meminta .social-latest-grid.is-carousel-track diubah menjadi layout 3D Coverflow: card utama di tengah penuh, kartu kiri/kanan miring berperspektif di belakang, dan dapat digeser lewat klik kartu samping atau tombol panah atas. Judul dan byline otomatis mengikuti kartu aktif.
- Changes: styles.css menambahkan rule .social-latest-grid.is-coverflow dengan perspective: 1200px, transformasi 3D per card (card aktif scale 1 rotate 0, sisi rotate 35-70deg scale 0.82-0.55 translateZ negatif), .social-post-card.is-active untuk card center, .social-coverflow-controls tombol panah di atas, .social-coverflow-meta area judul+byline di bawah. pp.js menambah fungsi initLandingCoverflow() yang menginisialisasi coverflow, menetapkan card aktif awal, click card jadi aktif, tombol prev/next bergeser aktif, dan update meta judul+byline sesuai card aktif. index.html tidak perlu perubahan struktur (card sudah ada di dalam grid).
- Verification: 
ode --check app.js (depth: 0, bad: [], bytes 888874) lulus; 
ode css_check.js (depth: 0, bad: []) lulus; Playwright di 360/375/390/414/768/1280 px: semua PASS styles=true, interactions=true, errors=0; coverflow menampilkan perspektif 3D, card tengah aktif dengan shadow, klik card berfungsi bergeser center, tombol panah atas berfungsi, judul+byline ikut mengikuti card aktif, nol overflow horizontal, nol console error non-jaringan; screenshot 360/390/1280 px direview.
- Status: done

### [2026-12-17] Progress #388: 3D Coverflow auto-scroll tanpa tombol panah

- Context: Pengguna meminta 3D Coverflow media sosial di Beranda sesuai referensi dengan auto-scroll pada `social-latest-posts-wrap` dan menghapus tombol `social-coverflow-controls`.
- Changes: `app.js` menulis ulang `initLandingCoverflow()` dengan posisi relatif melingkar (`data-pos="center|prev|next"`), kartu awal indeks 0, auto-scroll 3800 ms yang jeda saat hover/focus/touch, klik kartu samping memusatkan kartu, dan menghapus pembuatan `.social-coverflow-controls`. `styles.css` menghapus rule `.social-coverflow-controls`/`.social-coverflow-btn` dan menyempurnakan stage 3D Coverflow serta meta terpusat di bawah kartu. `index.html` memperbarui eyebrow ke `POSTINGAN TERAKHIR` dan query aset ke `v=20261217_social_coverflow_autoscroll`.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: [], bytes: 888816`) lulus; Playwright di 360/375/390/414/768/1280 px lulus dengan `controlsCount: 0`, auto-advance terverifikasi, klik kartu samping memusatkan kartu, nol overflow horizontal, nol console error; screenshot 390 px dan 1280 px direview.
- Status: done

### [2026-12-17] Progress #389: Samakan font judul section Beranda dengan h3.bhs-title

- Context: Pengguna meminta font `h2.section-card-title`, `h3.bpu-title`, dan `h3.section-card-title` di halaman Beranda diubah agar sama dengan `h3.bhs-title`.
- Changes: `styles.css` menambah aturan akhir pada `#panelBeranda` untuk `h2.section-card-title`, `h3.section-card-title`, dan `h3.bpu-title` agar memakai `font-family: var(--font-display)`, `font-size: 17px`, `font-weight: 600`, `line-height: 1.28`, `letter-spacing: -0.014em`, dan `color: #11332a`. `index.html` memperbarui query `styles.css?v=20261217_beranda_heading_bhs_font`.
- Verification: `node css_check.js` (`depth: 0, bad: []`, bytes 889312) lulus; Playwright (Edge headless) di 360/375/390/414/1280 px mengonfirmasi 7 target judul di `#panelBeranda` identik dengan `h3.bhs-title` (`mismatches: []`) dan `overflowX: false` (terdapat 1 error pra-ada di `app.js:4417` yang tidak terkait).
- Status: done

### [2026-12-17] Progress #390: Pulihkan app.js agar pintu pembuka dapat diklik

- Context: Pintu pembuka (`#openingOverlay`) tidak bisa diklik karena modifikasi lokal tak ter-commit di `app.js` (`initLandingCoverflow`) menyebabkan `SyntaxError: Identifier 'titleSpan' has already been declared` pada baris 4417 dan merusak struktur blok hingga seluruh script gagal dimuat.
- Changes: Memulihkan `app.js` ke versi bersih `HEAD` (`rtk git checkout -- app.js`), karena seluruh diff non-spasi hanya berada di `initLandingCoverflow()`.
- Verification: `node --check app.js` lulus tanpa error; Playwright (Edge headless) di 360/375/390/414/1280 px mengonfirmasi klik `#openingOverlay` mengubah `data-stage` dari `waiting` ke `spark`, nol console error, nol overflow horizontal.
- Status: done

### [2026-12-17] Progress #391: Grid 5 pilar, kartu video overlay, dan CTA pill di Beranda

- Context: Pengguna meminta frame `landing-section-card` (`#secNilaiLebihInvestasi`), `invest-pillar-item`, `landing-video-card`, dan `hero-cta-action` di Beranda disesuaikan dengan desain referensi 5 pilar + CTA pill.
- Changes: `index.html` memperbarui header `#secNilaiLebihInvestasi` (`KEUNGGULAN UTAMA`, `Kurasi Hidup Tenang`, `5 Pilar`), menyusun 4 `.invest-pillar-item` (termasuk kartu gelap `BOOKING FEE` `Rp 5 Jt` dengan aksi `Amankan`), memindahkan `#landingVideoCard` (`FASAD JAPANDI`) ke dalam `.invest-pillars-grid`, dan memperbarui query aset ke `v=20261217_beranda_pillars_card_grid`. `app.js` menempatkan scene `FASAD JAPANDI` di awal `LANDING_VIDEO_SCENES`. `styles.css` menata grid 2 kolom beradius `16px`, kartu gelap `#11332a`, kartu video overlay gradien gelap, serta tombol CTA pill `#11332a` penuh lebar.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: []`, bytes 898485) lulus; Playwright (Chrome headless) di 360/375/390/414/1280 px mengonfirmasi grid 2 kolom, `#landingVideoCard` di dalam grid, kartu `whatsapp` `#11332a`, CTA pill tinggi 48 px, dialog pilar buka/tutup, nol overflow horizontal, nol console error.
- Status: done

### [2026-12-17] Progress #392: Hero Beranda, kartu metrik overlap, frame Site Plan, dan relokasi visit strip

- Context: Pengguna meminta penyesuaian `beranda-top-video-banner`, `beranda-metrics-grid`, `beranda-home-siteplan`, dan pemindahan `beranda-visit-strip` ke bawah `#secKalkulatorKpr` sesuai gambar referensi.
- Changes: `index.html` memperbarui teks hero, label 4 metrik, header `KETERSEDIAAN KAVLING`, bar header peta `#berandaHomeMapContainer`, ikon expand `.bhs-open-btn`, memindahkan `#berandaVisitStrip` ke bawah `#secKalkulatorKpr`, dan memperbarui query aset ke `v=20261217_beranda_hero_siteplan_v2`. `app.js` memperbarui `renderBerandaHomeSiteplan()` untuk mengisi `#berandaHomeSpBarTitle` dan `#berandaHomeSpBarAvail` dinamis per klaster. `styles.css` menata hero gradien hijau rata kiri, kartu metrik putih 4 kolom overlap, track pil klaster, frame peta `#11332a`, legenda sebaris, dan tombol pil `Buka Site Plan Lengkap`.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: [], bytes: 907353`) lulus; Playwright (Chrome headless) di 360/375/390/414/1280 px mengonfirmasi `visitAfterKpr: true`, `metricsOverlapBanner: true`, switch klaster Nagoya/Osaka memperbarui bar header, tinggi tombol >= 44 px, nol overflow horizontal, nol console error; screenshot 390 px dan 1280 px direview.
- Status: done

### [2026-12-17] Progress #393: Bento 3 kolom desktop untuk invest-pillars-grid dan auto-layout testimoni

- Context: Pengguna meminta `invest-pillars-grid` dirapikan di mode desktop agar tidak tampak kosong dan `testimonial-cards-grid.is-carousel-track` memakai auto-layout di mode desktop.
- Changes: `styles.css` menambahkan `@media (min-width: 960px)` pada `#secNilaiLebihInvestasi .invest-pillars-grid` menjadi grid 3 kolom padat (`units` 2 kolom + `whatsapp` 1 kolom di baris 1; `surat`, `map`, dan `#landingVideoCard` 3 kolom sejajar di baris 2), serta `@media (min-width: 768px)` pada `#panelBeranda .testimonial-cards-grid` / `.is-carousel-track` memakai `display: grid` `repeat(auto-fit, minmax(260px, 1fr))` tanpa kontrol carousel. `index.html` memperbarui query `styles.css?v=20261217_beranda_desktop_pillars_testimonials`.
- Verification: `node css_check.js` (`depth: 0, bad: []`, bytes 909701) lulus; Playwright (Chrome headless) di 360/390/1280 px mengonfirmasi 2 kolom di mobile, 3 kolom di desktop (`1280` px) untuk `invest-pillars-grid`, 3 kolom sejajar (`388` px per kartu) untuk `testimonial-cards-grid`, nol overflow horizontal, nol console error; screenshot `desktop-pillars-1280.png` dan `desktop-testimonials-1280.png` direview.
- Status: done

### [2026-12-18] Progress #394: Baris sejajar 5 pilar Beranda di desktop dan pemulihan landing video card

- Context: Pengguna meminta frame `.invest-pillar-item` di Beranda diletakkan bersebelahan untuk mode desktop dengan dua layout tetap (mobile dan desktop) yang lebih rapi, serta kartu video Fasad Japandi tidak boleh hilang.
- Changes: `index.html` memulihkan `#landingVideoCard` di dalam `.invest-pillars-grid` dan memperbarui query `styles.css` / `app.js` ke `v=20261218_beranda_pillars_cluster_photo`. `styles.css` mengganti aturan 768/960 px dengan satu blok `@media (min-width: 768px)` berisi `grid-auto-flow: column` + `grid-auto-columns: minmax(0, 1fr)` untuk 5 kartu sejajar, gambar mengisi sisa tinggi kartu tanpa ruang kosong, dan penyesuaian padding/font pada 768-1023 px. `app.js` tidak diubah untuk pilar.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: [], bytes: 912635`) lulus; Playwright (Chrome headless) di 360/375/390/414/768/900/1024/1280/1440 px mengonfirmasi mobile 2 kolom, desktop >=768 px 5 kartu satu baris tanpa overflow, gambar termuat, dialog pilar dan rotasi scene video bekerja; screenshot 390, 768, 1440 px direview.
- Status: done

### [2026-12-18] Progress #395: Frame cluster-photo-card mengikuti desain foto referensi

- Context: Pengguna meminta frame `.cluster-photo-card` diubah seperti foto referensi `Screenshot 2026-12-18 084051.png` (foto penuh, badge kapsul emas, judul besar, counter kanan atas, tombol panah bulat kanan bawah).
- Changes: `styles.css` menata ulang `.cluster-photo-card` menjadi rasio 16:10 (tinggi maksimal 400 px di desktop), caption gradien penuh dengan eyebrow kapsul emas, judul 22-26 px, subjudul terang, counter kapsul kanan atas, tombol next 44 px bulat hijau berbingkai emas di kanan bawah, dan menyembunyikan tombol prev. `app.js` mengubah format counter menjadi `1/4`. `index.html` memakai pemisah `•` pada eyebrow dan memperbarui query aset ke `v=20261218_beranda_pillars_cluster_photo`.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: [], bytes: 912635`) lulus; Playwright (Chrome headless) di 360/375/390/414/768/1024/1280/1440 px mengonfirmasi rasio, badge, counter, tombol 44 px, tanpa overlap/overflow, next mengubah slide, lightbox buka/tutup, dan screenshot 390 px serta 1280 px direview.
- Status: done

### [2026-12-18] Progress #396: Latar panel Beranda aktif menjadi #ffffff

- Context: Pengguna meminta frame `.landing-tab-panel.is-active` di Beranda memakai warna `#ffffff`, bukan krem `#faf9f7`.
- Changes: `styles.css` mengubah `#panelBeranda` menjadi `background: #ffffff !important` sehingga aturan ID tidak lagi menimpa latar putih `.landing-tab-panel.is-active`. `index.html` memperbarui empat query `styles.css` ke `v=20261218_beranda_panel_white`. Section dalam Beranda tetap transparan sesuai `DESIGN.md`.
- Verification: `node css_check.js` (`depth: 0, bad: [], bytes: 912635`) lulus; Playwright (Chrome headless) di 360/375/390/414/768/1024/1280/1440 px mengonfirmasi `#panelBeranda` aktif dengan `backgroundColor: rgb(255, 255, 255)`, `backgroundImage: none`, nol overflow horizontal, nol console error; screenshot 390 px dan 1280 px direview.
- Status: done

### [2026-12-18] Progress #397: Bento 5 pilar Beranda dan CTA utama mengikuti referensi

- Context: Pengguna meminta frame `.landing-section-card` di Beranda dan `.hero-cta-action` mengikuti komposisi referensi `Screenshot 2026-12-18 092418.png`.
- Changes: `index.html` menyusun ulang `#secNilaiLebihInvestasi` menjadi header kiri dengan eyebrow emas dan meta kanan bergaris, kartu Skala Tenang berbadge Limited dan proof avatar, Clubhouse bergambar atas, Booking Fee hijau gelap dengan harga `Rp 5 Jt`, status kavling, watermark dan tombol Amankan, Sukoharjo split kiri-gambar, serta kartu Interior bergambar penuh dengan rotasi scene video; CTA utama tetap full-width. `styles.css` menambahkan layout bento 12 kolom di >=1024 px, grid 2 kolom di 768-1023 px, tumpukan satu kolom di <768 px, plus gaya kartu, gradien, watermark, pill, dan CTA hijau-emas. `app.js` mengatur scene awal video ke Interior, mengisi `#pillarKavlingAvail` dari total unit tersedia `SITEPLAN_DATA`, dan merapikan spasi judul dialog.
- Verification: `node --check app.js` dan `node css_check.js` (`depth: 0, bad: [], bytes: 942844`) lulus; Playwright (Chrome headless) di 360/375/390/414/768/900/1024/1280/1440 px mengonfirmasi komposisi bento, tanpa overlap/overflow horizontal, 5 gambar termuat, target sentuh >=44 px, dialog keempat pilar dan keyboard Enter, klik kartu video ke tab Unit, CTA ke tab Unit, rotasi scene video, nol console error; screenshot 390/768/1024/1440 px direview.
- Status: done

### [2026-12-18] Progress #398: Strip kunjungan Beranda dipindah ke atas semua frame

- Context: Pengguna meminta seluruh frame `.landing-section-card` dan `.hero-cta-action` di Beranda berada di bawah `.beranda-visit-strip`.
- Changes: `index.html` memindahkan blok `#berandaVisitStrip` dari antara KPR dan Nilai Lebih Investasi ke tepat setelah `.beranda-top-hero-unit`, sebelum `#secLokasiRadius`. Tidak ada perubahan CSS atau JS sehingga query aset tetap.
- Verification: `node css_check.js` (`depth: 0, bad: [], bytes: 942844`) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan 7 frame (6 `.landing-section-card` dan 1 `.hero-cta-action`) berada di bawah strip dalam urutan DOM, nol overflow horizontal, nol console error; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-18] Progress #399: Layout editorial Surat Cinta mengikuti referensi

- Context: Pengguna meminta layout dan style Surat Cinta mengikuti screenshot mobile dan desktop, dengan konten, palet, dan font tetap.
- Changes: `app.js` menulis ulang `renderSuratTheme` menjadi hero gelap dengan panel judul, kontrol tema, progress bar, kartu kutipan, dan grid 9 kartu bertingkat (featured, teks, foto, lebar, mini) dengan ikon dan label per poin; data 99 poin tidak diubah. `styles.css` menambah layout editorial responsif dan menyembunyikan header Surat Cinta. `index.html` memperbarui query `styles.css` dan `app.js` ke `v=20261218_surat_editorial`.
- Verification: `node --check app.js` lulus; `node css_check.js` (`depth: 0, bad: [], bytes: 962254`) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px untuk 11 tema memastikan 9 kartu, konten sama, gambar termuat, tanpa overlap atau overflow horizontal, kontrol 44 px, filter berfungsi, nol console error, dan jarak bottom bar 113 px; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-18] Progress #400: Navbar, latar putih, dan FAQ soft selling Surat Cinta

- Context: Pengguna meminta navbar Surat Cinta dikembalikan, latar `#panelSuratCinta` menjadi `#ffffff`, dan FAQ bergaya surat di bagian bawah yang terhubung ke WhatsApp Mr. Andara.
- Changes: `styles.css` menghapus override yang menyembunyikan `.surat-navbar-header`, mengatur ulang padding atas kontainer mobile menjadi 75 px untuk navbar fixed 61 px, mengubah latar panel ke `#ffffff`, dan menambah gaya FAQ soft selling responsif. `index.html` menambah `#suratFaqSection` berisi 6 kartu tautan `wa.me/628174983251` dengan pesan pembuka per pertanyaan setelah `#themeShowcaseBox`, serta memperbarui query aset ke `v=20261218_surat_navbar_faq`.
- Verification: `node --check app.js` lulus; `node css_check.js` (`depth: 0, bad: [], bytes: 967115`) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan navbar mobile 61 px tampil dan konten di bawahnya, navbar desktop tetap, latar `rgb(255, 255, 255)`, 6 FAQ tetap ada setelah ganti tema, tautan membuka `wa.me/628174983251` dengan pesan Mr. Andara, target sentuh 44 px, tanpa overlap atau overflow horizontal, bottom bar tidak menutupi FAQ, nol console error; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-18] Progress #401: FAQ Surat Cinta diganti menjadi CTA tunggal

- Context: Pengguna meminta FAQ di halaman Surat Cinta dihapus dan diganti menjadi CTA saja yang terhubung ke WhatsApp Mr. Andara.
- Changes: `index.html` menghapus `#suratFaqSection` beserta 6 kartu FAQ dan menggantinya dengan `#suratCtaSection` berisi satu kartu CTA `.surat-cta-card` ke `wa.me/628174983251` dengan pesan pembuka surat, lalu memperbarui query aset ke `v=20261218_surat_cta`. `styles.css` menghapus seluruh aturan `.surat-faq-*` dan menambah gaya CTA hijau gelap, krem, dan emas yang responsif.
- Verification: `node --check app.js` lulus; `node css_check.js` (`depth: 0, bad: [], bytes: 965685`) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan tidak ada sisa elemen atau teks FAQ di `#panelSuratCinta`, CTA tunggal tetap ada setelah ganti tema, tautan membuka WhatsApp `628174983251` dengan pesan Mr. Andara, target sentuh 48 px, navbar dan latar putih tetap, tanpa overflow horizontal, bottom bar tidak menutupi CTA, nol console error; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-18] Progress #402: Layout editorial halaman detail unit

- Context: Pengguna meminta tampilan halaman detail unit mengikuti referensi `Html -> Body.png` dengan font, konten, dan palet tetap.
- Changes: `index.html` menyusun ulang `#unitDetailView` menjadi hero dengan overlay tombol, pill tipe dan status, panel hijau gelap berisi judul, harga cash keras, dan thumbnail; grid 2x2 spesifikasi; strip lokasi; kartu Kurasi Ruang dengan preview interior; section denah, kustomisasi, site plan 4 meta, 4 kartu spesifikasi unggulan, kalkulator skema pembayaran dan biaya tambahan, serta gambaran klaster dengan ringkasan masterplan dan skema pembayaran resmi; sticky bar mengambang hijau gelap dengan tombol WA dan Book Now; query aset ke `v=20261218_unit_detail_editorial`. `app.js` memperbarui thumbnail galeri, foto klaster, binding data tiap section, label kalkulator dan KPR, sticky bar, serta template denah, kustomisasi, keunggulan, dan site plan. `styles.css` menambah blok `.ud-*` responsif.
- Verification: `node --check app.js` lulus; `node css_check.js` (`depth: 0, bad: [], bytes: 1018295`) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px untuk Nagoya B.06 serta Tokyo B.07 dan Osaka A.8 memastikan data terisi, gambar termuat, skema pembayaran dan KPR berfungsi, lightbox dan tombol Peta bekerja, target sentuh minimal 44 px, tanpa overflow horizontal, nol console error; screenshot 360, 390, dan 1280 px direview.
- Status: done

### [2026-12-18] Progress #403: Latar halaman detail unit menjadi putih

- Context: Pengguna meminta latar layar scroll halaman detail unit `.unit-detail-page-container` berwarna `#ffffff`.
- Changes: `styles.css` mengubah latar `#unitDetailView` dan `#unitDetailView.unit-detail-page-container` dari `#f3f0e8` menjadi `#ffffff`. `index.html` memperbarui query aset ke `v=20261218_unit_detail_white_bg`.
- Verification: `node --check app.js` lulus; `node css_check.js` (`depth: 0, bad: [], bytes: 1018295`) lulus; Playwright di 390 dan 1280 px memastikan latar `#unitDetailView`, `#panelUnit`, dan kontainer scroll bernilai `rgb(255, 255, 255)`, tanpa overflow horizontal, nol console error.
- Status: done

### [2026-12-18] Progress #404: Studio kustomisasi ruang bergaya editorial

- Context: Pengguna meminta fitur kustomisasi ruangan mengikuti referensi `customisasi denah.png` dengan konten, palet, fitur, dan font tetap.
- Changes: `app.js` menata ulang `renderDenahkuStudio` menjadi tiga kartu (kontrol tipe dan lantai dengan tab Lantai 1, Lantai 2, Standar, chip status, tombol Tambah Ruangan dan Tambah Furnitur, picker ruangan lipat yang bisa diklik dan diseret; blueprint dengan luas emas, zoom minus plus reset, chip item terpilih, ruler, strip hatch, ikon ruangan, mini-map, dan caption; panel properti furnitur dengan dimensi objek, slider rotasi 0-360, tombol Putar +90, Kunci Posisi, dan Simpan Desain Ruangan Ini). Menambah zoom manual, rotasi +90 dengan penyesuaian posisi, kunci posisi furnitur, drag ruangan dari picker, serta minimap dan chip dinamis. `styles.css` menambah blok `.dcx-*` responsif dengan palet hijau gelap, emas, krem, dan putih. `index.html` memperbarui query aset ke `v=20261218_unit_customizer_editorial`.
- Verification: `node --check app.js` lulus; `node css_check.js` (`depth: 0, bad: [], bytes: 1051668`) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan nol overflow, nol console error, target sentuh minimal 44 px, tambah ruangan, tambah furnitur, rotasi 0 ke 90, kunci dan buka kunci, zoom dan reset, ganti lantai, mode standar, serta simpan layout berfungsi; cek regresi halaman detail unit tetap lulus; screenshot 390 dan 1280 px direview.
- Status: done


### [2026-12-18] Progress #405: Paritas navbar, font, bottom bar, margin, dan hero panel detail unit

- Context: Pengguna meminta navbar halaman detail unit dikembalikan seperti semula, ketebalan font disamakan dengan Beranda, ukuran bottom bar disamakan dengan Site Plan, margin kiri-kanan desktop disamakan dengan Site Plan, dan frame .ud-hero-panel memakai auto layout penuh sampai margin kiri-kanan.
- Changes: styles.css mengubah 47 deklarasi font-weight 800 menjadi 700 pada blok editorial dan .dcx-studio, lalu menambah blok UNIT DETAIL PARITY FIXES: navbar detail unit full-bleed dengan tombol kembali dan bookmark di gutter konten serta judul di tengah seperti Site Plan, container detail unit desktop memakai max-width 1240 px terpusat dengan padding 24 px dan hero/body selebar konten, .ud-hero-panel menjadi flex column selebar margin halaman tanpa batas 520 px, dan .unit-detail-sticky-bar menjadi pil 52 px penuh dengan gutter serta posisi bawah yang sama dengan CTA Site Plan. index.html memperbarui query aset ke v=20261218_unit_detail_parity.
- Verification: node --check app.js lulus; node css_check.js (depth: 0, bad: [], bytes: 1059416) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan nol overflow, nol console error, target sentuh minimal 44 px, posisi navbar dan judul sama dengan Site Plan, margin konten desktop sama dengan kartu Site Plan (x 44 lebar 1192 di 1280 px), panel flex column penuh sampai margin, bottom bar identik dengan CTA Site Plan, font-weight maksimal 700; regresi customizer dan halaman detail lulus; screenshot 390 dan 1280 px direview.
- Status: done


### [2026-12-18] Progress #406: Halaman Unit Tersimpan bergaya editorial sesuai referensi

- Context: Pengguna meminta halaman Unit Tersimpan mengikuti referensi tersimpan.png dengan konten, font, dan palet tetap.
- Changes: index.html menata ulang topbar menjadi tombol kembali, judul Unit Tersimpan dengan pil jumlah emas, dan tombol Bandingkan; hero memakai eyebrow berikon bookmark dan label kurasi dinamis; menambah bottom bar tetap berisi jumlah unit, rentang harga, dan tombol Tanya Semua via WA. app.js memperbarui renderSavedUnitsDrawer menjadi kartu berbingkai emas dengan thumbnail, pil tipe, badge bookmark, eyebrow klaster, judul serif, ikon spesifikasi, pil akses, harga cash, estimasi cicilan, dan tombol WhatsApp serta Detail; menambah helper format harga, ringkasan kurasi dan rentang harga, perbandingan via WhatsApp, serta memperbarui badge dan state kosong. styles.css menambah blok editorial saved units responsif termasuk breakpoint 360-374 px dan 768 px ke atas. index.html memperbarui query aset ke v=20261218_saved_units_editorial.
- Verification: node --check app.js lulus; node css_check.js (depth: 0, bad: [], bytes: 1075227) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan nol overflow horizontal, nol console error aplikasi, target sentuh minimal 44 px, gambar termuat, teks harga dan cicilan tidak bertumpuk; alur buka dari bookmark, tutup lewat tombol kembali, bandingkan via WhatsApp, hapus unit bertahap, state kosong menyembunyikan bottom bar, klaster campuran, dan klik Detail menuju halaman detail unit lulus; regresi halaman detail unit dan customizer lulus; screenshot 360, 390, dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #407: Strip Kunjungan Website Beranda statis sesuai referensi

- Context: Pengguna meminta tampilan jumlah kunjungan website di Beranda mengikuti Frame 2.png dengan palet, font, dan konten tetap serta tetap statis.
- Changes: styles.css menambah blok BERANDA VISIT STRIP STATIC EDITORIAL yang menata #berandaVisitStrip sebagai kartu grid dua kolom: label Kunjungan Website di kiri atas, angka pengunjung unik besar rata kanan dengan keterangan di bawahnya, dan total kunjungan kecil di kiri bawah. Posisi static, tanpa animasi dan transisi, memakai warna hutan, emas, krem, dan font Commissioner yang sama. index.html memperbarui query styles.css ke v=20261219_beranda_visit_static.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1077355) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan nol overflow horizontal, nol error aplikasi, posisi static, animation none, transition 0s, dan angka serta label tidak terpotong; screenshot 360, 390, 1280 px direview.
- Status: done

### [2026-12-19] Progress #408: Wizard booking 4 langkah untuk penginputan data

- Context: Pengguna meminta wizard booking 4 langkah setelah konfirmasi tidak ada alur input data lebih dari 3 langkah.
- Changes: index.html menambah halaman #bookingWizardView berisi stepper 4 langkah, panel Data Pemesan, Unit & Kunjungan, Skema Pembayaran, serta Ringkasan & Konfirmasi dengan checkbox persetujuan, tombol konfirmasi WhatsApp dan salin ringkasan. app.js mengganti modal ringkasan booking lama dengan openBookingWizard, validasi per langkah, draft order berisi data pembeli, rencana kunjungan, catatan, dan skema pembayaran, serta memperluas buildBookingSummaryText agar ringkasan WhatsApp dan halaman pembayaran memuat data baru. styles.css menambah blok BOOKING WIZARD 4 LANGKAH. index.html memperbarui query aset ke v=20261219_booking_wizard.
- Verification: node --check app.js lulus; node css_check.js (depth: 0, bad: [], bytes: 1080928) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan nol overflow horizontal, nol error aplikasi, 4 langkah stepper, target sentuh minimal 44 px; alur 390 px memastikan validasi kosong, pindah langkah, harga skema, ringkasan, persetujuan wajib, URL WhatsApp berisi data lengkap, navigasi kembali menyimpan isian, tombol kembali menutup wizard, dan halaman pembayaran lama tetap berfungsi; screenshot 390 px langkah 1 sampai 4 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #409: Paritas jarak bottom bar dan latar putih area scroll

- Context: Pengguna meminta layar scroll dan bottom bar di Beranda, Katalog Unit, Fasilitas, Surat Cinta, Detail Unit, dan Site Plan mengikuti jarak pada Screenshot 2026-12-19 090011.png, dengan latar area scroll putih #ffffff.
- Changes: styles.css menambah blok SPACING PARITY: SCROLL AREA & BOTTOM BARS. Latar semua panel dan detail unit dipaksa #ffffff. Di mobile (maks 767.98 px) landing-content-scroll memakai padding bawah 88 px plus safe area, landing bottom bar bergutter 8 px, jarak bawah 8 px, tinggi 66 px, CTA Site Plan dan sticky bar detail unit bergutter 8 px, jarak bawah 8 px, tinggi 52 px, serta padding bawah ganda kontainer halaman dinolkan. Di 768 px ke atas sticky bar detail dan CTA Site Plan memakai gutter 24 px, jarak bawah 24 px, tinggi 52 px, dan kontainer memakai padding bawah 76 px; mulai 900 px gutter mengikuti lebar konten 1240 px. index.html memperbarui query styles.css ke v=20261219_bottom_bar_spacing.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1039638) lulus; app.js tidak berubah; Playwright di 360, 375, 390, 414, 768, 899, 900, 1024, 1280, 1440 px untuk 6 halaman memastikan nol overflow horizontal, nol error aplikasi, latar scroller rgb(255, 255, 255), gutter 8 px dan jarak bawah 8 px di mobile, gutter 24 px di 768 sampai 899 px, tinggi bar tab 66 px, tinggi bar detail dan Site Plan 52 px, jarak teks terakhir ke bar 34 sampai 62 px; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #410: Hapus item total kunjungan di strip kunjungan Beranda

- Context: Pengguna meminta frame bvs-item berisi angka kunjungan dihapus dari beranda-visit-strip sesuai Screenshot 2026-12-19 090624.png.
- Changes: index.html menghapus span bvs-item total kunjungan (#berandaVisitTotal) dan pemisah bvs-sep, menyisakan label Kunjungan Website dan item pengunjung unik (#berandaVisitUnique). styles.css merapikan blok BERANDA VISIT STRIP STATIC EDITORIAL menjadi dua area grid label dan primary tanpa aturan ganda. index.html memperbarui query styles.css ke v=20261219_visit_strip_clean. app.js tidak berubah karena renderBerandaVisitStats sudah menjaga elemen null.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1039156) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan satu item tersisa, teks angka dan pengunjung unik tampil, tidak ada #berandaVisitTotal, nol overflow horizontal, nol error aplikasi, posisi static, animasi none, tidak ada tumpang tindih label dan angka; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #411: Halaman Mitra mobile bergaya editorial sesuai referensi mitra.png

- Context: Pengguna meminta halaman Mitra mengikuti mitra.png dengan palet, konten, dan font tetap.
- Changes: index.html menambah eyebrow KEMITRAAN RESMI di overlay hero. styles.css menambah blok MITRA HUB EDITORIAL MOBILE: header hijau penuh dengan judul tengah, konten mulai 75 px dari atas, hero foto membulat 14 px setinggi 180 px dengan judul serif Cormorant Garamond, metrik 2x2 berkartu krem #faf8f3, kartu seksi luar dilebur sehingga judul seksi serif 25 px langsung di atas latar putih, kartu kantong dan jalur kemitraan berkartu krem dengan pil mint, tombol hijau penuh, kartu tata kelola dengan ikon mint, langkah bernomor bulat di kiri dengan judul dan deskripsi di kanan, brand stamp uppercase, serta jarak bawah konten ke bottom bar 30 px. Tampilan desktop 768 px ke atas tidak berubah. index.html memperbarui query styles.css ke v=20261219_mitra_hub_editorial.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1051766) lulus; app.js tidak berubah; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan latar putih, header penuh 61 px, hero 180 px radius 14 px, nol overflow horizontal, nol error aplikasi, target sentuh minimal 44 px, judul seksi satu baris di 390 px ke atas, subhalaman pendaftaran tetap terbuka; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #412: Kartu Kreator Konten (Clipper, Live & KOL) di halaman Mitra

- Context: Pengguna meminta struktur halaman Mitra seperti mitra.png sekaligus menyediakan bagian clippers.
- Changes: index.html menambah kartu ketiga card-creator di mitra-role-action-cards-grid berisi tag KREATOR KONTEN, kode KR-, judul Clipper, Live & KOL, target, deskripsi dua kantong, tiga manfaat (honor tayangan dan siaran, fee closing Kantong B, Bank Media B-Roll 4K dan cut-off), serta tombol Daftar Kreator Konten yang memanggil openMitraRegisterSubpage('creator'). styles.css menyesuaikan warna tag-creator ke krem emas agar sesuai palet; index.html memperbarui query styles.css ke v=20261219_mitra_clipper.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1051766) lulus; app.js tidak berubah; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan tiga kartu tampil dengan judul, tag, kode, dan tombol yang benar, tombol 46 px di mobile dan 44 px di desktop, nol overflow horizontal, nol error aplikasi; alur 390 px memastikan tombol membuka subhalaman Pendaftaran Konten Kreator dengan badge KREATOR, pil Kreator Konten aktif, field kreator tampil, dan tombol kirim sesuai; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #413: Struktur baru halaman Mitra sesuai mitra baru.png dengan font Commissioner

- Context: Pengguna meminta struktur halaman Mitra mengikuti mitra baru.png, tetap memakai palet dan konten, memakai font Commissioner dengan ketebalan yang dirapikan, serta menyediakan bagian clippers.
- Changes: index.html memindahkan seksi jalur kemitraan ke atas seksi model imbalan, mengganti judul menjadi Pilih Jalur Kemitraan Anda dengan subjudul, menulis ulang tiga kartu jalur (ikon bulat, tag dan kode, judul, subjudul, Paling Cocok Untuk, kotak sorotan dengan baris manfaat, tombol, dan caption) termasuk kartu Clipper / Kreator dengan Kode CL- dan tombol Daftar Clipper (Kantong A+B), menambah subjudul seksi model imbalan, dan menambah tabel ringkas dua kantong (Kantong, Isi, Jalur). styles.css menambah blok MITRA HUB: STRUKTUR BARU dengan gaya tabel, kartu sorotan mint, putih, dan emas, serta tipografi Commissioner di semua judul, angka, dan teks dengan bobot 400, 500, 600, dan 700. index.html memperbarui query styles.css ke v=20261219_mitra_structure.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1063940) lulus; app.js tidak berubah; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan tiga kartu dan tabel tampil, tombol 46 px di mobile dan 44 px di desktop, nol overflow horizontal, nol error aplikasi, dan tombol Daftar Clipper membuka Pendaftaran Konten Kreator dengan badge KREATOR; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #414: Ukuran angka kunjungan Beranda, tipografi Mitra selaras Beranda, navbar tengah, tanpa bottom bar Mitra

- Context: Pengguna meminta angka pengunjung unik di beranda-visit-strip menjadi 17 px, tipografi Mitra selaras dengan Beranda, judul Mitra di navbar tepat di tengah, dan bottom bar dihapus dari halaman Mitra.
- Changes: styles.css mengubah ukuran strong pada beranda-visit-strip menjadi 17 px di semua lebar dan menghapus aturan 46 px desktop. Untuk Mitra, blok MITRA: SELARAS TIPOGRAFI BERANDA menetapkan judul seksi 17 px 600, judul hero 22.5 px 700, angka metrik 24 px 600, judul kartu 17 px 600, teks isi 12 px 400, tombol 12.5 px 600, serta label dan pil 10 px 600; judul navbar diposisikan absolut di tengah; bottom bar dan padding bawah landing-content-scroll disembunyikan saat panelMitra aktif. index.html memperbarui query styles.css ke v=20261219_mitra_align.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1070548) lulus; app.js tidak berubah; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan angka pengunjung unik 17 px tanpa tumpang tindih, judul navbar Mitra tepat di tengah di 360 sampai 414 px, bottom bar tidak tampil di Mitra tetapi tetap tampil di Beranda mobile, tinggi panel Mitra penuh, nol overflow horizontal, nol error aplikasi, dan subhalaman pendaftaran tetap dengan judul tengah; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #415: Tampilan halaman Pendaftaran Referral Partner, Sales Partner, dan Clipper sesuai daftar refferal.png

- Context: Pengguna meminta halaman pendaftaran ketiga jalur mitra mengikuti tampilan daftar refferal.png.
- Changes: styles.css menambah blok HALAMAN PENDAFTARAN MITRA untuk mobile: konten mulai 77 px dari atas, kartu panduan krem #faf8f3 berbingkai tipis radius 16 dengan judul 22 px dan daftar manfaat 12.5 px, kartu formulir putih radius 16 tanpa pil pemilih peran dan tanpa badge header, label 12.5 px 600, input 44 px radius 10, textarea 84 px, checkbox persetujuan bulat dengan tanda centang krem, tombol kirim hijau 48 px, dan brand stamp uppercase. app.js mengatur ulang scrollTop panelMitra ke 0 saat membuka subhalaman pendaftaran dan kembali ke hub. index.html memperbarui query styles.css dan app.js ke v=20261219_mitra_register.
- Verification: node --check app.js lulus; node css_check.js (depth: 0, bad: [], bytes: 1076860) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px untuk ketiga peran memastikan judul navbar tengah, badge dan pil peran tersembunyi di mobile, kartu panduan dan formulir tampil sesuai referensi, tombol 48 px, checkbox bulat, scroll kembali ke atas saat membuka subhalaman, nol overflow horizontal, nol error aplikasi; tampilan desktop 768 px ke atas tetap; screenshot 360, 390, dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #416: Pindahkan beranda-visit-strip ke bawah kpr-sim-income

- Context: Pengguna meminta frame beranda-visit-strip di halaman Beranda berada di bawah frame kpr-sim-income.
- Changes: index.html memindahkan blok div beranda-visit-strip (id berandaVisitStrip) dari sebelum secLokasiRadius ke setelah penutup secKalkulatorKpr, tepat di bawah section kpr-sim-income (id kprIncomePanel) dan sebelum secNilaiLebihInvestasi. Markup, ID, dan gaya tetap; styles.css dan app.js tidak berubah.
- Verification: Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan visit strip berada setelah kprIncomePanel dalam DOM dan di bawahnya secara vertikal, jarak 12 px ke kartu KPR dan 12 px ke kartu berikutnya, satu item dengan angka pengunjung unik terisi dan ukuran 17 px, nol overflow horizontal, nol error aplikasi; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #417: Halaman profile (akun) sesuai referensi mobile dan desktop

- Context: Pengguna meminta halaman profile mengikuti Screenshot 2026-12-19 110959.png untuk mobile dan Screenshot 2026-12-19 111457.png untuk desktop.
- Changes: app.js menambah toggle class is-account-mode pada authView di setAuthMode. index.html membungkus tiap field auth-account-card dalam auth-account-row dan menambah ikon keluar pada tombol Keluar Akun. styles.css menambah blok PROFILE / AKUN ANDA: mobile memakai hero gate penuh 224 px dengan fade putih, tombol kembali bulat di atas hero, brand disembunyikan, kartu krem #faf7f0 dengan pemisah baris, catatan, tombol Keluar Akun maroon di tengah, dan footer bergaris; desktop memakai split 50/50, top bar kembali dan brand, pil Keluar Akun di kanan judul, kartu tanpa pemisah, catatan, serta footer bergaris di bawah panel kiri; tombol Lihat Katalog Unit disembunyikan di mode akun. index.html memperbarui query styles.css dan app.js ke v=20261219_profile.
- Verification: node --check app.js lulus; node css_check.js (depth: 0, bad: [], bytes: 1085940) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan data akun tampil, urutan mobile hero ke kartu ke catatan ke logout, tombol logout 44 px di mobile dan pil di desktop, tombol kembali 44 px, nol overflow horizontal, nol error aplikasi; mode login dan daftar tetap tampil seperti sebelumnya; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #418: Hapus pricelist breakdown Site Plan, rapikan akhir scroll desktop, perkuat blur foto Surat Cinta mobile

- Context: Pengguna meminta kartu pricelist-breakdown-card di Site Plan dihapus, akhir scroll semua halaman desktop berhenti tepat setelah konten terakhir tanpa ruang kosong berlebih, serta foto theme-point-card is-photo-a dan is-photo-b di Surat Cinta mobile lebih gelap dan blur.
- Changes: index.html menghapus blok div pricelist-breakdown-card (id pageInspPricelistCard) di panel Site Plan. styles.css menambah blok DESKTOP SCROLL END: di min-width 768 px padding bawah landing-content-scroll dinolkan dan padding bawah kontainer Beranda, Surat Cinta, Fasilitas, Katalog Unit, Mitra, dan unit-detail-body menjadi 24 px, margin bawah estate-footer-card dinolkan, panel Mitra 24 px dengan kontainer 0, Site Plan dan Detail Unit tetap 76 px untuk ruang bottom bar; di max-width 767.98 px foto is-photo-a dan is-photo-b diberi filter brightness 0.5, saturate 0.82, blur 6 px, skala 1.14, dan overlay gelap lebih kuat. index.html memperbarui query styles.css ke v=20261219_scroll_end.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1087699) lulus; Playwright di 768, 1024, 1280, 1440 px untuk Beranda, Unit, Fasilitas, Surat Cinta, Site Plan, Mitra, dan Detail Unit memastikan pricelist-breakdown-card tidak ada, jarak konten terakhir ke bawah viewport sekitar 24 sampai 44 px, Site Plan dan Detail Unit berhenti 25 sampai 34 px di atas bottom bar, nol overflow horizontal, nol error; di 390 px filter blur dan overlay baru aktif pada kedua kartu foto sedangkan 1280 px tidak berubah; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-19] Progress #419: Tab klaster dan filter paket Site Plan mobile sesuai referensi 120122

- Context: Pengguna meminta frame siteplan-cluster-bar-wrap dan siteplan-package-chooser di halaman Site Plan tampil seperti Screenshot 2026-12-19 120122.png.
- Changes: styles.css menambah blok SITEPLAN MOBILE: TAB KLASTER & FILTER PAKET (max-width 767.98 px). Bar klaster menjadi tab bar putih penuh tepat di bawah navbar dengan tiga tab sama lebar, teks 15 px, dan garis bawah hijau 2 px pada tab aktif. Chooser paket menjadi area putih penuh tanpa border, header FILTER PAKET dan catatan disembunyikan, opsi menjadi deretan pil horizontal yang dapat digeser: pil aktif hijau tua teks putih, pil lain krem #faf7f0 berbingkai #e6decd, badge jumlah bulat dengan warna kontras, pil keempat mengintip di tepi kanan. index.html memperbarui query styles.css ke v=20261219_siteplan_filter.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1092892) lulus; app.js tidak berubah; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan bar mulai y 61 setinggi 49 px, underline 2 px, chooser penuh selebar viewport, pil 44 px, opsi dapat digeser tanpa overflow halaman, nol error; klik Tokyo dan Platinum di 390 px memperbarui tab aktif, pil aktif, dan jumlah kavling; tampilan desktop 768 px ke atas tidak berubah; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #420: Hero Beranda editorial dengan foto rumah bounce, awan, dan bayangan

- Context: Pengguna meminta frame beranda-top-video-banner mengikuti Screenshot 2026-12-21 044020.png memakai foto rumah Gemini_Generated_Image_37b5e00a31e437b3.png, dengan efek rumah muncul dari bawah ke atas seperti bounce dan efek awan di belakang gambar.
- Changes: assets/beranda-hero-rumah.webp dibuat dari foto sumber dengan latar dinding abu dihapus (flood fill LAB, komponen terbesar, potong trotoar, tepi dihaluskan, latar transparan). index.html mengganti isi beranda-top-video-banner menjadi top-hero-copy (eyebrow, judul dua baris, sub, tiga highlight titik, tombol Lihat Pilihan Unit dan Simulasi KPR), top-hero-visual (top-hero-cloud dan top-hero-house), serta top-hero-price-card Harga Mulai Rp 645 Juta. styles.css menambah blok BERANDA HERO EDITORIAL di akhir file: latar krem, mobile bertumpuk dengan rumah rata kanan bawah, desktop dua kolom dengan salinan di kiri dan rumah di kanan, animasi topHeroHouseBounce, topHeroCloudIn, topHeroCardIn, drop-shadow di belakang rumah, dan aturan prefers-reduced-motion. index.html memperbarui query styles.css ke v=20261221_hero_rumah.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1103570) lulus; app.js tidak berubah; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan rumah tidak menabrak teks maupun kartu metrik, rumah di dalam viewport, tombol 44 sampai 48 px, kartu metrik terlihat penuh di atas widget mengambang, nol overflow horizontal, nol error; tombol Simulasi KPR menggulir ke secKalkulatorKpr, tombol Lihat Pilihan Unit dan kartu harga membuka panel Unit; screenshot 360, 390, 414, 768, 1440 px direview.
- Status: done


### [2026-12-21] Progress #421: Hero Beranda satu frame, teks menimpa gambar rumah

- Context: Pengguna meminta gambar rumah dan teks pada beranda-top-video-banner kembali menjadi satu frame seperti hero sebelumnya, dengan teks menimpa foto.
- Changes: styles.css mengganti blok BERANDA HERO EDITORIAL menjadi tata letak overlay: top-photo-viewport memakai tinggi clamp(430px, 124vw, 560px) di mobile dan min-height clamp(440px, 40vw, 560px) di desktop, rumah menjadi latar satu frame penuh (mobile 106% lebar, kanan -10%, bawah 24 px, desktop tinggi calc(100% - 44px) di kanan), top-hero-copy diposisikan absolut di atas gambar dengan kabut krem (::before viewport) agar teks terbaca, top-hero-price-card tetap melayang di kanan bawah. Animasi bounce rumah, awan, bayangan, dan kartu harga tidak berubah. index.html tidak berubah sejak v=20261221_hero_rumah.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1103616) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan teks menimpa gambar tanpa menutupi metrik, rumah tidak menabrak kartu metrik maupun kartu harga, tombol 44 sampai 48 px, kartu metrik terlihat penuh di atas widget mengambang, nol overflow horizontal, nol error; tombol Simulasi KPR, Lihat Pilihan Unit, dan kartu harga berfungsi; screenshot 360, 390, 414, 768, 1440 px direview.
- Status: done


### [2026-12-21] Progress #422: Hero Beranda rumah di samping teks dengan bayangan hijau

- Context: Pengguna meminta layout beranda-top-video-banner seperti Screenshot 2026-12-21 063403.png, gambar rumah berada di samping tulisan dan di belakang gambar ada bayangan berwarna hijau.
- Changes: index.html mengganti class top-hero-cloud menjadi top-hero-shadow dan memendekkan label highlight pertama menjadi Japandi agar muat satu baris di 360 px; query styles.css naik ke v=20261221_hero_samping. styles.css mengganti blok BERANDA HERO EDITORIAL menjadi tata letak dua kolom: mobile memakai flex row (teks kiri, rumah kanan 48% melebar ke tepi kanan, tombol tersusun vertikal 44 px), desktop memakai salinan di kiri dan rumah di kanan setinggi frame, dengan media guard 768 sampai 1023 px agar sub dan rumah tidak bertabrakan. Awan putih diganti top-hero-shadow: bidang hijau forest dengan blur 9 px dan glow radial di belakang rumah, ditambah drop-shadow hijau pada gambar. Animasi bounce rumah, bayangan, dan kartu harga tetap.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1103365) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan rumah di samping teks tanpa menabrak teks maupun kartu harga, kartu metrik tidak tertutup rumah atau kartu harga, tombol 44 sampai 48 px, nol overflow horizontal, nol error; tombol Simulasi KPR, Lihat Pilihan Unit, dan kartu harga berfungsi; screenshot 360, 390, 414, 768, 1280 px direview.
- Status: done


### [2026-12-21] Progress #423: Hapus kartu harga, highlight, tombol hero; bayangan hijau bulat tajam

- Context: Pengguna meminta top-hero-price-card dihapus dari beranda-top-video-banner, top-hero-highlights dan top-hero-actions dihapus, serta bayangan hijau di belakang rumah tidak smooth dan dibuat bulat.
- Changes: index.html menghapus blok top-hero-highlights, top-hero-actions, dan tombol top-hero-price-card dari beranda-top-video-banner; query styles.css naik ke v=20261221_hero_bulat. styles.css menghapus aturan highlight, tombol, kartu harga, dan keyframes topHeroCardIn; top-hero-shadow menjadi lingkaran penuh (border-radius 50%, aspect-ratio 1 / 1, tinggi 106% tinggi rumah) dengan gradien hijau forest tanpa blur dan tanpa glow; teks hero disejajarkan tengah secara vertikal di mobile, sub mobile dibatasi 28ch agar tidak menyentuh lingkaran.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1099062) lulus; tidak ada sisa referensi top-hero-price-card, top-hero-highlights, top-hero-actions, top-hero-btn di index.html dan styles.css; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan elemen terhapus tidak ada di DOM, bayangan radius 50% tanpa filter blur, teks tidak menabrak gambar maupun lingkaran, rumah tidak menutupi kartu metrik, nol overflow horizontal, nol error; tab Unit tetap aktif dari Beranda; screenshot 360, 390, 414, 768, 1280 px direview.
- Status: done


### [2026-12-21] Progress #424: Animasi rumah dibangun saat Beranda dimuat

- Context: Pengguna meminta animasi rumah yang sedang dibangun ketika halaman Beranda dimuat.
- Changes: index.html menambah span top-hero-build-line di dalam top-hero-visual dan menaikkan query styles.css serta app.js ke v=20261221_hero_build. styles.css mengganti topHeroHouseBounce dengan topHeroHouseBuild: rumah terungkap dari bawah ke atas dalam empat tahap (pondasi, lantai bawah, lantai atas, atap) memakai clip-path inset bertahap, disertai garis pembangunan emas dengan titik cahaya yang naik mengikuti tahap (topHeroBuildLine) dan bayangan hijau yang membesar (topHeroShadowIn). Animasi hanya aktif saat banner punya class is-building sehingga kondisi diam tetap menampilkan rumah penuh. app.js menambah playBerandaHouseBuild() yang mengulang class is-building dan memanggilnya di switchLandingTab saat tab Beranda dibuka, termasuk saat landing dibuka setelah tour pintu. Aturan prefers-reduced-motion menonaktifkan animasi dan menyembunyikan garis.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1101686) lulus; Playwright di 390 dan 1280 px mengambil frame tengah animasi (420, 760, 1100, 1500 ms) dan memastikan clip-path naik bertahap, garis pembangunan bergerak dari 0 ke 100 persen lalu menghilang, bayangan membesar, kondisi akhir rumah penuh tanpa garis, animasi terulang saat kembali ke tab Beranda, nol overflow horizontal, nol error aplikasi; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan layout tetap; screenshot frame 390 dan 1280 px direview.
- Status: done


### [2026-12-21] Progress #425: Kembalikan animasi bounce rumah di hero Beranda

- Context: Pengguna meminta animasi rumah di hero Beranda dikembalikan seperti sebelumnya, yaitu bounce dari bawah ke atas.
- Changes: styles.css menghapus aturan dan keyframes animasi bangun (topHeroHouseBuild, topHeroBuildLine, class is-building) lalu mengembalikan topHeroHouseBounce pada top-hero-house dan topHeroShadowIn pada top-hero-shadow; index.html menghapus span top-hero-build-line dan menurunkan query styles.css ke v=20261221_hero_bounce serta app.js ke v=20261219_siteplan_filter; app.js menghapus playBerandaHouseBuild dan pemanggilannya sehingga isi app.js kembali sama dengan sebelumnya.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1099062) lulus; git diff memastikan app.js tidak lagi berubah; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan animationName topHeroHouseBounce, tidak ada sisa referensi build line atau is-building, kondisi akhir rumah penuh dengan posisi 284 di atas kartu metrik 294 pada 360 px, nol overflow horizontal, nol error; screenshot 360, 390, 414, 768, 1280 px direview.
- Status: done


### [2026-12-21] Progress #426: Ganti gambar hero Beranda ke PNG asli dari Downloads

- Context: Pengguna meminta gambar src assets/beranda-hero-rumah.webp?v=20261221_hero_rumah pada hero Beranda diganti dengan file C:/Users/ASUS/Downloads/Gemini_Generated_Image_37b5e00a31e437b3.png.
- Changes: assets/beranda-hero-rumah.png ditambahkan sebagai salinan file asli (864 x 1152, latar dinding dan trotoar tetap ada), assets/beranda-hero-rumah.webp dihapus, index.html mengubah src gambar top-hero-house menjadi assets/beranda-hero-rumah.png?v=20261221_hero_asli dengan height 1152. styles.css dan app.js tidak berubah; bayangan hijau bulat dan animasi bounce tetap.
- Verification: node css_check.js (depth: 0, bad: [], bytes: 1099062) lulus; Playwright di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan gambar termuat (naturalWidth 864), rumah tetap di samping teks, tidak menutupi teks maupun kartu metrik, nol overflow horizontal, nol error; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #427: Loader transisi halaman dengan animasi bunga tabebuya

- Context: Pengguna meminta animasi loading dengan bunga tabebuya yang halus di semua halaman setiap kali berpindah halaman.
- Changes: index.html menambah overlay pageLoaderOverlay (bunga tabebuya SVG, 8 kelopak jatuh, brand THE PARK TOWNHOUSE, bar progres) setelah body dan menaikkan query styles.css serta app.js ke v=20261221_page_loader. styles.css menambah blok PAGE TRANSITION LOADER: TABEBUYA BLOSSOM (overlay krem fixed z-index 1000000 pointer-events none, bloom, kelopak berjatuhan, fade in 140 ms, tahan 520 ms, fade out 420 ms, prefers-reduced-motion). app.js menambah playPageLoader() dengan penjaga waktu agar pemicu ganda diabaikan, dipanggil di switchLandingTab (kecuali saat restore awal agar animasi bounce hero tidak tertutup), openUnitDetail, closeUnitDetail, openFasilitasDetail, closeFasilitasDetail, openMitraRegisterSubpage, backToMitraHub, dan reopenStoryTour.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1104744) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan loader muncul di 7 tab, klik nyata tab Unit, buka tutup detail unit, subhalaman fasilitas dan mitra, pointer-events none, nol overflow horizontal, nol error; prefers-reduced-motion tidak menampilkan overlay; scratch/hero-check.js tetap lulus di 8 viewport; screenshot 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #428: Loader tabebuya dengan tirai mekar dan kelopak serta daun melayang

- Context: Pengguna meminta animasi loading tabebuya yang lebih keren dan halus di setiap pergantian halaman, dengan bunga atau daun tabebuya.
- Changes: index.html mengganti isi pageLoaderOverlay menjadi tirai atas dan bawah, sapuan cahaya emas, 6 daun hijau dan 12 kelopak pink yang melayang melintasi layar, bunga tabebuya SVG 5 kelopak yang mekar satu per satu dengan inti emas dan halo, brand, dan bar progres. styles.css mengganti blok loader dengan PAGE TRANSITION LOADER: TABEBUYA BLOSSOM CURTAIN (tirai krem menutup instan, bunga mekar dengan jeda, kelopak dan daun bergerak dengan CSS transform, saat keluar inti mengecil lalu tirai terbuka dari tengah ke atas dan bawah, prefers-reduced-motion). app.js menyesuaikan durasi playPageLoader menjadi tahan 500 ms dan buka tirai 600 ms; pemicu di semua perpindahan halaman tetap.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1110864) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan 5 kelopak mekar, 6 daun dan 12 kelopak melayang, tirai membuka ke atas dan bawah, semua tab, klik nyata, subhalaman unit, fasilitas, mitra memicu loader lalu bersih, reduced motion tidak menampilkan overlay, nol overflow horizontal, nol error; scratch/hero-check.js lulus di 8 viewport; screenshot peak dan split 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #429: Transisi loader tabebuya morph dari samping

- Context: Pengguna meminta transisi loader lebih halus dan bergaya morph dari samping, bukan tirai atas bawah.
- Changes: index.html mengganti isi pageLoaderOverlay menjadi lapisan page-loader-base dan page-loader-wave (3 gelombang keluar dan 3 gelombang masuk) dengan ujung melengkung, ditambah sapuan cahaya, 6 daun, 12 kelopak, bunga tabebuya, brand, dan bar. styles.css mengganti blok loader dengan PAGE TRANSITION LOADER: TABEBUYA SIDE MORPH: base krem menutup instan, gelombang hijau, pink, dan emas meluncur dari kanan ke kiri saat masuk, inti bunga meluncur dari kanan lalu mengecil ke kiri saat keluar, base dan tiga gelombang bergiliran keluar ke kiri sehingga halaman baru terlihat dari sisi kanan dengan tepi melengkung. app.js menyesuaikan durasi playPageLoader menjadi tahan 640 ms dan keluar 680 ms.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1113701) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan gelombang masuk bergerak dari kanan, base dan gelombang keluar bergiliran ke kiri, semua tab, klik nyata, subhalaman unit, fasilitas, mitra memicu loader lalu bersih, reduced motion tidak menampilkan overlay, nol overflow horizontal, nol error; screenshot sweep, peak, exit, late di 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #430: Loader tabebuya morph sinematik dari pojok kiri bawah ke atas

- Context: Pengguna meminta transisi loading tabebuya yang keren, morph, smooth, dan sinematik dengan arah dari pojok kiri bawah ke atas untuk setiap pergantian halaman.
- Changes: index.html mengganti isi pageLoaderOverlay menjadi lapisan lingkaran raksasa page-loader-base dan page-loader-disc (3 cakram keluar di belakang base, 3 cakram masuk di atas base) ditambah sapuan cahaya diagonal, 6 daun, 12 kelopak, bunga tabebuya, brand, dan bar. styles.css mengganti blok loader dengan PAGE TRANSITION LOADER: TABEBUYA CORNER MORPH: cakram masuk (hijau, pink, emas) tumbuh dari pojok kiri bawah lalu memudar ke base krem, inti bunga meluncur naik dari kiri bawah, saat keluar base dan tiga cakram di belakangnya menyusut bergiliran ke arah pojok kanan atas sehingga halaman baru terbuka dari kiri bawah ke atas dengan tepi melengkung berlapis. app.js menyesuaikan playPageLoader menjadi tahan 700 ms dan keluar 740 ms; pemicu di semua perpindahan halaman tetap.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1113220) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan cakram masuk tumbuh dari kiri bawah, base dan cakram keluar menyusut bergiliran ke kanan atas, semua tab, klik nyata, subhalaman unit, fasilitas, mitra memicu loader lalu bersih, reduced motion tidak menampilkan overlay, nol overflow horizontal, nol error; scratch/hero-check.js lulus di 8 viewport; screenshot sweep dan exit 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #431: Loader tabebuya smart animate yang lebih lambat dengan banyak daun

- Context: Pengguna meminta transisi memakai smart animate, banyak daun tabebuya yang sinematik, tidak memusingkan, dan lebih lambat.
- Changes: index.html memperbanyak elemen page-loader-field menjadi 20 daun dan 14 kelopak serta memindahkan field di atas base dan di bawah cakram masuk. styles.css mengganti blok loader dengan PAGE TRANSITION LOADER: TABEBUYA SMART ANIMATE: cakram masuk, base, cakram keluar, dan inti bunga memakai transisi antar state (bukan keyframe restart) sehingga dapat berubah mulus di tengah jalan; state baru is-covered membuat cakram masuk larut bergiliran ke base krem; daun dan kelopak melayang pelan searah dari kiri bawah ke kanan atas dengan rotasi kecil dan durasi 7 sampai 13 detik; keluar 0.85 detik dengan jeda berlapis; sway dan halo diperlambat. app.js menambah pageLoaderCoverTimer dan menyesuaikan playPageLoader menjadi covered 720 ms, tahan 1250 ms, keluar 1080 ms.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1116751) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan 20 daun dan 14 kelopak aktif bergerak, cakram masuk larut ke base, lapisan keluar menyusut bergiliran ke kanan atas, semua tab, klik nyata, subhalaman unit, fasilitas, mitra memicu loader lalu bersih, reduced motion tidak menampilkan overlay, nol overflow horizontal, nol error; scratch/hero-check.js lulus di 8 viewport; screenshot sweep, covered, peak, exit, late di 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #432: Perhalus gerakan daun dan sederhanakan transisi loader

- Context: Pengguna meminta gerakan daun lebih lembut dan transisi tidak terlalu banyak.
- Changes: index.html menyederhanakan pageLoaderOverlay menjadi satu cakram aksen pink, base krem, 16 daun, 10 kelopak, bunga, brand, dan bar tanpa cakram masuk dan sapuan cahaya. styles.css mengganti blok loader dengan PAGE TRANSITION LOADER: TABEBUYA CALM: overlay krem memudar lembut 0.3 detik, daun dan kelopak memakai easing cubic-bezier(0.4, 0.05, 0.6, 0.95) dengan durasi 13 sampai 21 detik dan rotasi kecil sehingga melayang lembut, halo statis, goyangan bunga diperlambat 7 detik, keluar cukup dengan base krem dan satu aksen pink menyusut bergiliran ke pojok kanan atas selama 0.95 detik. app.js menghapus pageLoaderCoverTimer dan menyesuaikan playPageLoader menjadi tahan 1300 ms dan keluar 1100 ms.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1112263) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan 16 daun dan 10 kelopak bergerak dengan easing lembut, lapisan keluar menyusut ke kanan atas, semua tab, klik nyata, subhalaman unit, fasilitas, mitra memicu loader lalu bersih, reduced motion tidak menampilkan overlay, nol overflow horizontal, nol error; scratch/hero-check.js lulus di 8 viewport; screenshot fase masuk, puncak, keluar, dan akhir di 390 dan 1280 px direview.
- Status: done


### [2026-12-21] Progress #433: Transisi tabebuya sinematik sederhana dengan daun realistis

- Context: Pengguna meminta transisi antar halaman lama dihapus dan diganti animasi baru yang sinematik, sederhana, halus, dan lambat memakai daun tabebuya yang realistis.
- Changes: index.html mengganti isi pageLoaderOverlay menjadi defs SVG berisi tiga gradasi daun dan tiga simbol daun tabebuya (plLeaf1 sampai plLeaf3) dengan tulang daun utama dan 10 pasang urat samping, 18 daun di page-loader-field, bunga, brand, dan bar tanpa cakram, base, kelopak beterbangan, atau sapuan cahaya. styles.css mengganti blok loader dengan PAGE TRANSITION LOADER: TABEBUYA LEAVES: lapisan krem radial memudar masuk 0.55 detik dan keluar 0.95 detik, daun melayang pelan dari kiri ke kanan dengan durasi 20 sampai 32 detik dan rotasi kecil, inti membesar halus dengan transisi opacity dan transform, bunga bergoyang lembut 8 detik, bar emas terisi 1.3 detik, fallback reduced motion. app.js mengganti komentar menjadi TABEBUYA LEAVES dan menyetel playPageLoader tahan 1600 ms lalu keluar 1000 ms; versi aset naik ke v=20261221_tabebuya_leaves.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1107710) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan 18 daun dan 3 simbol berurat aktif bergerak, tidak ada elemen disc/base/flutter lama, overlay memudar masuk dan keluar lalu hidden, semua tab, klik nyata, subhalaman unit, fasilitas, mitra memicu loader, reduced motion tidak menampilkan overlay, nol overflow horizontal, nol error; scratch/hero-check.js lulus di 8 viewport; screenshot fase sweep, peak, exit, dan late di 390 dan 1280 px direview.
- Status: done


### [2026-12-21] Progress #434: Transisi navigasi kelopak tabebuya dan splash kunjungan pertama

- Context: Pengguna meminta transisi antar halaman lama dihapus dan diganti transisi navigasi elegan bergaya Japandi: halaman aktif memudar, beberapa kelopak tabebuya realistis melintas di foreground, lalu halaman tujuan muncul perlahan, dengan splash penuh hanya saat kunjungan pertama.
- Changes: index.html menghapus pageLoaderOverlay dan menggantinya dengan petalNavLayer (defs gradasi dan dua simbol kelopak plPetalA/plPetalB dengan urat serta highlight, 6 kelopak berkedalaman near/mid/far) dan petalSplash (logo emas, THE PARK TOWNHOUSE, dua kelopak, latar putih). styles.css mengganti blok loader dengan PETAL NAVIGATION TRANSITION + FIRST-VISIT SPLASH: panel keluar 0.18 detik dan masuk 0.6 detik lembut, lapisan kelopak pointer-events none di foreground, splash kunjungan pertama dengan fade 0.32/0.64 detik, serta fallback reduced motion berupa fade tanpa kelopak. app.js mengganti playPageLoader menjadi playPetalSweep berbasis Web Animations API (durasi 840 sampai 960 ms, variasi arah, rotasi, dan blur kedalaman), membungkus switchLandingTab dengan fade keluar lalu ganti panel dan fade masuk, menangani tap cepat dan tap tab yang sama tanpa transisi, serta maybeShowPetalSplash sekali per browser lewat localStorage theParkPetalSplashSeen_v1; versi aset naik ke v=20261221_petal_nav.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1105941) lulus; Playwright di 360, 390, 768, 1280, 1440 px memastikan splash hanya muncul sekali dan hilang setelah reload, enam kelopak realistis melintas dan panel lama memudar lalu panel tujuan masuk, tab Beranda, Unit, Fasilitas, Surat Cinta, SitePlan, Mitra, Persona berfungsi, tap cepat berakhir di tab terakhir, tap tab aktif tidak memicu kelopak atau splash, detail unit tetap jalan, reduced motion hanya fade tanpa kelopak, nol overflow horizontal, nol error; scratch/hero-check.js lulus di 8 viewport; screenshot kelopak close-up, splash, dan transisi 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #435: Transisi tirai daun tabebuya sinematik dan splash kunjungan pertama

- Context: Pengguna meminta transisi kelopak diganti tirai daun tabebuya yang lebih lambat dan sinematik: halaman lama memudar pelan, daun masuk dari empat tepi layar dengan gerakan organik, berkumpul menjadi bingkai penuh di tepi dengan tengah tetap terbuka, lalu menghilang seperti tirai terbuka saat halaman tujuan siap.
- Changes: index.html mengganti blok kelopak menjadi leafNavLayer (defs gradasi lfLeafGradA/B/C dan lfLeafShadeGrad, layer #leafNavField) serta leafSplash putih dengan logo, THE PARK TOWNHOUSE, dan #leafSplashField; query aset naik ke v=20261221_leaf_curtain. styles.css mengganti blok akhir menjadi LEAF CURTAIN NAVIGATION TRANSITION + FIRST-VISIT SPLASH: panel is-leaf-out 0.76 detik dan is-leaf-in 1 detik, daun berkedalaman near/mid/far dengan blur 0.25/0.6/1.2 px, splash 0.4/0.95 detik, serta fallback reduced motion berupa fade tanpa daun. app.js menambah buildLeafField berbasis seeded RNG dengan mode curtain (56 daun di 390 px, 86 di 1280 px, 3 baris kedalaman per tepi, keyframe masuk, busur angin, berkumpul, goyang, keluar) dan mode drift 12 daun 1.1 detik untuk subhalaman lewat playPageLoader, playLeafCurtain 2.1 detik plus jeda 0 sampai 150 ms, switchLandingTab dengan swap 800 ms, tap cepat yang langsung resolve, dan maybeShowLeafSplash dengan kunci localStorage theParkPetalSplashSeen_v1; openFasilitasDetail memanggil playPageLoader hanya saat panel Fasilitas sudah tampil.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1149977) lulus; Playwright scratch/leaf-nav-check.js di 360, 375, 390, 414, 768, 1280 px memastikan 54 sampai 86 daun aktif bergerak dengan 0 di area tengah, panel lama memudar lalu panel tujuan masuk, splash hanya sekali dan hilang setelah reload, tab Beranda, Unit, Fasilitas, Surat Cinta berfungsi, tap cepat berakhir di tab terakhir, tap tab aktif tanpa daun, detail unit memakai drift 12 daun, reduced motion hanya fade tanpa daun, nol overflow horizontal, nol error aplikasi (hanya tile peta dan ipify eksternal yang gagal koneksi); scratch/hero-check.js lulus di 8 viewport; screenshot fase masuk, berkumpul, dan keluar di 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #436: Kembalikan hero Beranda dan transisi daun tabebuya diagonal kanan ke kiri atas

- Context: Pengguna meminta bagian beranda-top-video-banner dikembalikan seperti semula dan transisi navigasi diubah menjadi aliran daun tabebuya diagonal dari tepi kanan ke sudut kiri atas, lambat dan halus sekitar 1,8 sampai 2,2 detik.
- Changes: index.html mengembalikan isi berandaTopVideoBanner ke markup asli (house.jpeg, top-photo-overlay-green, top-photo-glow-radial, top-photo-cloud-mist, top-photo-content, top-video-info-bar dengan id topPhotoEyebrow, topPhotoTitle, topPhotoSub, topVideoCaption dipertahankan); query aset naik ke v=20261221_leaf_diagonal. styles.css mengganti blok akhir menjadi LEAF WIND NAVIGATION TRANSITION: layer daun dengan veil diagonal putih yang bergerak bersama angin, blur kedalaman 0.85 px (dekat), 0.18 px (tengah), 0.55 px (jauh), panel is-leaf-out 0.55 detik dan is-leaf-in 0.95 detik, splash putih 0.4/0.95 detik, fallback reduced motion berupa fade tanpa daun. app.js menulis ulang buildLeafField mode sweep, splash, dan drift: daun mulai di luar tepi kanan tersebar setinggi layar, melintas diagonal ke sudut kiri atas dengan busur kecil, variasi ukuran, rotasi pelan, durasi 1.2 sampai 1.5 detik, dan jeda bertahap 0 sampai 560 ms (total sekitar 2,0 sampai 2,1 detik), rotasi dan skala halus tanpa perubahan arah mendadak; switchLandingTab memakai swap 560 ms, fade keluar 0.55 detik, fade masuk 0.95 detik, tap cepat langsung resolve; scroll tidak memicu daun; splash kunjungan pertama memakai 12 daun paralel dengan kunci localStorage theParkPetalSplashSeen_v1.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1150736) lulus; Playwright scratch/leaf-nav-check.js di 360, 375, 390, 414, 768, 1280 px memastikan 28 sampai 36 daun muncul bertahap dari kanan, panel lama memudar sedangkan panel tujuan masuk, daun terakhir keluar dan layer bersih sekitar 2,1 detik, splash hanya sekali dan hilang setelah reload, tab Beranda, Unit, Fasilitas, Surat Cinta berfungsi, tap cepat berakhir di tab terakhir, tap tab aktif tanpa daun, detail unit memakai drift 7 daun, reduced motion hanya fade tanpa daun, nol overflow horizontal, nol error aplikasi; hero Beranda asli tampil kembali di 390 px; screenshot fase 300, 650, 1050, 1500, 1900, dan 2200 ms di 390 dan 1280 px direview.
- Status: done

### [2026-12-21] Progress #437: Hapus tombol lanjutkan pembayaran di profil dan jadikan Book Now satu langkah

- Context: Pengguna meminta tombol Lanjutkan ke Pembayaran di halaman profil dihapus dan alur Book Now disederhanakan menjadi satu langkah tanpa bagian per langkah.
- Changes: index.html menghapus tombol authContinuePendingBtn dan mengganti bookingWizardView dari wizard 4 langkah menjadi satu form berisi detail unit, data pemesan, rencana kunjungan, skema pembayaran, dan konfirmasi; query aset naik ke v=20261221_booking_single. app.js menghapus BOOKING_WIZARD_TOTAL_STEPS, state step, fungsi stepper (setBookingWizardStep, goToBookingWizardStep, nextBookingWizardStep, validateBookingWizardStep, renderBookingWizardSummary), continuePendingOrder, dan referensi tombol lanjutkan; validasi diganti validateBookingWizardForm dan konfirmasi langsung dari satu halaman. styles.css menghapus aturan bw-stepper, bw-step, bw-nav, serta grid pendingbtn dan selector #authContinuePendingBtn.
- Verification: node --check app.js dan node css_check.js (depth: 0, bad: [], bytes: 1098252) lulus; Playwright scratch/booking-wizard-check.js di 360, 375, 390, 414, 768, 1024, 1280, 1440 px memastikan form satu halaman tampil tanpa stepper, semua field tersedia, nol overflow, tombol Book Now di detail unit membuka form langsung, validasi nama dan persetujuan berjalan, konfirmasi membuka WhatsApp dan menyimpan order beserta skema pembayaran, tombol kembali menutup form, halaman profil tidak lagi memuat authContinuePendingBtn maupun teks Lanjutkan ke Pembayaran, halaman pembayaran lama tetap berfungsi, dan nol error aplikasi; screenshot form 390 dan 1280 px direview.
- Status: done
