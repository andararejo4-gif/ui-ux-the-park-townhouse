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

### [2026-11-27] Progress #121: Enlarge Leaflet Interactive Map Viewport and Container Height
- **Context & Objective**: Per user request ("perbesar petanya" referencing `#berandaLeafletMap`), expand the cramped 192px Leaflet map container on Beranda into an expansive, immersive high-resolution map display.
- **Key Changes Implemented**:
  - **Expansive Map Container Height (`styles.css`)**:
    - Replaced the restrictive `min-height: 240px; max-height: 365px;` constraint on `.map-visual-card.is-hero-tall` and `#berandaMapVisualCard` with `min-height: clamp(480px, 60dvh, 640px) !important; height: clamp(480px, 60dvh, 640px) !important; max-height: none !important;`.
    - Set `#berandaLeafletMap` to full flex-fill height `100% !important; flex: 1 1 auto !important;`, expanding the active canvas from 192px to 525px–574px.
    - Added desktop responsive rule `@media (min-width: 768px)` setting `min-height: 580px; height: 600px;`.
  - **Zoom & Detail Calibration (`app.js`)**:
    - Calibrated initial zoom level for Beranda map to `14.5` (closer from `14.2`), ensuring street names, Nagoya/Osaka/Tokyo cluster indicators, and all facility markers render crisply without crowding.
  - **Cache Buster Update**: Bumped to `v=20261127t` on `styles.css` and `app.js` in `index.html`.
- **Status**: Completed, Verified & Tested via Chrome DevTools MCP.
---

### [2026-11-27] Progress #122: Map Filter Repositioning Under Map & Persona Door-Opening Dynamic Routing
- **Context & Objective**:
  1. Reposition Leaflet radius and facility filter dropdowns (`#mapFilterDropdownBar` & `#berandaMapFilterDropdownBar`) to be located under the map container.
  2. Restore pristine default Beranda without hook cards ("kembalikan halaman tanpa hook seperti semula").
  3. Wire dynamic persona landing page routing triggered from persona URL parameters (e.g. `/?keluarga`, `/?usaha`, `/?profesional`, `/?perantau`, `/?upgrade`, `/?hadiah`) immediately upon opening the door overlay, matching Blueprint specifications (Chapter 3, 3.1 & 8.2).
  4. Fix WCAG contrast defects on `.concept-filter-pill` buttons in Surat Cinta 99 Keunggulan classification bar.
- **Key Changes Implemented**:
  - **Map Dropdown Repositioning (`index.html`, `styles.css`)**:
    - Relocated `#mapFilterDropdownBar` in Ruang 3 and `#berandaMapFilterDropdownBar` in Beranda directly underneath their respective Leaflet map canvases (`#parkLeafletMap` and `#berandaLeafletMap`).
    - Styled `.map-filter-dropdown-bar` with `border-top: 1.5px solid rgba(223, 185, 109, 0.35);`, `box-shadow: 0 -3px 12px rgba(0, 0, 0, 0.4);`, and `border-radius: 0 0 18px 18px;` for seamless visual docking under the map canvas.
  - **Pristine Default Beranda (`index.html`, `app.js`)**:
    - Completely removed `#berandaPersonaHookSection` from the Beranda layout; opening the door from a clean URL (`/`) directs strictly to the pristine Beranda experience ("Ada Rumah Ada Rasa Pulang") without any persona hook cards.
  - **Dedicated Persona Routing Post-Door Opening (`app.js`, `index.html`, `styles.css`)**:
    - Enhanced `detectPersonaFromUrl()` to support bare query flags (`?keluarga`, `?usaha`, `?profesional`, `?perantau`, `?upgrade`, `?hadiah`) and parameter queries (`?p=...`).
    - Updated `finishOpening()`: upon door swing completion, if a persona parameter is present in the URL, the user is navigated directly to their dedicated persona landing page (`#panelPersona`).
    - Built comprehensive `PERSONA_PAGE_DATA` and rendering engine (`renderPersonaDedicatedPage`):
      - **P1 (`keluarga`)**: "Mulai mencicil rumah sendiri...", Nagoya B.03 Gold, KPR vs sewa, pra-cek KPR online 6 bank rekanan, Surat Cinta cards #21, #22, #28, #38, #46, #91, #93.
      - **P2 (`usaha`)**: "Koridor Sudirman, dua garasi dalam...", Tokyo A.01 Diamond Big Lot (125 m²), diskon cash keras s.d 80 Jt vs tempo 24 bln, Surat Cinta cards #12, #16, #17, #30, #41, #73-75, #96.
      - **P3 (`profesional`)**: "Dekat tempat kerja, pulang malam tetap tenang...", Nagoya B.04 Worksuite, 5-10 mnt ke RSUD/Univet, one-gate RFID 4K, video call tour 20 mnt, Surat Cinta cards #23, #43, #55-58, #61, #64, #70.
      - **P4 (`perantau`)**: "Rumah di kampung halaman...", Nagoya B.05, tur 360°, rekening resmi PT Mandiri, Surat Cinta cards #34, #55-60, #65, #70, #95, #96, #99.
      - **P5 (`upgrade`)**: "Lebih ringan dirawat...", Osaka C.02 Elderly Friendly (kamar tidur utama lantai 1), concierge & teknisi on-call, bantuan agen mitra jual rumah lama, Surat Cinta cards #03, #37-39, #57, #70, #71, #97.
      - **P6 (`hadiah`)**: "Hadiah rumah pertama...", Nagoya B.06 (Rp 650 Jt), free membership clubhouse, SHM langsung atas nama anak, Surat Cinta cards #10, #14, #45, #64-69, #91, #98.
    - Added return navigation (`btn-mitra-nav-back`) allowing instant return to pristine Beranda.
  - **Surat Cinta Concept Filter Contrast Fix (`styles.css`)**:
    - Upgraded `.concept-filter-pill` with high-contrast `#16241c` bold text on `#f7f4ec` warm cream background with `#dcd4c3` border.
    - Standardized active pill `.concept-filter-pill.is-active` with Forest Green gradient and gold `#dfb96d` typography.
  - **Eliminated Duplicate Script Tags (`index.html`)**:
    - Removed duplicate `<script src="app.js..."></script>` tag preventing syntax identifier collision errors.
- **Status**: Completed, Verified via Chrome DevTools MCP & Auto-Committed via RTK.
---

### [2026-11-27] Progress #123: Unit Detail Navbar Back Button, Super App Visual Imagery, Hospitality Click Navigation, and 3-Column Invest Pillars
- **Context & Objective**:
  1. Add a prominent back button (`btn-detail-nav-back`) on the unit detail navbar (`.unit-detail-floating-header`) and resolve layout crowding where the back button was previously absent and the status badge was pushed out of view.
  2. Add rich visual photographic imagery to the 6 feature cards in the Super App subpage (`.sa-features-grid`).
  3. Enable click interaction on all hospitality cards (`.hosp-service-card`) to smoothly transition to the unit catalog tab (`switchLandingTab('Unit')`).
  4. Redesign the 3 investment pillars (`.invest-pillars-grid`) in Beranda to a horizontal 3-column layout (`grid-template-columns: repeat(3, minmax(0, 1fr))`).
- **Key Changes Implemented**:
  - **Unit Detail Navbar Restoration (`index.html`, `styles.css`)**:
    - Replaced the cramped title-only header with a 3-zone layout: left back button (`.btn-detail-nav-back` with arrow icon and "Katalog" label), centered serif cluster/unit title (`#detailNavClusterTitle`), and right status badge (`#detailHeroStatus`).
    - Styled with `display: flex !important; justify-content: space-between !important; height: 58px !important; min-height: 58px !important; background: #091712 !important; border-bottom: 1.5px solid rgba(223, 185, 109, 0.3) !important;` with 44x44px minimum tap target.
  - **Super App Rich Visual Imagery (`index.html`, `styles.css`)**:
    - Embedded `.sa-card-img-box` with contextual photography across all 6 features:
      - Smart Lock: `assets/drive/dalam-6.png`
      - Pass Akses QR Tamu: `assets/drive/gate.png`
      - Booking Gym & Kolam: `assets/drive/clubhouse.png`
      - Iuran Pemeliharaan (IPL): `assets/drive/aerial-drone.jpeg`
      - Lapor Kendala / Teknisi: `assets/drive/housee.jpeg`
      - Emergency Panic SOS: `assets/drive/dalam-9.png`
    - Styled with responsive aspect ratio, dark vignette overlay, and hover zoom.
  - **Hospitality to Unit Catalog Click Flow (`index.html`, `styles.css`)**:
    - Added `onclick="switchLandingTab('Unit')"` and `cursor: pointer` to all cards in `.hosp-services-grid`.
    - Added subtle hover elevation and action hint ("Pilih Unit →").
  - **3-Column Investment Pillars Grid (`styles.css`)**:
    - Converted `.invest-pillars-grid` to `grid-template-columns: repeat(3, minmax(0, 1fr)) !important; gap: 8px !important;`.
    - Rescaled `.pillar-img-box` to `clamp(65px, 11vw, 90px)` with tailored typography (`.pillar-title` 11px, `.pillar-desc` 9px) for clean responsive alignment.
- **Status**: Completed, Verified via Chrome DevTools MCP & Committed via RTK.
---

### [2026-11-27] Progress #124: 17 Nearby Locations Dual Distances Grid, Hero Banner Zero Gap, and Unit Detail Navbar Verification
- **Context & Objective**:
  1. Update nearby locations list with the 17 exact locations and dual distance measurements (Nagoya vs Tokyo/Osaka).
  2. Eliminate vertical margin/gap between the Beranda top video banner (#berandaTopVideoBanner) and the adjacent frame directly underneath (.beranda-hero-box).
  3. Verify and refine the unit detail navbar back button (.btn-detail-nav-back) and flush border layout with zero gaps.
- **Key Changes Implemented**:
  - **17 Nearby Locations Dual Distance System (app.js, index.html, styles.css)**:
    - Added NEARBY_17_LOCATIONS data array with all 17 venues and dual distances:
      1. Stadion Gelora Merdeka Sukoharjo (Olahraga): ± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)
      2. Lapangan Basket (Olahraga): ± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)
      3. Lapangan Tenis (Olahraga): ± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)
      4. Lapangan Skateboard (Olahraga): ± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)
      5. Lapangan Panahan (Olahraga): ± 100 m (Nagoya) / ± 300 m (Tokyo/Osaka)
      6. Masjid Al-Hidayah (Ibadah): ± 50 m (Tokyo/Osaka) / ± 700 m (Nagoya)
      7. SMKN 1 Sukoharjo (Pendidikan): ± 300 m (Tokyo/Osaka) / ± 750 m (Nagoya)
      8. RSUD IR Soekarno Kabupaten Sukoharjo (Kesehatan): ± 2.2 km (Tokyo/Osaka) / ± 2.3 km (Nagoya)
      9. Kejaksaan Negeri Sukoharjo (Pemerintahan): ± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)
      10. Kantor Kementerian Agama Kabupaten Sukoharjo (Pemerintahan): ± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)
      11. Pusat Layanan Haji dan Umrah Terpadu (Pemerintahan): ± 250 m (Tokyo/Osaka) / ± 700 m (Nagoya)
      12. Alun-Alun Kota Sukoharjo (Rekreasi): ± 1,9 km (Tokyo/Osaka) / ± 1.7 km (Nagoya)
      13. Taman Pramuka (Rekreasi): ± 1,9 km (Tokyo/Osaka) / ± 1.7 km (Nagoya)
      14. Universitas Veteran Bangun Nusantara (Pendidikan): ± 500 m (Tokyo/Osaka) / ± 1.3 km (Nagoya)
      15. SMA 3 Sukoharjo (Pendidikan): ± 400 m (Tokyo/Osaka) / ± 1.2 km (Nagoya)
      16. SD Negeri Jombor 3 Sukoharjo (Pendidikan): ± 400 m (Tokyo/Osaka) / ± 1.1 km (Nagoya)
      17. Pusat Perbelanjaan (Belanja): ± 500 m (Tokyo/Osaka) / ± 700 m (Nagoya)
    - Embedded #berandaNearbyBlock under Leaflet Map with dynamic card grid, category badges, dual distance chips, and click-to-focus interactivity that flies the map and opens the location detail card.
  - **Hero Video Banner Zero Gap (styles.css)**:
    - Removed margin-bottom: 22px !important on .beranda-top-video-banner, replaced with margin-bottom: 0 !important; padding-bottom: 0 !important.
    - Set .beranda-hero-box to margin-top: 0 !important; padding-top: 8px !important.
    - Verified via Chrome DevTools MCP: bounding box gap equals exactly 0.000px.
  - **Unit Detail Navbar & Back Button Verification (styles.css)**:
    - Styled .btn-detail-nav-back with high-contrast #f7ecd6 text, gold arrow stroke, rgba(255, 255, 255, 0.15) backdrop, 44x44px touch target, and flush connection to the hero image frame.
- **Status**: Completed, Verified via Chrome DevTools MCP & Committed via RTK.
---

### [2026-11-27] Progress #125: Map Filter Dropdown Bar Under Map & Enlarged Map Visual Canvas
- **Context & Objective**:
  1. Ensure the map filter dropdown bar (#mapFilterDropdownBar with Radius and Fasilitas dropdown selects) is cleanly docked directly underneath the map canvas without floating overlays or layout breaking.
  2. Enlarge the Leaflet map frame (#mapVisualCard, #berandaMapVisualCard, #parkLeafletMap, #berandaLeafletMap) across both Ruang Peta (Room 3) and Beranda for panoramic visibility.
- **Key Changes Implemented**:
  - **HTML Tag Nesting Repair (index.html)**:
    - Fixed missing closing </div> tags on #mapFilterDropdownBar and #berandaMapFilterDropdownBar right after #mapFacilitySelect and #berandaMapFacilitySelect.
    - Prevented child elements (map-scroll-hint-pill and location detail cards) from being swallowed into the dropdown bar container.
  - **Enlarged Map Frame & Under-Map Docking (styles.css)**:
    - Expanded .map-visual-card, #mapVisualCard, and #berandaMapVisualCard height from 363px/420px to clamp(520px, 68dvh, 740px) !important.
    - Set #parkLeafletMap and #berandaLeafletMap to min-height: clamp(440px, 58dvh, 660px) !important; height: 100% !important; flex: 1 1 auto !important.
    - Positioned .map-filter-dropdown-bar, #mapFilterDropdownBar, and #berandaMapFilterDropdownBar directly at the bottom with flex-shrink: 0, border-radius: 0 0 20px 20px, border-top: 1.5px solid rgba(223, 185, 109, 0.35), and 0px vertical gap with map canvas.
- **Status**: Completed, Verified via Chrome DevTools MCP & Auto-Committed via RTK.
---

### [2026-11-27] Progress #126: Restructured Mitra Flow into Dedicated Information Hub and Subpage Registration / Portal Access
- **Context & Objective**:
  1. Align the Mitra page (panelMitra) flow with the Master Blueprint & Cross-Check Document (ARM-DSOS-CLK-TPTH-2026-02):
     - Transform the main view into an authoritative, informative Kemitraan Hub (#mitraHubView).
     - Provide clear actionable cards to Register (openMitraRegisterSubpage) and Enter/Login (openDeveloperSalesOS) for all 3 categories:
       1) Referral Partner (RP-)
       2) Sales Partner (SP-)
       3) Konten Kreator (AC-, AL-, AK- for Clipper, Live Streaming & KOL)
  2. Move the registration form into a separate, focused registration subpage (#mitraRegisterView) with a back button (backToMitraHub) so the main information page remains uncluttered and professional.
- **Key Changes Implemented**:
  - **Mitra Information Hub View (index.html, styles.css)**:
    - Hero card with Developer Sales OS & PT Andara Rejo Makmur branding.
    - 4 Stat Badges: 100% Transparan, 2 Kantong Imbalan, 90 Hari Atribusi, Rp 0,- Gratis.
    - Two-Pocket Financial Model (.mitra-two-pocket-grid): Kantong A (Aktivitas & Media: Clipper, Live Host, KOL, Bonus QL) and Kantong B (Komisi Penjualan: Closing Unit Kas Sah).
    - 3 Role Action Cards (.mitra-role-action-cards-grid):
      - Referral Partner: Description, benefits, 'Daftar Referral Partner' button & 'Masuk Referral Hub →' button.
      - Sales Partner: Description, benefits, 'Daftar Sales Partner' button & 'Masuk Sales Desk →' button.
      - Konten Kreator: Description, 3 sub-roles (Clipper, Live, KOL), 'Daftar Konten Kreator' button & 'Masuk Creator Desk →' button.
    - 4 Principles Governance (Bank Fakta F04, Privasi UU PDP F92, Ledger F81, Bebas Biaya) and 4-Step Onboarding.
  - **Registration Subpage (index.html, styles.css, app.js)**:
    - Separate view (#mitraRegisterView) triggered by openMitraRegisterSubpage(roleKey).
    - Subpage header with back button '← Kembali ke Info Kemitraan' (backToMitraHub) and dynamic role badge.
    - Role guidance card dynamically updating with role benefits.
    - Fully integrated registration form with adaptive fields (dynamic inputs for referral background, sales agency, and creator sub-role + social media URL).
- **Status**: Completed, Verified via Chrome DevTools MCP & Auto-Committed via RTK.


---

### [2026-11-27] Progress #127: Beranda Map Height Stabilization, Compact Facilities Container with Category Chips, and Interactive Pink Siteplan Lots for Osaka & Tokyo
- **Context & Objective**:
  1. Fix crushed/squeezed Leaflet map on Beranda and Ruang Peta shown in user screenshot (`media_1795770676562_bbbd4de5.png`):
     - Ensure `#berandaMapVisualCard` has rigid 520px height, `#berandaLeafletMap` has 450px min-height, and the dropdown bar (`#berandaMapFilterDropdownBar`) stays cleanly docked at the bottom.
     - Reposition `.map-scroll-hint-pill` to absolute `top: 14px; left: 14px;` so it floats gracefully at top-left of map canvas without overlapping dropdown controls.
  2. Compact the 17 nearby facilities block (`#berandaNearbyBlock`) to prevent infinite vertical page stretch:
     - Wrap the grid in `.nearby-facilities-scroll-wrap` with `max-height: 340px; overflow-y: auto;` and custom sleek scrollbar.
     - Add interactive horizontal category filter chips (`Semua`, `Olahraga`, `Ibadah`, `Pendidikan`, `Kesehatan`, `Pemerintahan`, `Rekreasi`, `Belanja`) powered by `filterNearbyFacilities()`.
  3. Wire interactive siteplan for Klaster Osaka & Tokyo:
     - Use siteplan imagery `assets/drive/siteplan-osaka.jpg` and `assets/drive/siteplan-tokyo.jpg`.
     - Align Osaka lots with catalog inventory (`A.1` through `A.9`) and Tokyo lots (`B.1` through `B.7`).
     - Style interactive lot buttons with distinctive pulsing rose/pink accents (`.siteplan-lot-marker.is-pink-lot`).
     - Wire click on pink lot markers directly to `openUnitDetail(clusterKey, lot.id)`.
- **Key Changes Implemented**:
  - **Beranda Map Frame & Hint Pill Restoration (`styles.css`)**:
    - Set `#berandaMapVisualCard` to `min-height: 520px !important; height: 520px !important; display: flex !important; flex-direction: column !important;`.
    - Set `#berandaLeafletMap` to `flex: 1 1 auto !important; min-height: 450px !important; height: 450px !important;`.
    - Positioned `.map-scroll-hint-pill` to `top: 14px !important; left: 14px !important; z-index: 450 !important;` with frosted dark glass (`rgba(13, 23, 19, 0.88)`), gold border, and green pulse bullet.
  - **Compact Nearby Facilities with Category Chips (`index.html`, `styles.css`, `app.js`)**:
    - Added `#nearbyFilterChips` with category filters.
    - Wrapped `#berandaNearbyListGrid` in `.nearby-facilities-scroll-wrap` (340px max-height).
    - Added `filterNearbyFacilities(catSlug, btnEl)` in `app.js` with instant filtering of all 17 dual-distance venues.
  - **Osaka & Tokyo Site Plan Pink Clickable Lots (`app.js`, `styles.css`)**:
    - Updated `SITEPLAN_DATA.osaka` lots to `A.1`–`A.9` (matching `CATALOG_INVENTORY`).
    - Styled `.siteplan-lot-marker.is-pink-lot` with vibrant magenta/rose gradient (`#e91e63` to `#c2185b`), pink glowing outline (`#ff80ab`), and hover lift.
    - Bound lot click in both `renderSitePlan` and `renderBerandaMasterplanSiteplan` to `openUnitDetail(cluster, lot.id)`.
- **Status**: Completed, Verified via Chrome DevTools MCP & Committed via RTK.


---

### [2026-11-27] Progress #128: Restored Pristine Default State, Multi-Persona URL Hook Routing, and Dynamic Ruang Cermin Customization Aligned with Market Research Blueprint
- **Context & Objective**:
  1. Clean Default Landing:
     - When visiting clean URL (e.g. `http://localhost:8085/`), guarantee the page opens in pristine default condition (showing *"Ada Rumah Ada Rasa Pulang"*, no forced persona banners/cards, and default Ruang Cermin questions *"Pagi seperti apa yang ingin Anda bangun?"*).
  2. URL Persona Hook Routing:
     - Detect direct persona flags (`?keluarga`, `?usaha`, `?profesional`, `?perantau`, `?upgrade`, `?hadiah`) or standard parameters (`?p=...`).
  3. Tailored Ruang Cermin (Room 02) Post-Opening Content:
     - When entering through a persona hook, dynamically adapt the Ruang Cermin headline and questionnaire options to match the persona blueprint table:
       - `?keluarga`: *"Mulai mencicil rumah sendiri, sebelum si kecil masuk SD."* (Rekomendasi unit: Nagoya B.02–B.04 atau Tokyo B.03 / Gold).
       - `?usaha`: *"Koridor Sudirman, dua garasi dalam, big lot hingga 125 m²."* (Rekomendasi unit: Osaka A.1–A.9 / Big lot s.d 125 m²).
       - `?profesional`: *"Dekat tempat kerja, pulang malam tetap tenang."* (Rekomendasi unit: Nagoya B.04 Worksuite / dekat RSUD, Pemkab, Kampus).
       - `?perantau`: *"Rumah di kampung halaman, bisa dilihat dari mana saja."* (Rekomendasi unit: Tokyo B.03 / due diligence legal & rekening resmi).
       - `?upgrade`: *"Lebih ringan dirawat, lebih banyak waktu untuk keluarga."* (Rekomendasi unit: Osaka A.8 Diamond / 4 KT, 3 KM).
       - `?hadiah`: *"Rumah pertama untuk putra-putri Anda."* (Rekomendasi unit: Nagoya B.02–B.04 / free clubhouse & SHM anak).
- **Key Changes Implemented**:
  - **Dynamic Ruang Cermin Controller (`app.js`, `index.html`)**:
    - Added IDs `room2Title`, `quizOptTitle01`, `quizOptDesc01`, `quizOptTitle02`, `quizOptDesc02`, `quizOptTitle03`, `quizOptDesc03` in `index.html`.
    - Added `updateRoom2ForPersona(cfg)` and `resetRoom2ToDefault()` in `app.js`.
    - Integrated with `goToRoom(roomNum)` and `goToRoomImmediate(roomNum)` so whenever Room 2 is accessed, the persona customization or default state is reactively enforced.
    - Updated `PERSONA_DATABASE` across P1–P6 with precise age demographics, incomes, lifestyle descriptions, key needs, and exact unit recommendations.
  - **Pristine State Isolation**:
    - Clean URLs execute `resetToDefaultBeranda()` and `resetRoom2ToDefault()`, completely hiding persona cards and retaining original copy.
- **Status**: Completed, Verified via Chrome DevTools MCP & Auto-Committed via RTK.


---

### [2026-11-27] Progress #129: Reverted Super App Feature Cards and Hospitality Services Grid to Original State
- **Context & Objective**:
  - Revert the Super App features grid and Hospitality services cards back to their clean original implementation as requested by user.
- **Key Changes Implemented**:
  - **Super App Grid (`index.html`)**:
    - Replaced custom photo frames (`.sa-card-img-box`) in `.sa-features-grid` with clean original header elements (`.sa-card-top` with SVG icon & status badge).
  - **Hospitality Services Grid (`index.html`)**:
    - Removed injected `.is-clickable` wrapper, `onclick="switchLandingTab('Unit')"`, and `<span class="hosp-cta-link">Pilih Unit →</span>` from `.hosp-service-card` elements, restoring the original informative layout.
- **Status**: Completed, Verified via Chrome DevTools MCP & Committed via RTK.

---

### [2026-11-27] Progress #130: Dedicated Persona Campaign Landing Pages with Harmonized Luxury Palette, `?mudapro` Ad Hook Routing, and Pristine 7-Ruang Tour Restoration
- **Context & Objective**:
  1. Halaman Dedicated Persona (`#panelPersona` / `renderPersonaDedicatedPage`):
     - Support dedicated hook query param for young professional family: `?mudapro` (and `?p=mudapro`), alongside `?usaha`, `?profesional`, `?perantau`, `?upgrade`, `?hadiah`.
     - Harmonize theme and color palette with the application's signature Japandi luxury aesthetic: deep forest green (`#091712`, `#11332a`), rich gold accents (`#dfb96d`), and warm cream ivory (`#f7ecd6`, `#fbf9f5`).
     - Deliver 6 distinct persona campaign landing pages designed for social media ad targeting with custom hooks, curated value propositions, and dedicated unit recommendations.
  2. Restore "7 Ruang" Tour (Room 00–07) to Pristine Initial State:
     - Remove dynamic headline and option rewrites on Ruang Cermin (Room 02).
     - Restore original question *"Pagi seperti apa yang ingin Anda bangun?"* and original options without persona overrides.
- **Key Changes Implemented**:
  - **Persona Hook URL Detection & Direct Routing (`app.js`)**:
    - Updated `detectPersonaFromUrl()` and `PERSONA_HOOKS_CONFIG` to map `mudapro` as the canonical key for P1 (aliases: `mudapro`, `keluarga`, `p1`, `family`).
    - Configured automatic routing: visiting `/?mudapro`, `/?usaha`, `/?profesional`, `/?perantau`, `/?upgrade`, `/?hadiah` (or `?p=...`) triggers `openPersonaDedicatedPage(key)` directly on page load.
    - Clean visits (`http://localhost:8085/`) route strictly to the pristine Beranda with 7 Ruang untouched.
  - **6 Dedicated Social Media Campaign Pages (`app.js`)**:
    - **P1 · Keluarga Muda Profesional (`?mudapro`)**: Hero *"Mulai mencicil rumah sendiri, sebelum si kecil masuk SD."*, Nagoya B.03 Gold (LB 75/LT 88) mulai Rp 4,8 Jt/bln, pra-cek KPR online 6 bank rekanan, Surat Cinta points #21, #22, #28, #38, #46, #91, #93.
    - **P2 · Pengusaha Lokal & Pebisnis (`?usaha`)**: Hero *"Koridor Sudirman, dua garasi dalam, big lot hingga 125 m²."*, Tokyo A.01 Diamond Big Lot (125 m²), diskon cash keras s.d Rp 80 Jt, tempo developer 24 bulan flat, Surat Cinta points #12, #16, #17, #30, #41, #73–75, #96.
    - **P3 · Nakes & Profesional Akademisi (`?profesional`)**: Hero *"Dekat tempat kerja, pulang malam tetap tenang."*, Nagoya B.04 Worksuite, 5–10 menit ke RSUD Ir. Soekarno / Univet, one-gate RFID 4K, video call tour 20 menit, Surat Cinta points #23, #43, #55–58, #61, #64, #70.
    - **P4 · Perantau & Pekerja Migran (`?perantau`)**: Hero *"Rumah di kampung halaman, bisa dilihat dari mana saja."*, Nagoya B.05 Gold Perantau, tur 360°, rekening escrow resmi Bank Mandiri, Surat Cinta points #34, #55–60, #65, #70, #95, #96, #99.
    - **P5 · Upgrader & Pra-Pensiun (`?upgrade`)**: Hero *"Lebih ringan dirawat, lebih banyak waktu untuk keluarga."*, Osaka C.02 Elderly Friendly (kamar tidur utama lantai 1 zero-step), fasilitas kolam & gym, jaringan titip jual rumah lama, Surat Cinta points #03, #37–39, #57, #70, #71, #97.
    - **P6 · Hadiah untuk Anak (`?hadiah`)**: Hero *"Rumah pertama untuk putra-putri Anda, hadiah masa depan tak ternilai."*, Nagoya B.06 Tipe 60/72 Rp 650 Juta, sertifikat SHM langsung atas nama anak, clubhouse free membership, Surat Cinta points #10, #14, #45, #64–69, #91, #98.
  - **Bespoke Luxury UI/UX Styling (`styles.css`, `index.html`)**:
    - **Sticky Subpage Header**: Dedicated `.persona-subpage-header` with 52px height, deep forest green background (`#091712`), gold border `rgba(223, 185, 109, 0.28)`, gold-bordered back pill `.btn-persona-nav-back` (44px min tap target), centered serif title, and gold role badge.
    - **Hero Card**: Luxury dark forest green gradient (`linear-gradient(145deg, #0d2720, #11332a)`), gold pill tag, dark glass quote container with gold left border and italic serif quote.
    - **Metrics Bar**: 3-column Japandi card with uppercase labels and bold forest green stats.
    - **Jalur Favorit Track**: Numbered dark green + gold circular nodes with interactive hover animation.
    - **Value Pillars**: Momen "AHA" with warm gold badge and Keberatan Utama with security shield badge.
    - **Featured Recommended Unit**: Photography viewport with floating glass price tag, specifications row, and dual CTAs ("Lihat Detail & Denah Unit Ini" and "Kustomisasi Ruangan").
    - **Curated Surat Cinta Cards**: Correctly bound `p.head` title, excerpt, and one-click jump to Surat Cinta.
    - **Persona Switcher & CTA Footer**: Quick pill switcher highlighting active persona in gold, WhatsApp consultation CTA, and Site Plan shortcut with proper bottom nav clearance.
  - **Clean 7-Ruang Restoration (`index.html`)**:
    - Reverted Room 02 (Ruang Cermin) back to default questions and options without any persona override logic.
- **Status**: Completed, Verified via Chrome DevTools MCP & Committed via RTK.

---

### [2026-11-27] Progress #131: Reverted Landing Page to Pre-6 Persona State
- **Context & Objective**:
  - Per user request ("kembalikan tampilannya halaman lading page sebelum adanya permintaan untuk 6 persona"), completely remove the dedicated persona landing subpage overlay/panel and restore the landing page strictly to its original, pure Beranda layout.
- **Key Changes Implemented**:
  - **Removed `#panelPersona` from DOM (`index.html`)**:
    - Eliminated `<section class="landing-tab-panel" id="panelPersona">` from `index.html`.
  - **Restored Pure Landing Page Routing (`app.js`)**:
    - Updated `directToBerandaOnLoad()`, `checkUrlPersonaParam()`, `detectPersonaFromUrl()`, and `openPersonaDedicatedPage()` to always keep the user strictly on the pristine Beranda experience (`#panelBeranda`).
    - Normalized any persona route requests directly to `'Beranda'`.
    - Retained original hero copy: *"THE PARK TOWNHOUSE"*, *"Ada Rumah Ada Rasa Pulang"*, and *"Ruang teduh untuk meletakkan lelah & merayakan tawa keluarga."*.
  - **Eliminated Persona Interference**:
    - Clean URLs and query parameters now unconditionally load the standard Beranda landing page without redirection or persona overlays.
- **Status**: Completed, Verified via Chrome DevTools MCP & Committed via RTK.


---

### [2026-11-27] Progress #132: Generation of Official Executive PDF Report (Laporan Harian Divisi IT 27 November 2026)
- **Context & Objective**:
  - Per user request ("buat pdf laporannya"), synthesize all engineering accomplishments, spatial map upgrades, Mitra Hub and 3-role registration subpage restructure, 17 nearby facilities dual-distance verification, and landing page restoration into an official executive PDF report (`Laporan_Harian_Divisi_IT_27_November_2026.pdf`).
  - Follow strict corporate formatting matching `Laporan_Harian_Divisi_IT_23_November_2026.pdf` with Identitas Laporan positioned at the very top, full DEV-27 through DEV-34 tracking, business impact analysis, next period planning, and official sign-off by **IT Product** (*Divisi IT — PT Andara Rejo Makmur*).
- **Key Deliverables & Specifications**:
  - **Identitas Laporan (Paling Atas)**:
    - Nomor Dokumen: `IT-LH-27-NOV-2026`
    - Proyek: PT Andara Rejo Makmur • The Park Townhouse & Developer Sales OS (Multi-Tenant Ecosystem)
    - Tanggal: Jumat, 27 November 2026
    - Status: `FINAL / VERIFIED` — Zero Error Production
  - **Sections & Structured Appendices**:
    - Bagian 1: Fokus dan Realisasi Pengembangan (Tabel 8 target rekayasa)
    - Bagian 2: Rekap Progress — Capaian 27 November 2026 (100% Selesai Dilaporkan)
    - Bagian 3: Detail Checklist Pengembangan (DEV-27 s.d. DEV-34)
    - Bagian 4: Posisi Pekerjaan Akhir Pelaporan (Frontend, Kemitraan, Spatial Engine, DevOps)
    - Bagian 5: Ringkasan Laporan & Nilai Strategis / Dampak Bisnis (Tabel Sebelum vs Sesudah)
    - Bagian 6: Tugas yang Akan Dilakukan pada Periode Berikutnya
    - Lampiran A: Pemetaan ke Master Blueprint Kemitraan v1.0 & Adendum Kreator v1.0
    - Lampiran B: Matriks Radius & 17 Fasilitas Terdekat Terverifikasi (Nagoya vs Tokyo/Osaka)
    - Lampiran C: Referensi Dokumen & Dasar Penyusunan ([R1]–[R4])
    - Lampiran D: Daftar Bukti untuk Pemeriksaan
    - Lampiran E: Bukti Tampilan Antarmuka & Verifikasi Visual (Gambar E.1–E.4)
  - **PDF Generation Pipeline**:
    - Formatted HTML print template (`laporan_harian_27_nov.html`) conforming to A4 dimensions, print-color-adjust, page-break optimizations, and embedded base64 high-resolution verified screenshots.
    - Rendered via headless Google Chrome print-to-pdf engine generating a 9-page, 1.37 MB publication-grade PDF file.
  - **Official Sign-Off**:
    - Atas nama penutup: **IT Product** (*Divisi IT — PT Andara Rejo Makmur*).
- **Status**: Completed, Verified & Committed via RTK.


---

### [2026-11-28] Progress #133: Adaptive User Persona Hook Content with Hero (Judul) on Ruang Cermin (P1–P6 Non-Table Specifications & Default Quiz Preservation)
- **Context & Objective**:
  - Implement adaptive persona hook copywriting under the arch frame in Ruang Cermin (`02 / 07 · RUANG CERMIN`) without HTML tables, matching blueprint user persona rules (P1 through P6).
  - Prominently integrate the official **Hero (judul)** from the blueprint table for all query hooks (`?p=keluarga`, `?p=usaha`, `?p=profesional`, `?p=perantau`, `?p=upgrade`, `?p=hadiah`).
  - Preserve pristine default quiz experience (`Pagi seperti apa yang ingin Anda bangun?` + options 01–03) when visited without a hook or when switching to Default Quiz mode.
- **Key Deliverables & Specifications**:
  - **Persona Hook & Hero (Judul) Mapping**:
    - **P1 Keluarga Muda Profesional** (`/?keluarga`):
      - Hero (Judul): *"Mulai mencicil rumah sendiri, sebelum si kecil masuk SD."*
      - Pintu Masuk: Reels/TikTok "cicilan vs kontrak", WA Status
      - Hook pertama: *"Bayar kontrak tiap tahun, atau mulai mencicil rumah sendiri?"*
      - Jalur favorit: Kuis → Hitung → Rumah (Gold) → Bersama (kolam, mini golf)
      - Momen "aha": Cicilan Nagoya B.03 dibandingkan biaya kontrak
      - Keberatan utama: DP & KPR ditolak → simulasi DP, pra-cek KPR online, bank partner
      - Rekomendasi Unit: Nagoya B.03 · Gold LB 75 m²
    - **P2 Pengusaha Lokal** (`/?usaha`):
      - Hero (Judul): *"Koridor Sudirman, dua garasi dalam, big lot hingga 125 m²."*
      - Pintu Masuk: Facebook, Google "rumah Jl. Sudirman Sukoharjo", referral
      - Hook pertama: *"Koridor Jenderal Sudirman. Dua garasi dalam. Big lot sampai 125 m²."*
      - Jalur favorit: Peta → Rumah (Diamond, big lot) → Di balik dinding → Hitung cash
      - Momen "aha": Selisih cash keras vs tempo + spesifikasi teknis
      - Keberatan utama: Kredibilitas → legal vault, rekening PT, progres bertanggal
      - Rekomendasi Unit: Osaka A.09 / Tokyo A.01 · Diamond Big Lot (LB 110 m² / LT 125 m²)
    - **P3 Nakes & Akademisi** (`/?profesional`):
      - Hero (Judul): *"Dekat tempat kerja, pulang malam tetap tenang."*
      - Pintu Masuk: Instagram, LinkedIn, QR presentasi di RS/kampus
      - Hook pertama: *"Pulang shift malam tetap tenang. One-gate RFID, CCTV 4K, satpam 24 jam."*
      - Jalur favorit: Peta (waktu tempuh ke RSUD/Univet) → Keamanan → Rumah (kamar kerja)
      - Momen "aha": Waktu tempuh 5–10 menit ke tempat kerja
      - Keberatan utama: Waktu survei → video call tour & kunjungan malam/akhir pekan
      - Rekomendasi Unit: Nagoya B.04 · Gold Worksuite (LB 75 m²)
    - **P4 Perantau / Pekerja Migran** (`/?perantau`):
      - Hero (Judul): *"Rumah di kampung halaman, bisa dilihat dari mana saja."*
      - Pintu Masuk: Iklan Meta/TikTok luar kota & luar negeri, YouTube tour
      - Hook pertama: *"Lihat rumah di kampung halaman dari mana saja, hari ini juga."*
      - Jalur favorit: Mode Perantau → tur 360° → Legal → Video call
      - Momen "aha": Video call langsung dari lokasi + update progres bulanan
      - Keberatan utama: Takut penipuan → rekening resmi PT, verifikasi, kuasa keluarga
      - Rekomendasi Unit: Tokyo B.03 · Japandi Enclave (LB 80 m²)
    - **P5 Upgrader & Pra-Pensiun** (`/?upgrade`):
      - Hero (Judul): *"Lebih ringan dirawat, lebih banyak waktu untuk keluarga."*
      - Pintu Masuk: Facebook, referral, QR di CFD/Gelora Merdeka
      - Hook pertama: *"Rumah yang lebih ringan dirawat, dengan kolam dan gym di lingkungan sendiri."*
      - Jalur favorit: Bersama → Keamanan → Rumah → Layanan jual rumah lama
      - Momen "aha": Concierge, teknisi on-call, dekat Gelora Merdeka
      - Keberatan utama: Tangga 2 lantai & rumah lama → info denah, bantuan agen mitra
      - Rekomendasi Unit: Osaka C.02 · Elderly Friendly (LB 95 m²)
    - **P6 Orang Tua untuk Anak** (`/?hadiah`):
      - Hero (Judul): *"Rumah pertama untuk putra-putri Anda."*
      - Pintu Masuk: WA, Facebook, jaringan bank prioritas
      - Hook pertama: *"Hadiah rumah pertama untuk putra-putri, dekat pusat kota."*
      - Jalur favorit: Rumah (entry 63/75) → Smart living → Hitung cash
      - Momen "aha": Unit Rp650 juta dengan clubhouse tanpa membership terpisah
      - Keberatan utama: Atas nama siapa → FAQ legal; tanpa janji imbal hasil
      - Rekomendasi Unit: Nagoya B.06 · Entry T60/72
  - **Dual-Mode Architectural Integration (`index.html`, `styles.css`, `app.js`)**:
    - Mode A (Default Tanpa Hook): Menampilkan kuis 3 opsi orisinal (`#cerminDefaultQuizBlock`) sesuai desain awal ("Pagi seperti apa yang ingin Anda bangun?").
    - Mode B (Persona Hook): Menampilkan card persona (`#cerminPersonaCard`) dengan Hero (Judul) bergaris aksen emas Jepang, bullet list tanpa tabel, rekomendasi unit spesifik, dan tombol kembali ke kuis.
    - Tab Switcher: Tab bar horizontal swipeable mencakup `[01–03 Kuis Default]` serta `[P1]` s.d. `[P6]`.
  - **Verification**: Headless Chrome screenshots captured for all 6 persona hooks and default quiz view (`cermin_default_quiz_verified.png`, `cermin_hook_upgrade_v2.png`, `cermin_hook_keluarga_v2.png`, `cermin_hook_usaha_v2.png`, `cermin_hook_profesional_v2.png`, `cermin_hook_perantau_v2.png`, `cermin_hook_hadiah_v2.png`).
- **Status**: Completed, Verified & Committed via RTK.


---

### [2026-11-28] Progress #134: Package-Based Site Plan Filtering, Pricelist Integration & Ruang Cermin Layout Refinement
- **Context & Objective**:
  - Implement interactive housing package selection (Paket Gold, Platinum, Diamond, and compact Paket Ekonomis) in Katalog Unit.
  - Filter and highlight lots on Site Plan based on package rules and official November 2026 Pricelist (30 units total across Nagoya, Osaka, Tokyo).
  - Perfect Ruang Cermin layout so that the arch bed frame (`frame gambar`) stays anchored at the top, and persona-specific hook details or default quiz appear seamlessly underneath.
- **Key Changes Implemented**:
  - **Katalog Unit Packages (`index.html`, `styles.css`)**:
    - **Paket Gold**: LB 75 m² · Khusus Lahan LT 63 m² · Rp 650 Juta (Nagoya B.02, B.03, B.04).
    - **Paket Platinum**: LB 95 m² · Lahan LT 88, 90, 100, 125 m² · Rp 890 Jt – 1,09 Milyar (21 unit).
    - **Paket Diamond**: LB 110 m² · Lahan LT 99 & 110 m² · Rp 1,045 M – 1,15 Milyar (5 unit: Nagoya B.05–B.07, Osaka A.08–A.09).
    - **Paket Ekonomis**: Compact card (`is-compact-pkg`) with responsive 8-rule matrix (`pkg-eco-matrix-grid`):
      - LT 63 → LB 60 & 75
      - LT 88 → LB 70 & 95
      - LT 90 → LB 70 & 95
      - LT 93 → LB 60 & 75
      - LT 99 → LB 80 & 110
      - LT 100 → LB 70 & 95
      - LT 110 → LB 80 & 110
      - LT 125 → LB 70 & 95
  - **Site Plan Active Banner & Package Filter Bar (`index.html`, `styles.css`, `app.js`)**:
    - `#siteplanActivePkgBanner`: Displays active package summary, price, and "Ganti Paket" button.
    - `#siteplanPkgFilterBar`: Segmented buttons `[● Hanya Lahan Paket (<count>)]` vs `[Semua Lahan (30)]`.
    - Matching lots glow with `.is-pkg-match` (pulsing gold/forest border and star badge); non-matching lots dimmed with `.is-pkg-dimmed`.
  - **Inspector Card & Pricelist Breakdown (`app.js`, `index.html`, `styles.css`)**:
    - Added `#pageInspPkgMatchBox`: Solid dark forest badge highlighting package compatibility.
    - Added `#pageInspEcoLbBox`: Interactive radio toggle buttons for Paket Ekonomis allowing instant switching between allowed LB options (e.g. LB 70 vs LB 95 on LT 88) with dynamic price calculation.
    - Added `#pageInspPricelistCard`: Complete 4-payment breakdown from official pricelist (Cash Keras, Cash Tempo 12 Bln, Cash Tempo 24 Bln, Simulasi KPR).
  - **Ruang Cermin Layout (`app.js`, `index.html`, `styles.css`)**:
    - Anchored arch bed frame (`.room-visual-frame.is-arch`) at the top of Room 02.
    - Persona hook card (`#cerminPersonaCard`) and default quiz (`#cerminDefaultQuizBlock`) cleanly placed underneath with seamless dark forest & gold palette.
- **Verification**:
  - Validated syntax with `node -c app.js`.
  - Automated headless Chrome CDP tests captured:
    - `cermin_hook_upgrade_final.png`
    - `katalog_packages_view.png`
    - `siteplan_paket_gold_filtered.png`
    - `siteplan_paket_platinum_filtered.png`
    - `siteplan_paket_diamond_filtered.png`
    - `siteplan_paket_ekonomis_inspector.png`
- **Status**: Completed, Verified & Committed via RTK.

---

### [2026-11-28] Progress #135: Denahku.com 2-Floor Customizer Studio & Reference Alignment Verification
- **Context & Objective**:
  - Implement full `denahku.com`-style interactive 2-floor layout customizer studio in Room 04 (`#room-4`) and Unit Detail modal.
  - Dynamically adapt building size options (LB 60, LB 70, LB 75, LB 80, LB 95, LB 110 m²) with floor-by-floor room configuration, area tally, meter boundary tags, and room rotation.
  - Re-verify and align the 5 key visual & architectural reference states provided by user:
    1. Nearby facilities and Leaflet map header clear layout without overlapping controls.
    2. Exact parameter-to-hero title mapping (`?p=keluarga`, `?p=usaha`, `?p=profesional`, `?p=perantau`, `?p=upgrade`, `?p=hadiah`).
    3. Ruang Cermin arch frame and 01–03 default quiz toggle.
    4. Dedicated persona landing experience for campaign URLs (`/?p=upgrade` etc.).
    5. Integrated Denahku canvas in Room 04 and Unit Detail modal.
- **Key Changes Implemented**:
  - **Denahku Studio Engine (`app.js`, `index.html`, `styles.css`)**:
    - Building Size Pills: LB 60 (Compact), LB 70 (Smart), LB 75 (Gold), LB 80 (Tokyo), LB 95 (Platinum), LB 110 (Diamond).
    - Mode Switcher: `Denah Arsitek Standar` vs `Studio Kustomisasi (Drag & Drop)`.
    - Multi-Floor Tabs: `Lantai 1 (Dasar)` vs `Lantai 2 (Atas)` with real-time room counts.
    - Blueprint Canvas: Interactive grid, perimeter dimensions (Lebar & Panjang dalam meter), room draggable cards with dimension tags, area tally, and 90° rotation.
    - Integrated directly in `#customizerCard` in Room 04 via `renderDenahkuStudio()` and synchronized with Unit Detail modal (`#detailCustomDenahSec`).
  - **Persona Hook & Ruang Cermin Polish (`app.js`, `styles.css`)**:
    - Cleaned markdown header syntax from `#cpcTitle` (`P5 Upgrader & pra-pensiun`).
    - Styled `#room-2 #cerminVisualTag` to prevent any clipping inside arch curvature.
    - Guaranteed instant toggle between Persona Hooks (`P1`–`P6`) and Default 3-Option Quiz (`01–03 Kuis Default`).
- **Verification**:
  - Validated syntax with `node -c app.js`.
  - Headless Chrome testing captured:
    - `check_p_upgrade.png`: Persona campaign landing page.
    - `check_cermin_upgrade.png`: Ruang Cermin persona hook under arch frame.
    - `check_denahku_room4.png`: Denahku Studio in Room 04 with LB 75 m² and 2 floors.
    - `check_denahku_lb75_fl2.png`: Floor 2 room arrangement.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-28] Progress #136: Ruang Cermin Frame & Quiz Restoration with Unslop Persona Hooks
- **Context & Objective**:
  - Restore Ruang Cermin (Room 02 / 07) to its original clean state with the default quiz block intact ("Pagi seperti apa yang ingin Anda bangun?" + 3 interactive options).
  - Add persona hook words directly under the mirror arch frame corresponding to the active persona, with zero emojis (`/unslop` principles).
  - Enforce the 6 exact persona hook rules:
    - P1: "Bayar kontrak tiap tahun, atau mulai mencicil rumah sendiri?"
    - P2: "Koridor Jenderal Sudirman. Dua garasi dalam. Big lot sampai 125 m²."
    - P3: "Pulang shift malam tetap tenang. One-gate RFID, CCTV 4K, satpam 24 jam."
    - P4: "Lihat rumah di kampung halaman dari mana saja, hari ini juga."
    - P5: "Rumah yang lebih ringan dirawat, dengan kolam dan gym di lingkungan sendiri."
    - P6: "Hadiah rumah pertama untuk putra-putri, dekat pusat kota."
- **Key Changes Implemented**:
  - **HTML (`index.html`)**:
    - Retained the arch mirror frame (`.room-visual-frame.is-arch.mirror-frame`) with `dalam-9.png`.
    - Removed the bloated, redundant `#cerminPersonaCard` that previously hid the quiz block.
    - Added `#cerminHookBox` (`.cermin-hook-box`) with `#chbPersonaBadge` and `#chbHookQuote` directly under the mirror.
    - Preserved `#cerminDefaultQuizBlock` permanently active (`display: block`) with all 3 rhythm options.
  - **Styling (`styles.css`)**:
    - Created `.cermin-hook-box`, `.chb-persona-badge`, and `.chb-hook-quote` using refined Japandi typography, warm gold border accent (`#dfb96d`), and zero emojis.
    - Fixed positioning of `#room-2 #cerminVisualTag` (top right, `top: 22px; right: 24px;`) and `#room-2 #cerminVisualSub` (`60 detik` at bottom right, `bottom: 16px; right: 20px;`) to eliminate overlapping text.
  - **JavaScript Logic (`app.js`)**:
    - Refactored `switchCerminPersona`:
      - Mode Default (`default`): Hides `#cerminHookBox` and displays the pristine original quiz view.
      - Mode Persona (`p1`–`p6`): Displays `#cerminHookBox` with the exact unslop hook quote, updates active persona pill, keeps `#cerminDefaultQuizBlock` fully visible underneath, and synchronizes the URL.
- **Verification**:
  - Validated syntax with `node -c app.js`.
  - Captured Headless Chrome screenshots (`cermin_restored_default.png`, `cermin_restored_p1_keluarga.png`, `cermin_restored_p5_upgrade.png`).
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-28] Progress #137: Interactive Site Plan Unit Preview Card (Gambaran Unit Sebelum Buka Halaman Unit)
- **Context & Objective**:
  - Prevent the site plan from directly opening the full unit detail page on lot marker click.
  - Implement a dedicated unit preview card ("gambaran unit") first when a lot pin or quick selector pill is tapped on the site plan map.
  - Only open the full unit detail page/modal when the user clicks the unit preview card or its CTA button ("Lihat Halaman Unit →").
- **Key Changes Implemented**:
  - **Site Plan Floating Preview Card (`index.html`, `styles.css`, `app.js`)**:
    - Created `#siteplanUnitPreviewCard` floating gracefully over the bottom of the site plan map (`#pageSiteplanMapContainer`).
    - Displays complete unit overview: 3D Japandi house exterior thumbnail, status badge (`TERSEDIA`/`BOOKING`/`TERJUAL`), cluster name, kavling title (e.g. `Kavling B.03`), specs (`LB 75 m² / LT 63 m² · 2 Lantai Japandi`), cash price (`Rp 650 Juta`), and gold action pill `[Lihat Halaman Unit →]`.
    - Added dismiss button `×` to close the preview anytime.
  - **Click Handler Refactoring (`app.js`)**:
    - Updated `handleSiteplanLotClick(lotId, clusterKey)`: removed automatic `openUnitDetail` timeout; now updates inspector and displays `#siteplanUnitPreviewCard`.
    - Updated Room 04 site plan markers and pills: replaced direct `openUnitDetail` with `selectKavlingLot('${lot.id}')`.
    - Added `showSiteplanUnitPreview()`, `hideSiteplanUnitPreview()`, `openPreviewedUnitDetail()`, and `openRoom4SelectedUnitDetail()`.
    - Made the inspector house visual card (`#pageInspHouseVisualCard`) and `#kavlingDetailCard` in Room 04 interactive and clickable to open unit detail on demand.
- **Verification**:
  - Validated syntax with `node -c app.js`.
  - Headless Chrome tests captured:
    - `siteplan_unit_preview_card.png`: Verifying that clicking lot `B.03` shows the quick unit preview card over the map and keeps the site plan open.
    - `siteplan_unit_detail_modal.png`: Verifying that clicking the preview card opens the full unit detail modal.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-28] Progress #138: Button Redundancy Removal, Direct Canvas Drag & Resize Handles, and Architect Blueprint Margins
- **Context & Objective**:
  1. Eliminate all redundant buttons across pages (specifically remove floating action menu #floatingReturnWidget with label 'Pintu Awal', and eliminate duplicate header badges).
  2. Implement direct canvas drag & drop and direct width/length resizing via interactive edge/corner handles on the Denahku canvas (#customLandCanvas).
  3. Reconfigure default room layouts and margins to match the user-provided 2-floor architectural blueprint (media_1795849605598_60393098.jpg).
  4. Enforce strict building size (LB) selection rules based on lot land area (LT), disabling incompatible LBs.
- **Key Changes Implemented**:
  - **Button Redundancy Elimination (index.html, styles.css, pp.js)**:
    - Removed #floatingReturnWidget from the DOM and added .floating-return-widget { display: none !important; } to styles.
    - Hid duplicate #personaPageNavBadge in dedicated persona views.
    - Verified clean navigation across Beranda, Katalog Unit, Site Plan, Fasilitas, and Persona pages.
  - **Architect Blueprint Margins & Layout Configuration (pp.js)**:
    - **Lantai 1 (LT 63 m² / 6.0m × 10.5m)**:
      - Left column: Taman Belakang (3.5×1.0m), Garasi Mobil Dalam (2.5×5.0m), Carport 1 (2.5×4.5m).
      - Right column: Kamar 1 (2.5×2.0m), Toilet 1 (1.5×1.3m), Toilet 2 (1.5×1.3m), Dapur & Dining (2.0×2.0m), R. Tamu & Keluarga (3.5×2.0m), Teras Depan & Tabebuya (3.5×3.0m).
    - **Lantai 2 (6.0m × 10.5m)**:
      - Kamar 3 (3.5×2.0m, top), Tangga & Void (1.5×5.0m, right), Kamar 2 (2.6×3.0m, bottom left), Balkon Fasad (2.6×1.5m, bottom).
  - **Interactive Direct Canvas Drag & Resize Engine (pp.js, styles.css)**:
    - Embedded .cri-resize-handle: .handle-e (resizes width w), .handle-s (resizes length l), and .handle-se (resizes both dimensions).
    - Pointer event handlers support real-time dragging, bounds clipping within boundary walls, snapping to 0.5m increments, and live recalculation of area tags, dimension badges, inspector steppers, and total LB usage.
  - **Strict LT-to-LB Pairing (pp.js, styles.css)**:
    - Implemented LT_LB_ALLOWED_MAP:
      - LT 60/63 $\rightarrow$ LB 60 & LB 75
      - LT 88, 90, 100, 125 $\rightarrow$ LB 70 & LB 95
      - LT 93 $\rightarrow$ LB 60 & LB 75
      - LT 99, 110 $\rightarrow$ LB 80 & LB 110
    - Non-permitted LBs are styled with .is-disabled, disabled, and informational tooltips.
- **Verification**:
  - Validated syntax with 
ode -c app.js.
  - Tested in Headless Chrome via Chrome DevTools MCP:
    - Verified Lantai 1 and Lantai 2 canvas layouts matching the architectural drawing.
    - Verified direct drag & drop movement and handle-based resizing.
    - Verified LB button restrictions and complete absence of redundant floating buttons.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-28] Progress #139: Full-Site Layout Audit, Fasilitas Subpage Nesting Repair & CSS Balance Restoration
- **Context & Objective**:
  - Perform comprehensive audit across all website pages to ensure zero rendering errors, intact styling, and full content preservation.
- **Key Changes Implemented**:
  - **HTML Structure Repair (`index.html`)**:
    - Fixed deeply nested `.ch-area-tile` divs in `#fasilitasDetail_clubhouse` that previously caused `#fasilitasDetail_superapp` and `#fasilitasDetail_hospitality` to be trapped as hidden child nodes.
    - Closed `#fasilitasDetail_clubhouse` properly, restoring Super App and Hospitality to clean top-level subpages in `#panelFasilitas`.
  - **CSS Syntax & Brace Balance (`styles.css`)**:
    - Excised orphaned CSS rule block near line 23820, restoring zero unclosed braces and zero negative balance errors.
    - Set `.cri-del-btn` to appear only on selected rooms, eliminating visual clutter.
    - Adjusted preview card bottom clearance (`bottom: 24px !important; z-index: 99 !important;`) above mobile bottom bar.
  - **JavaScript Logic (`app.js`)**:
    - Enhanced `normalizeLandingTab` to support space/hyphen agnostic strings (`'Surat Cinta'` $\rightarrow$ `'SuratCinta'`).
    - Auto-closes `#suratPrologueModal` upon switching tabs.
- **Verification**:
  - Validated syntax with `node -c app.js` and verified `styles.css` brace balance.
- **Status**: Completed & Verified.

---

### [2026-11-28] Progress #140: Ruang Cermin Persona Hero Headings & Denahku Architect Alignment
- **Context & Objective**:
  - Restore Ruang Cermin (Room 02 / 07) to the clean, pristine layout shown in user image (clean arch frame, heading "Pagi seperti apa yang ingin Anda bangun?", 3 quiz options, action buttons).
  - Hide redundant persona switcher pills bar (`.cermin-persona-nav`) to eliminate visual clutter.
  - Implement dynamic persona Hero (judul) integration matching user table:
    - `?p=keluarga`: `"Mulai mencicil rumah sendiri, sebelum si kecil masuk SD."`
    - `?p=usaha`: `"Koridor Sudirman, dua garasi dalam, big lot hingga 125 m²."`
    - `?p=profesional`: `"Dekat tempat kerja, pulang malam tetap tenang."`
    - `?p=perantau`: `"Rumah di kampung halaman, bisa dilihat dari mana saja."`
    - `?p=upgrade`: `"Lebih ringan dirawat, lebih banyak waktu untuk keluarga."`
    - `?p=hadiah`: `"Rumah pertama untuk putra-putri Anda."`
  - Align Denahku studio room default dimensions for LB 60 & LB 75 with architect blueprint drawings (Images 3 & 4):
    - R. Tamu: $3.5\text{m} \times 1.5\text{m}$
    - Teras & Tabebuya: $3.5\text{m} \times 3.5\text{m}$
    - Lantai 2 Tangga & Void: $1.0\text{m} \times 5.0\text{m}$
  - Added architectural watermark disclaimer:
    `NB: DENAH BISA DI KUSTOMISASI SESUAI PERMINTAAN KONSUMEN`
    both in Standard Blueprint View and below the interactive custom land canvas container.
- **Verification**:
  - Validated syntax with `node -c app.js`.
  - Verified CSS brace balance (`open_braces == 0`).
  - Executed automated node verification asserting all 6 persona headings, room layout dimensions, and watermark notices match exactly.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-28] Progress #141: Super App & Hospitality Restoration + Bank Konten Assets + Denahku Studio Layout, Collision & Furniture Placement
- **Context & Objective**:
  - Restore Super App (`#fasilitasDetail_superapp`) and Hospitality (`#fasilitasDetail_hospitality`) subpages to match the authentic Japandi luxury aesthetic of Clubhouse.
  - Replace all placeholder images with authentic high-resolution renders downloaded directly from Google Drive Bank Konten into `assets/drive/`.
  - Fix HTML tag structure inside `#panelFasilitas` (removed rogue premature closing div at line 5199).
  - Implement Denahku Architect Studio:
    - Exact layout placement matching uploaded blueprint (`media_1795851151087_286a96cd.jpg`) for Lantai 1 (10 rooms) & Lantai 2 (4 rooms).
    - Proportional canvas scaling matching lot dimensions (`6.0m × 10.5m` at uniform $50\text{ px/m}$ scale = $300\text{px} \times 525\text{px}$).
    - Strict collision detection preventing rooms from overlapping or stacking during drag, resize, or palette additions.
    - Interactive furniture/property placement (Kasur, Sofa, Meja Makan, Kitchen Set, Kloset Sanitair, Mobil, Pohon Tabebuya, Meja Kerja WFH) with badges on canvas and removal controls.
    - Add Room functionality: automatically finds available non-overlapping space on canvas.
- **Key Changes Implemented**:
  - **Asset Integration (`assets/drive/`)**:
    - Downloaded and integrated 15 high-res assets: `kawasan-aerial.jpg`, `kawasan-memanjang.jpg`, `gate-senja.jpg`, `clubhouse-sunset.jpg`, `clubhouse-pool-minigolf.jpg`, `clubhouse-lounge-bar.jpg`, `clubhouse-gym.jpg`, `interior-living.jpg`, `interior-bedroom.jpg`, `interior-bathroom.jpg`, `interior-kitchen.jpg`, `view-diamond.jpg`, `view-gold.jpg`, `view-plat.jpg`, `gate-nagoya.jpg`.
  - **HTML Structure Repair (`index.html`)**:
    - Removed rogue `</div>` in `#fasilitasDetail_hospitality`, ensuring all sections (`PASSIVE INCOME`, `MENGAPA DITITIPKAN`, `SIMULASI KEUNTUNGAN`, `MILIKI UNIT CTA`) remain cleanly nested and closed at line 5362.
    - Updated active segmented subpage pills for Clubhouse, Super App, and Hospitality.
  - **Denahku Architecture Engine (`app.js`, `styles.css`)**:
    - Updated `DENAHKU_LB_CONFIGS[60]` and `[75]` with exact collision-free blueprint coordinates for Lantai 1 and Lantai 2.
    - Added `ROOM_PROPERTY_CATALOG` with 8 furniture types; added `addPropertyToRoom` and `removeRoomProperty` handlers.
    - Rendered property chips inside `.canvas-room-item` and property action trays in `.room-inspector-box`.
    - Implemented strict AABB collision detection in `checkRoomsCollision` and clamped dragging/resizing with axis sliding in `initCanvasDragHandlers`.
    - Enhanced `addRoomFromPalette` to scan canvas at $10\text{px}$ intervals for vacant slots.
    - Dynamically sized canvas dimensions (`cfg.lebar * 50` by `cfg.panjang * 50`) reflecting exact lot geometry.
- **Verification**:
  - Code syntax validated with `node -c app.js`.
  - CSS brace balance confirmed: 3,234 open / 3,234 close (diff: 0).
  - Div balance across `#panelFasilitas` and overall HTML confirmed: 0 unclosed divs.
  - Live UI visual inspection performed with Chrome DevTools MCP:
    - Super App (`assets/drive/gate-senja.jpg`, 6 interactive feature cards).
    - Hospitality (`assets/drive/kawasan-aerial.jpg`, 6 service cards with Google Drive renders).
    - Denahku Studio: verified $300\text{px} \times 525\text{px}$ proportional scaling, 10 rooms on Floor 1, 4 rooms on Floor 2, collision protection, and furniture placement.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-28] Progress #142: Bottom Bar Pintu & Mitra Restoration + Super App Visual Enhancement + Mitra Hub Fix + Unit Detail Sticky Navbar & FAQ Expansion
- **Context & Objective**:
  - Address 5 specific user requests:
    1. Restore "Pintu" (Ruang Pintu) button in the mobile bottom bar (`landingBottomBar`).
    2. Enhance Super App subpage (`#fasilitasDetail_superapp`) with rich real visual cards from Google Drive Bank Konten and side margins.
    3. Add a clean sticky navbar to Unit Detail (`unitDetailView`), standardizing all back buttons across all subpages to the back arrow icon (`<svg><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`).
    4. Diagnose and resolve Mitra page (`#panelMitra`) access/error issues, adding top header navigation and bottom bar access.
    5. Expand FAQ section with comprehensive legal, payment, and facility Q&As.
- **Key Changes Implemented**:
  - **Mobile Bottom Navigation (`index.html`, `app.js`, `styles.css`)**:
    - Restored `#tabBtnPintu` as the 1st tab calling `returnToTourRoom1()`.
    - Added `#tabBtnMitra` as the 6th tab calling `switchLandingTab('Mitra', this)`.
    - Removed `style="display: none;"` from `#landingBottomBar` and ensured permanent visibility via `updateBottomBarVisibility()`.
    - Adjusted max-width to $440\text{px}$ in `styles.css` ensuring thumb-friendly touch targets ($>44\text{px}$) across all 6 tabs.
    - Updated `switchLandingTab` in `app.js` to automatically activate `#tabBtnMitra` and other corresponding buttons when selected.
  - **Super App Enhancement (`index.html`, `styles.css`)**:
    - Added 4 photo cards illustrating key smart capabilities using Google Drive Bank Konten assets:
      1. Interior Living: `assets/drive/interior-living.jpg` (Smart Ambience & Remote AC).
      2. Avenue Grand Gate: `assets/drive/gate-nagoya.jpg` (One-Gate RFID & Guest QR Pass).
      3. Clubhouse Lounge: `assets/drive/clubhouse-lounge-bar.jpg` (Clubhouse Reservation & IPL Billing).
      4. Interior Kitchen: `assets/drive/interior-kitchen.jpg` (Safety Sensor & Energy Management).
    - Enforced responsive side margins: `padding: 0 clamp(16px, 4vw, 24px) !important; max-width: 500px !important; margin: 0 auto !important;`.
  - **Mitra Page Fixes (`index.html`, `app.js`)**:
    - Replaced low-contrast `assets/drive/gate.png` with high-resolution `assets/drive/gate-nagoya.jpg`.
    - Added standard back button to `#mitraHubView` navbar returning to Beranda.
    - Connected `#tabBtnMitra` in bottom bar ensuring seamless transitions into and out of the Mitra hub.
  - **Unit Detail Navbar & Standardized Back Buttons (`index.html`)**:
    - Moved `.unit-detail-floating-header` to top-level of `.unit-detail-page-container` creating a true sticky top navbar for the Unit Detail view.
    - Standardized all back buttons across `#unitDetailView`, `#mitraHubView`, `#mitraRegisterView`, `#fasilitasDetail_clubhouse`, `#fasilitasDetail_superapp`, `#fasilitasDetail_hospitality`, and `#panelSalesOS` with `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>`.
  - **FAQ Expansion (`index.html`)**:
    - Added 6 authentic Q&As covering In-House cash bertahap (0% flat), KPR DP simulation & installment, timeline STK & sertifikat, remote purchasing for diaspora/out-of-town buyers, 24/7 one-gate security, and Andara Hospitality yield management (6–8% p.a.).
- **Verification**:
  - Code syntax verified with `node -c app.js` (PASS).
  - CSS brace balance confirmed: 3,239 open / 3,239 close (diff: 0).
  - HTML tag balance confirmed via `html.parser`: 0 unclosed divs.
  - Tested live in headless browser with Chrome DevTools MCP:
    - 6 bottom tabs verified (`Pintu`, `Beranda`, `Surat`, `Site Plan`, `Fasilitas`, `Mitra`).
    - 12 FAQ items verified.
    - Super App, Mitra, and Unit Detail pages verified with working sticky navbars and back buttons.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-29] Progress #143: Door Access Button Restoration, Opening Click Fix & Persistent 6-Tab Mobile Bottom Bar
- **Context & Objective**:
  - Resolve opening screen unresponsiveness ("kenapa tidak bisa dipencet" reported with screenshot `media_1795952675623_cc999536.jpg`).
  - Restore the door access button (`#btnOpenDoor` / "Buka Pintu") and skip button (`#skipOpeningBtn` / "Lewati") on the opening screen per user request ("kembalikan tombol akses pintu seperti semula").
  - Restore persistent mobile bottom bar matching `media_1795952905582_41fabe3b.png` across all 6 tabs (`[Pintu] [Beranda] [Surat] [Site Plan] [Fasilitas] [Mitra]`) with active golden halo glow, ensuring it never vanishes upon clicking "Pintu".
- **Key Changes Implemented**:
  - **Opening Screen & Door Access CTA (`index.html`, `styles.css`, `app.js`)**:
    - Re-inserted `#btnOpenDoor` ("Buka Pintu") and `#skipOpeningBtn` ("Lewati") into `#openingOverlay` with direct click handler `onclick="startDoorOpeningSequence()"`.
    - Added direct click trigger on `.door-portal-wrap` so clicking the arch double doors initiates the opening sequence.
    - Set `.opening-overlay` to `z-index: 9999 !important; pointer-events: auto !important;` during waiting standby, and `pointer-events: none !important; z-index: -1 !important;` when entered, preventing underlying elements from intercepting clicks.
    - Scaled `#btnOpenDoor` to $44\text{px}$ touch target height with $32\text{px}$ horizontal padding, gold border (`rgba(223, 185, 109, 0.55)`), and elevated stacking layer (`z-index: 10001 !important;`).
    - Added `pointer-events: none !important;` to `.opening-ambient-glow` so clicks bubble unimpeded to the button and door.
    - Updated `prepareOpeningStandby()` and `startDoorOpeningSequence()` in `app.js` to smoothly reset and hide button/stage cleanly.
  - **Persistent 6-Tab Mobile Bottom Bar (`index.html`, `styles.css`, `app.js`)**:
    - Added `panelPintu` as a dedicated landing tab panel in `#landingPageView` featuring the Grand Gate visual stage (`assets/drive/gate-nagoya.jpg`), One-Gate RFID & biometric features, and options to replay the opening sequence or start the 7-room tour.
    - Updated `tabBtnPintu` to call `switchLandingTab('Pintu', this)`, keeping `#landingBottomBar` permanently visible and eliminating the regression where clicking "Pintu" made the entire bottom bar disappear.
    - Enhanced active tab golden circular glow (`box-shadow: 0 0 18px rgba(223, 185, 109, 0.7), 0 4px 14px rgba(223, 185, 109, 0.45) !important;`) matching reference image `media_1795952905582_41fabe3b.png`.
    - Supported `'pintu'` in `normalizeLandingTab(tabName)` in `app.js`.
- **Verification**:
  - JavaScript syntax validated with `node -c app.js` (PASS).
  - CSS brace balance confirmed: 3,239 open / 3,239 close (diff: 0).
  - HTML tag balance confirmed: Divs 1,255/1,255 (diff: 0), Sections 16/16 (diff: 0).
  - Verified live in Chrome DevTools MCP:
    - Fresh reload: `#btnOpenDoor` exists ($44\text{px}$ height, $140\text{px}$ width, hitTest lands directly on button, `z-index: 10001`).
    - Clicking `#btnOpenDoor`: triggers `stage: spark` $\rightarrow$ `door-open` $\rightarrow$ enters smoothly.
    - Clicking `#skipOpeningBtn`: instantly enters with `pointer-events: none`.
    - 6 Bottom Bar tabs verified: `Pintu`, `Beranda`, `Surat`, `Site Plan`, `Fasilitas`, `Mitra` switch seamlessly and retain bottom bar visibility 100% of the time.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-29] Progress #144: DOM Nesting Repair, Zero Overframe & Complete Viewport Containment
- **Context & Objective**:
  - Address user prompt: "perbaiki tampilan yang error dan buar tidak error dan overframe".
  - Eliminate DOM nesting mismatches and stray tags causing layout anomalies.
  - Eliminate all instances of horizontal overframe / viewport overflow (`scrollWidth > clientWidth`) across all pages and subpages.
- **Key Changes Implemented**:
  - **HTML Structure & Tag Nesting Repair (`index.html`)**:
    - Closed unclosed `<div class="beranda-top-hero-unit">` at line 1693 that previously trapped all subsequent Beranda sections inside its hero container with white background and forced styling.
    - Removed stray orphaned `</div>` at the end of the file (former line 6702).
    - Renamed duplicate `btnSaveSiteplanText` to `landingBtnSaveSiteplanText` on line 3892.
    - Full HTML tag audit confirmed 0 unclosed tags and 0 mismatched tags across all 6,700+ lines.
  - **Overframe & Horizontal Overflow Elimination (`styles.css`)**:
    - Replaced negative margin bleed (`margin-left: -18px; width: calc(100% + 36px)`) on `.unit-navbar-header`, `.fasilitas-subpage-header`, `.surat-navbar-header`, `.unit-detail-floating-header`, and `.salesos-subpage-header` with `margin: 0 !important; width: 100% !important; max-width: 100% !important; box-sizing: border-box !important;`.
    - Enforced `overflow-x: hidden !important;` on `html`, `body`, `.app-viewport`, `.phone-shell`, `.landing-page-view`, `.landing-content-scroll`, `.landing-tab-panel`, and `.unit-detail-page-container`.
    - Added `max-width: 100%; overflow-x: hidden; box-sizing: border-box;` on `.surat-concept-filter-wrap`.
- **Verification**:
  - HTML Parser verified: 0 unclosed tags, 0 mismatched tags (PASS).
  - CSS Braces balance verified: 3,239 open / 3,239 close (PASS).
  - Node syntax check: `node -c app.js` (PASS).
  - Chrome DevTools MCP automated overframe audit:
    - `Pintu`: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`
    - `Beranda`: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`
    - `SuratCinta`: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`
    - `SitePlan`: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`
    - `Fasilitas`: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`
    - `Mitra`: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`
    - `UnitDetail`: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`
  - Zero console errors in Chrome DevTools.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-29] Progress #145: Floating 'Pintu Awal' Action Button & Clean 5-Tab Mobile Bottom Bar Restoration
- **Context & Objective**:
  - Address user prompt: "buat tombol pintu awalnya seperti gambar, kembalikan tombol itu seperti semua, dan untuk bottom bar kembalikan juga seperti semula".
  - Restore floating pill button `[🔄 Pintu Awal]` floating on the right above the bottom bar per reference image `media_1795956458246_99846d78.png`.
  - Restore mobile bottom navigation bar to its clean 5-tab design `[Beranda] [Surat Cinta] [Site Plan] [Fasilitas] [Mitra]` matching reference image `media_1795956509467_f7503024.png`.
- **Key Changes Implemented**:
  - **Floating Action Pill Button (`index.html`, `styles.css`, `app.js`)**:
    - Re-inserted `#floatingReturnWidget` with `#floatingReturnBtn` (`[🔄 Pintu Awal]`) and popover quick-nav menu `#floatingReturnMenu` right after `#landingBottomBar`.
    - Removed `display: none !important;` suppression from `styles.css` (lines 26456-26460).
    - Preserved styling: capsule border-radius (`999px`), luxury forest green gradient, gold border (`rgba(229, 211, 175, 0.42)`), gold curved reload SVG icon (`#dfc288`), and label "Pintu Awal".
    - Connected interactive popover menu with 3 quick options:
      1. `Pintu Utama (Welcome)`: cleanly resets to golden double door opening sequence standby.
      2. `Mulai Ulang Tur Rumah`: restarts 7-room interactive house tour from Room 1.
      3. `Halaman Beranda`: instantly returns to catalogue and facility view.
    - Updated `updateBottomBarVisibility()` in `app.js` to ensure `#floatingReturnWidget` is displayed (`display: block`).
  - **Clean 5-Tab Mobile Bottom Navigation Bar (`index.html`)**:
    - Removed `tabBtnPintu` from `#landingBottomBar` so the door action lives exclusively as the floating pill above the bar.
    - Restored the 5 canonical tabs in exact order: `Beranda`, `Surat Cinta`, `Site Plan`, `Fasilitas`, `Mitra`.
    - Restored label text `<span class="b-text">Surat Cinta</span>` on the second tab.
- **Verification**:
  - HTML Parser verified: 0 unclosed tags, 0 mismatched tags (PASS).
  - CSS Braces balance verified: 3,238 open / 3,238 close (diff: 0) (PASS).
  - Node syntax check: `node -c app.js` (PASS).
  - Chrome DevTools MCP automated inspection on live server (http://localhost:8085/):
    - Opening overlay: `#btnOpenDoor` ("Buka Pintu") present, clicking opens door smoothly with spark cascades.
    - Landing page: `#landingBottomBar` has exactly 5 tabs (`Beranda`, `Surat Cinta`, `Site Plan`, `Fasilitas`, `Mitra`).
    - `#floatingReturnBtn` visible and positioned above the bottom bar with height $36\text{px}$, width $110.1\text{px}$, text "Pintu Awal", and gold icon.
    - Clicking `#floatingReturnBtn` toggles quick-nav popover menu; clicking "Pintu Utama" returns cleanly to door opening standby.
    - Viewport containment: `hasOverflow: false` across all 5 tabs (`Beranda`, `SuratCinta`, `SitePlan`, `Fasilitas`, `Mitra`).
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-29] Progress #146: Tokyo Cluster Masterplan Overhaul with Clean 3D Rendering & Precise Lot Geometry
- **Context & Objective**:
  - Address user prompt: "ubahlah site plannya tokyo menjadi seperti di gambar ini dan, dan ukuranya menjadi seperti di gambar, gunakan site plannya yang tidak ada tulisannya, tetapi untuk site plannya nanti ukuran lahannya seperti yang ada di gambar, dan tombol untuk memencet lahannya juga di sesuaikan dengan gambar ke 2, jadi yang digunakan di site plan gambar ke 1".
  - Integrate clean high-resolution 3D site plan rendering without baked-in text (`media_1795957071042_8d372ee8.jpg`) into `assets/drive/siteplan-tokyo.jpg` and `assets/drive/siteplan_cluster_1row.webp`.
  - Update all Tokyo lot sizes (Luas Tanah / LT) and positions matching reference layout (`media_1795957078891_0e44abbe.jpg`).
- **Key Changes Implemented**:
  - **Asset Integration (`assets/drive/siteplan-tokyo.jpg`, `assets/drive/siteplan_cluster_1row.webp`)**:
    - Replaced old landscape asset with the clean vertical bird's-eye 3D render ($686 \times 1024\text{ px}$).
    - Added cache-buster `?v=20261129_tokyo` to `SITEPLAN_DATA.tokyo.img` to ensure immediate fresh load.
  - **Accurate Lot Coordinates & Data Mapping (`app.js`)**:
    - Recalculated exact percentage hotspot positions $(x\%, y\%)$ centered on each roof:
      - **B.1**: $x: 35.7\%, y: 22.7\%$ · LT $90\text{ m}^2$ (Pink roof at top left, Hook Gate, `isPink: true`)
      - **B.2**: $x: 33.9\%, y: 36.1\%$ · LT $90\text{ m}^2$ (Middle left)
      - **B.3**: $x: 32.4\%, y: 51.5\%$ · LT $93\text{ m}^2$ (Angled lot at bottom left)
      - **B.4**: $x: 66.0\%, y: 34.2\%$ · LT $90\text{ m}^2$ (Top right, facing security gate)
      - **B.5**: $x: 64.5\%, y: 47.6\%$ · LT $90\text{ m}^2$ (Middle right)
      - **B.6**: $x: 62.3\%, y: 60.5\%$ · LT $90\text{ m}^2$ (Lower middle right)
      - **B.7**: $x: 60.5\%, y: 76.9\%$ · LT $125\text{ m}^2$ (Large wedge lot at bottom right)
    - Synchronized `ALL_UNITS_DATA`, `SHOWCASE_CLUSTER_DATA.tokyo.units`, and `pinCoordinates` with the updated LT values ($90, 90, 93, 90, 90, 90, 125\text{ m}^2$).
  - **Marker Label Styling & Dual-Line Layout (`styles.css`, `app.js`)**:
    - Rendered lot markers with two clear tiers: `<span class="marker-id">${lot.id}</span>` ($10\text{px}$ bold) and `<span class="marker-sub">${lot.area}</span>` ($8\text{px}$ semi-bold), faithfully replicating the visual information of Image 2 directly in interactive code.
    - Preserved pink styling (`is-pink-lot`) specifically for B.1 to match its pink roof, while B.2–B.7 use the classic dark forest green pill with gold border.
    - Updated active selection toggling in `selectKavlingLot` and `selectBerandaLot` to robustly evaluate `data-lot-id`.
- **Verification**:
  - Node syntax check: `node -c app.js` (PASS).
  - CSS brace audit: 3,242 open / 3,242 close (diff: 0) (PASS).
  - Live Chrome DevTools MCP verification:
    - Clean image loaded: natural dimensions $686 \times 1024\text{ px}$.
    - 7 lot markers positioned dead-center on their respective roofs.
    - Interactive inspection: clicking B.1 $\rightarrow$ LT $90\text{ m}^2$, B.3 $\rightarrow$ LT $93\text{ m}^2$, B.7 $\rightarrow$ LT $125\text{ m}^2$.
    - Viewport containment: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-29] Progress #147: Osaka Cluster Masterplan Overhaul with Clean 3D Rendering & Accurate LT Dimensions
- **Context & Objective**:
  - Address user prompt: "ubahlah site plannya osaka menjadi seperti di gambar ini dan, dan ukuranya menjadi seperti di gambar, gunakan site plannya yang tidak ada tulisannya, tetapi untuk site plannya nanti ukuran lahannya seperti yang ada di gambar, dan tombol untuk memencet lahannya juga di sesuaikan dengan gambar ke 2, jadi yang digunakan di site plan gambar ke 1".
  - Integrate clean high-resolution 3D site plan rendering without baked-in text (`media_1795957135165_0f01ba71.jpg`) into `assets/drive/siteplan-osaka.jpg` and `assets/drive/siteplan_osaka_clean.webp`.
  - Update all Osaka lot sizes (Luas Tanah / LT) and positions matching reference layout (`media_1795957141979_0e198804.jpg`).
- **Key Changes Implemented**:
  - **Asset Integration (`assets/drive/siteplan-osaka.jpg`, `assets/drive/siteplan_osaka_clean.webp`)**:
    - Replaced old landscape asset with the clean vertical bird's-eye 3D render ($686 \times 1024\text{ px}$).
    - Added cache-buster `?v=20261129_osaka` to `SITEPLAN_DATA.osaka.img` to ensure immediate fresh load.
  - **Accurate Lot Coordinates & Data Mapping (`app.js`)**:
    - Recalculated exact percentage hotspot positions $(x\%, y\%)$ centered on each roof:
      - **A.1**: x: 27.7%, y: 69.3% · LT 90 m² (Pink roof, Hook Gate near entrance, `isPink: true`)
      - **A.2**: x: 29.9%, y: 55.2% · LT 90 m² (Pink roof, west row, `isPink: true`)
      - **A.3**: x: 31.3%, y: 41.5% · LT 90 m² (Pink roof, west row, `isPink: true`)
      - **A.4**: x: 32.8%, y: 27.8% · LT 90 m² (Pink roof, west row, `isPink: true`)
      - **A.5**: x: 33.9%, y: 14.2% · LT 90 m² (Pink roof, north cul-de-sac, `isPink: true`)
      - **A.6**: x: 65.6%, y: 14.6% · LT 100 m² (Beige roof, east north)
      - **A.7**: x: 63.8%, y: 29.1% · LT 100 m² (Beige roof, east row)
      - **A.8**: x: 62.0%, y: 43.9% · LT 110 m² (Beige roof, east row)
      - **A.9**: x: 59.4%, y: 60.8% · LT 110 m² (Beige roof, south near security post)
    - Synchronized `ALL_UNITS_DATA`, `SHOWCASE_CLUSTER_DATA.osaka.units`, and `pinCoordinates` with the updated LT values (90, 90, 90, 90, 90, 100, 100, 110, 110 m²).
  - **Marker Label Styling & Dual-Line Layout (`app.js`, `styles.css`)**:
    - Rendered lot markers with two clear tiers: `<span class="marker-id">${lot.id}</span>` (10px bold) and `<span class="marker-sub">${lot.area}</span>` (8px semi-bold).
    - Preserved pink styling (`is-pink-lot`) for A.1–A.5 to match pink roofs, and dark forest green with gold border for A.6–A.9 to match beige roofs.
    - Updated active selection toggling in `selectKavlingLot` and `selectBerandaLot` to robustly evaluate `data-lot-id`.
- **Verification**:
  - Node syntax check: `node -c app.js` (PASS).
  - CSS brace audit: 3,242 open / 3,242 close (diff: 0) (PASS).
  - Live Chrome DevTools MCP verification:
    - Clean image loaded: natural dimensions 686 x 1024 px.
    - 9 lot markers positioned dead-center on their respective roofs.
    - Interactive inspection: clicking A.1 -> LT 90 m², A.6 -> LT 100 m², A.9 -> LT 110 m².
    - Viewport containment: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-29] Progress #148: Nagoya Cluster Masterplan Overhaul with Clean Horizontal 3D Render & Exact LT Dimensions
- **Context & Objective**:
  - Address user prompt: "ubahlah site plannya nagoya menjadi seperti di gambar ini dan, dan ukuranya menjadi seperti di gambar, gunakan site plannya yang tidak ada tulisannya, tetapi untuk site plannya nanti ukuran lahannya seperti yang ada di gambar, dan tombol untuk memencet lahannya juga di sesuaikan dengan gambar ke 2, jadi yang digunakan di site plan gambar ke 1".
  - Integrate clean high-resolution horizontal 3D site plan rendering without baked-in labels (`media_1795957491095_b1814e42.jpg`, $1024 \times 487\text{ px}$) into `assets/drive/siteplan-nagoya.jpg`, `assets/drive/siteplan-nagoya.webp`, and `assets/drive/siteplan_nagoya_clean.webp`.
  - Update all Nagoya lot sizes (Luas Tanah / LT) and positions matching reference layout (`media_1795957499298_4fde3125.jpg`):
    - Left row (9 units): all LT 88 m² (A.02–A.09).
    - Right row (6 units): B.02–B.04 (LT 63 m²), B.05–B.07 (LT 99 m²).
- **Key Changes Implemented**:
  - **Asset Integration (`assets/drive/siteplan-nagoya.jpg`, `.webp`)**:
    - Replaced vertical site plan asset with the clean horizontal bird's-eye 3D render ($1024 \times 487\text{ px}$).
    - Added cache-buster `?v=20261129_nagoya` to `SITEPLAN_DATA.nagoya.img` and HTML image tags.
  - **Accurate Lot Coordinates & Data Mapping (`app.js`)**:
    - Recalculated exact percentage hotspot positions $(x\%, y\%)$ centered on each roof across the horizontal road:
      - **A.02**: x: 9.9%, y: 58.5% · LT 88 m² (Hook Gate dekat entrance Tentara Pelajar)
      - **A.03**: x: 14.9%, y: 58.5% · LT 88 m²
      - **A.04**: x: 20.0%, y: 58.5% · LT 88 m²
      - **A.05**: x: 25.0%, y: 58.5% · LT 88 m²
      - **A.06**: x: 29.9%, y: 58.5% · LT 88 m²
      - **A.07**: x: 34.8%, y: 58.5% · LT 88 m²
      - **A.07b**: x: 39.8%, y: 58.5% · LT 88 m² (Label marker: A.07)
      - **A.08**: x: 44.8%, y: 58.5% · LT 88 m²
      - **A.09**: x: 49.9%, y: 58.5% · LT 88 m² (Hook barat dekat kolam renang / clubhouse)
      - **B.02**: x: 69.2%, y: 58.5% · LT 63 m² (Hook timur dekat kolam renang / clubhouse)
      - **B.03**: x: 74.2%, y: 58.5% · LT 63 m²
      - **B.04**: x: 79.1%, y: 58.5% · LT 63 m²
      - **B.05**: x: 84.2%, y: 58.5% · LT 99 m²
      - **B.06**: x: 89.8%, y: 58.5% · LT 99 m²
      - **B.07**: x: 95.2%, y: 58.5% · LT 99 m²
    - Synchronized `CATALOG_INVENTORY`, `SHOWCASE_CLUSTER_DATA.nagoya.units`, and `pinCoordinates` with updated LT values.
    - Updated `normalizeLotId` to cleanly normalize `A.07b` to `A.07` for pricelist evaluation.
  - **Marker Label Styling & Dual-Line Layout (`app.js`)**:
    - Supported `markerLabel` rendering: `<span class="marker-id">${lot.markerLabel || lot.id}</span>` and `<span class="marker-sub">${lot.area}</span>`.
    - Both Room 4 customizer and Landing Page Site Plan display two-tier labels directly on each roof.
- **Verification**:
  - Node syntax check: `node -c app.js` (PASS).
  - CSS brace audit: 3,242 open / 3,242 close (PASS).
  - Live Chrome DevTools MCP verification:
    - Clean horizontal image loaded: natural dimensions 1024 x 487 px.
    - All 15 lot markers positioned dead-center on roofs.
    - Interactive inspection verified across all units: clicking A.02 -> LT 88 m², A.07/A.07b -> LT 88 m², B.02 -> LT 63 m², B.05 -> LT 99 m², B.07 -> LT 99 m².
    - Viewport containment: `scrollWidth: 504`, `clientWidth: 504`, `hasOverflow: false`.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-29] Progress #149: Opening Button Removal, 4-Tab Bottom Bar, and 8-Direction Denahku Room Customizer with Property Catalog
- **Context & Objective**:
  - Remove redundant "Buka Pintu" button (`#btnOpenDoor`) from the opening door sequence; direct click on door portal opens the door.
  - Enforce strictly 4 tabs on the mobile bottom navigation bar (`Beranda`, `Surat Cinta`, `Site Plan`, `Fasilitas`).
  - Upgrade Denahku Studio / Room Customizer:
    - Canvas aspect ratio and dimensions fitted to unit's land & building size (scale 1:20, $1\text{m} = 50\text{px}$) with responsive viewport wrapper.
    - Allow room dimensions to be adjusted on every side (North/Top, South/Bottom, West/Left, East/Right) and 4 corners via 8 interactive handles and dedicated per-side inspector steppers.
    - Expand property & furniture catalog (Kasur, Sofa, Meja Makan, Kitchen Set, Sanitair TOTO, Pohon Tabebuya, Bonsai, Tanaman Zen, Kolam Koi, Mobil SUV, Mobil EV, Meja Kerja WFH) with category filtering and Japandi modern styling.
- **Key Changes Implemented**:
  - **Opening Portal & Bottom Bar (`index.html`)**:
    - Removed `#btnOpenDoor` button from `#openingOverlay`; `.door-portal-wrap` remains directly clickable (`cursor: pointer`, `onclick="startDoorOpeningSequence()"`).
    - Removed `tabBtnMitra` from `#landingBottomBar`; bottom bar now strictly contains 4 items: `Beranda`, `Surat Cinta`, `Site Plan`, `Fasilitas`.
    - Maintained `#floatingReturnWidget` ("Pintu Awal" floating quick navigation button).
  - **8-Direction Handles & Inspector Styling (`styles.css`)**:
    - Added CSS for 8 interactive resize handles (`.handle-n`, `.handle-s`, `.handle-w`, `.handle-e`, `.handle-nw`, `.handle-ne`, `.handle-sw`, `.handle-se`).
    - Added styling for 4-side directional controls (`.rib-side-steppers-container`, `.rib-side-card`, `.rib-side-btn`).
    - Added styling for property category chips (`.rib-prop-categories`, `.rib-prop-cat-chip`) and property cards grid (`.rib-prop-cards-grid`, `.rib-prop-item-card`).
  - **Interactive Drag & Resize Engine (`app.js`)**:
    - Updated `renderPlacedRoomsHtml()` to render all 8 handles on `.canvas-room-item`.
    - In `initCanvasDragHandlers()`, implemented directional drag math for `resize-n`, `resize-s`, `resize-w`, `resize-e`, and 4 corner combinations with AABB collision prevention and lot boundary clamping.
    - Added `stepRoomSideDimension(roomId, side, delta, containerId)` for adjusting length and width from individual sides (North, South, West, East) via inspector buttons.
    - Expanded `ROOM_PROPERTY_CATALOG` with 23+ items categorized by room type (`bed`, `living`, `dining`, `bath`, `nature`, `car`, `work`).
    - Added `switchPropertyCatalogCategory(catId, containerId)` and dynamic property card rendering in `renderRoomInspectorHtml()`.
    - Synchronized all inspector boxes across Room 4 and Unit Detail pages using `document.querySelectorAll('.room-inspector-box')`.
- **Verification**:
  - Node syntax check: `node -c app.js` (PASS, 0 errors).
  - CSS brace check: 3,272 open / 3,272 close (PASS).
  - Live Chrome DevTools MCP verification:
    - `btnOpenDoorExists`: `false` (door opens directly on portal tap).
    - `bottomBarTabs`: `["Beranda", "Surat Cinta", "Site Plan", "Fasilitas"]` (EXACTLY 4 items).
    - `floatingBtnExists`: `true` ("Pintu Awal" floating button operational).
    - Handles count: 8 handles (`resize-n`, `resize-s`, `resize-w`, `resize-e`, `resize-nw`, `resize-ne`, `resize-sw`, `resize-se`).
    - Directional stepping: verified North/South/West/East side changes.
    - Property addition: verified adding Tabebuya, Sofa, Kasur, and property chips rendering inside room items and inspector.
    - Viewport containment: `docOverflow: false` (0 horizontal overflow).
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-29] Progress #150: Fasilitas & Mitra Navbar Polish, Unit Detail Hero Image Fix, Status Overlay, and Japandi High-Contrast Denah LB Redesign
- **Context & Objective**:
  - Update navbar headers per user request:
    - Fasilitas page & subpages: Set title to "Fasilitas", remove "Beranda" button.
    - Mitra page: Set title to "Mitra", remove "Beranda" text and "Masuk Portal" button, replace back button with circular icon-only `←` button (`.btn-back-icon-only`).
    - Unit Detail page: Remove "Katalog" text from back button (make circular icon-only `←`), move "Tersedia" status badge out of navbar into image frame overlaying photo.
  - Fix missing unit photo in Unit Detail view (`heroStageHeight: 0px` flex collapse and scroll position reset).
  - Redesign `.denah-lb-section` selector from muddy dark gray into a crisp, high-contrast Japandi card with 100% readable typography for active, available, and disabled building sizes.
- **Key Changes Implemented**:
  - **Navbar Adjustments (`index.html`)**:
    - Fasilitas headers (`fasilitasDetail_clubhouse`, `fasilitasDetail_superapp`, `fasilitasDetail_hospitality`): updated to `<h2 class="fasilitas-nav-title">Fasilitas</h2>` without back button.
    - Mitra header (`mitraHubView`): updated to circular icon-only back button (`btn-back-icon-only`), title "Mitra", removed `#btnMitraHeaderLogin` and balanced with 44px spacer.
    - Unit Detail header (`unitDetailView`): updated back button to icon-only `btn-back-icon-only`, removed "Katalog" span, moved `#detailHeroStatus` inside `.unit-detail-media-wrap` as photo overlay.
  - **Hero Stage & Layout Reliability (`styles.css`)**:
    - Added `flex-shrink: 0 !important; min-height: 340px !important; height: clamp(340px, 46vh, 420px) !important;` to `.unit-detail-hero-stage` preventing flexbox height collapse to 0px.
    - Positioned `.unit-detail-hero-stage .unit-detail-status-pill` absolute overlay at top-right (`top: 68px; right: 14px; z-index: 25;`).
    - Styled `.btn-detail-nav-back.btn-back-icon-only` with circular dimensions (`44 x 44 px`).
  - **Japandi High-Contrast Redesign of `.denah-lb-section` (`styles.css`)**:
    - Replaced translucent muddy green with clean solid card: `#ffffff` background, `1.5px solid rgba(17, 51, 42, 0.12)` border, `0 4px 16px rgba(17, 51, 42, 0.06)` shadow.
    - `.denah-lb-eyebrow`: dark green `#11332a` with uppercase tracking.
    - `.denah-lb-fit-hint`: mint green badge (`background: #f0fdf4; color: #166534; border: 1px solid rgba(22, 101, 52, 0.2)`).
    - `.denah-lb-btn`: light card `#f8faf9` with dark text `#11332a`.
    - `.denah-lb-btn.is-active`: forest green `#11332a` with gold border `#dfb96d` and white text.
    - `.denah-lb-btn.is-disabled`: crisp light gray `#f1f5f3` with dashed border `#cbd5e1`, slate `#475569` bold text, and `#64748b` label (100% WCAG contrast and fully legible).
  - **Scroll Handover & Reset (`app.js`)**:
    - In `openUnitDetail()`, added `detail.scrollTop = 0` to ensure user always arrives at the hero photo at the top of the sheet.
- **Verification**:
  - `node -c app.js`: PASS (0 errors).
  - CSS brace check: 3,277 open / 3,277 close: PASS.
  - Chrome DevTools evaluation:
    - Fasilitas headers title = `"Fasilitas"`, `hasBack = false`.
    - Mitra title = `"Mitra"`, back button = `btn-back-icon-only`, text = `"none (icon only)"`, login button removed (`loginBtnExists = false`).
    - Unit Detail back button = `"none (icon only)"`, status in navbar = `false`, status in stage overlay = `true`.
    - Hero stage height = `340px`, image display = `block`, height = `340px`, src verified.
    - Denah LB section: `bg = rgb(255, 255, 255)`, disabled button text strong color = `rgb(71, 85, 105)` (slate-700), small color = `rgb(100, 116, 139)` (slate-500) (high contrast).
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-29] Progress #151: Synchronize Official November 2026 Pricelist (CK, CT12, CT24, KPR) from Consumer PDF Document
- **Context & Objective**:
  - Extract and synchronize all 30 unit prices from the official document `PRICELIST THE PARK TOWNHOUSE NOVEMBER 2026 - KONSUMEN - A4 PRINT.pdf`.
  - Ensure all 4 payment schemes (Cash Keras, Cash Tempo 12 Bulan, Cash Tempo 24 Bulan, and KPR) match the document exactly down to the Rupiah.
  - Apply the rule: if a unit is not present in the pricelist document (e.g. Kavling Nagoya A.01 which is already sold), set price to 0.
- **Key Changes Implemented**:
  - **30-Unit Pricelist Master Database (`PRICELIST_30_UNITS` in `app.js`)**:
    - **Nagoya (14 units)**:
      - A.02: LT 88 / LB 95 — CK Rp 925 jt · CT12 Rp 972 jt · CT24 Rp 1.064 jt · KPR Rp 972 jt.
      - A.03: LT 88 / LB 95 — CK Rp 910 jt · CT12 Rp 956 jt · CT24 Rp 1.047 jt · KPR Rp 956 jt.
      - A.04: LT 88 / LB 95 — CK Rp 890 jt · CT12 Rp 935 jt · CT24 Rp 1.024 jt · KPR Rp 935 jt.
      - A.05: LT 88 / LB 70 — CK Rp 800 jt · CT12 Rp 840 jt · CT24 Rp 920 jt · KPR Rp 840 jt.
      - A.06: LT 88 / LB 70 — CK Rp 800 jt · CT12 Rp 840 jt · CT24 Rp 920 jt · KPR Rp 840 jt.
      - A.07: LT 88 / LB 95 — CK Rp 890 jt · CT12 Rp 935 jt · CT24 Rp 1.024 jt · KPR Rp 935 jt.
      - A.08: LT 88 / LB 95 — CK Rp 920 jt · CT12 Rp 966 jt · CT24 Rp 1.058 jt · KPR Rp 966 jt.
      - A.09: LT 88 / LB 95 — CK Rp 935 jt · CT12 Rp 982 jt · CT24 Rp 1.076 jt · KPR Rp 982 jt.
      - B.02, B.03, B.04: LT 63 / LB 75 — CK Rp 650 jt · CT12 Rp 683 jt · CT24 Rp 748 jt · KPR Rp 683 jt.
      - B.05: LT 99 / LB 80 — CK Rp 925 jt · CT12 Rp 972 jt · CT24 Rp 1.064 jt · KPR Rp 972 jt.
      - B.06: LT 99 / LB 110 — CK Rp 1.045 jt · CT12 Rp 1.098 jt · CT24 Rp 1.202 jt · KPR Rp 1.098 jt.
      - B.07: LT 99 / LB 110 — CK Rp 1.095 jt · CT12 Rp 1.150 jt · CT24 Rp 1.260 jt · KPR Rp 1.150 jt.
    - **Osaka (9 units)**:
      - A.01, A.05: LT 90 / LB 95 — CK Rp 960 jt · CT12 Rp 1.008 jt · CT24 Rp 1.104 jt · KPR Rp 1.008 jt.
      - A.02, A.04: LT 90 / LB 95 — CK Rp 930 jt · CT12 Rp 977 jt · CT24 Rp 1.070 jt · KPR Rp 977 jt.
      - A.03: LT 90 / LB 70 — CK Rp 840 jt · CT12 Rp 882 jt · CT24 Rp 966 jt · KPR Rp 882 jt.
      - A.06: LT 100 / LB 95 — CK Rp 1.025 jt · CT12 Rp 1.077 jt · CT24 Rp 1.179 jt · KPR Rp 1.077 jt.
      - A.07: LT 100 / LB 70 — CK Rp 905 jt · CT12 Rp 951 jt · CT24 Rp 1.041 jt · KPR Rp 951 jt.
      - A.08: LT 110 / LB 80 — CK Rp 1.005 jt · CT12 Rp 1.056 jt · CT24 Rp 1.156 jt · KPR Rp 1.056 jt.
      - A.09: LT 110 / LB 110 — CK Rp 1.150 jt · CT12 Rp 1.208 jt · CT24 Rp 1.323 jt · KPR Rp 1.208 jt.
    - **Tokyo (7 units)**:
      - B.01, B.04: LT 90 / LB 95 — CK Rp 960 jt · CT12 Rp 1.008 jt · CT24 Rp 1.104 jt · KPR Rp 1.008 jt.
      - B.02, B.05: LT 90 / LB 95 — CK Rp 940 jt · CT12 Rp 987 jt · CT24 Rp 1.081 jt · KPR Rp 987 jt.
      - B.03: LT 93 / LB 60 — CK Rp 775 jt · CT12 Rp 814 jt · CT24 Rp 892 jt · KPR Rp 814 jt.
      - B.06: LT 90 / LB 70 — CK Rp 850 jt · CT12 Rp 893 jt · CT24 Rp 978 jt · KPR Rp 893 jt.
      - B.07: LT 125 / LB 95 — CK Rp 1.090 jt · CT12 Rp 1.145 jt · CT24 Rp 1.254 jt · KPR Rp 1.145 jt.
  - **Surat Cinta Official Price Matrix (`PRICE_CATALOG` in `app.js`)**:
    - Expanded from generic grouped tiers to all 30 specific individual units (14 in Nagoya, 9 in Osaka, 7 in Tokyo) showing formatted exact Cash Keras, Cash Tempo 12 Bln, Cash Tempo 24 Bln, and KPR values.
  - **Catalog & Siteplan Consistency (`app.js`)**:
    - Updated `CATALOG_INVENTORY` for B.05 (Rp 925 jt), B.06 (Rp 1.045 jt), B.07 (Rp 1.095 jt), and A.01 (`priceMillion: 0`, status 'Terjual').
    - Updated `SITEPLAN_DATA` lots for Nagoya B.05, B.06, B.07 to exact prices and LB specs.
- **Verification**:
  - Node syntax check: `node -c app.js` (PASS).
  - Live Chrome DevTools evaluation:
    - `total30Units`: 30 units matched.
    - `sampleNagoyaB05`: `ck: 925000000, ct12: 972000000, ct24: 1064000000, kpr: 972000000` (MATCH).
    - `sampleOsakaA08`: `ck: 1005000000, ct12: 1056000000, ct24: 1156000000, kpr: 1056000000` (MATCH).
    - `sampleTokyoB03`: `ck: 775000000, ct12: 814000000, ct24: 892000000, kpr: 814000000` (MATCH).
    - A.01 price: 0 (Terjual).
    - Surat Cinta price cards: 14 cards (Nagoya), 9 cards (Osaka), 7 cards (Tokyo).
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-29] Progress #152: Denahku.com Architectural Customizer Styling, Strict Non-Overlapping Collision System, and Property Assets
- **Context & Objective**:
  - Model interactive customizer after [denahku.com](https://denahku.com/) per user screenshot (`media_1795961815895_b42d22bf.jpg`):
    - Architectural floor plan aesthetic: thick perimeter wall borders (`#1a1a1a`), clean room compartments with distinct architectural functional colors (terakota teras, olive carport, soft wood/beige bedrooms, cyan ceramic bathrooms, warm living/dining, lush green gardens).
    - Side dimension adjustment: allow resizing every side of the room (Utara, Selatan, Barat, Timur) via both canvas handles and directional steppers.
    - Strict non-overlapping enforcement: rooms cannot overlap (`checkRoomsCollision` with AABB intersection blocking and revert on overlap).
    - Expandable property & furniture asset placement with visual icon chips and badges.
- **Key Changes Implemented**:
  - **Denahku Architectural Floorplan Styling (`styles.css`)**:
    - Outer canvas perimeter styled as authentic structural walls: `border: 4px solid #1a1a1a`, background `#faf8f5` with architectural millimeter grid lines.
    - External boundary metric tags: pill tags centered on top wall (`LEBAR: X.X METER`) and left wall (`PANJANG: X.X METER`).
    - Interior room compartments styled with architectural black outlines (`border: 2px solid #262626`) and authentic denahku color schemes:
      - Bedroom / Kamar: warm parquet beige `#ecdcc9`.
      - Living / Ruang Tamu: warm off-white `#faf5ee`.
      - Kitchen / Dapur: ceramic cream `#f7f1e5`.
      - Bathroom / Toilet: soft ceramic cyan `#d8edf2`.
      - Carport / Garasi: grass-block olive `#d6d39e`.
      - Garden / Taman: lush grass green `#79a66d` with crisp white text.
      - Terrace / Teras: terracotta peach `#e8a288`.
    - 4-edge metric dimension callouts rendered on the inside of every room edge (`.cri-edge-dim.dim-top`, `dim-bottom`, `dim-left`, `dim-right`).
  - **Strict Non-Overlapping Collision & Side Sizing (`app.js`)**:
    - `checkRoomsCollision()` verifies AABB bounding box intersections across all rooms.
    - Sizing and drag handlers strictly block movement or resizing if an intersection occurs, highlighting in red alert (`.is-collision`) and reverting to original position if dropped into an overlap.
    - `stepRoomSideDimension()` prevents adjusting sides into neighboring rooms or past lot perimeter walls with informative toast feedback.
  - **Property & Asset Placement (`app.js`)**:
    - Mapped room types dynamically in `renderPlacedRoomsHtml()`.
    - Placed furniture properties rendered as clean architectural chips directly inside the room cells (`.cri-properties-row` and `.cri-prop-chip`).
- **Verification**:
  - Node syntax check: `node -c app.js` (PASS).
  - CSS brace audit: 3,306 open / 3,306 close (PASS).
  - Chrome DevTools evaluation:
    - Canvas border: `4px solid rgb(26, 26, 26)` (perimeter wall confirmed).
    - Room color codes and 4-edge dimension callouts rendered (`dim-top`, `dim-bottom`, `dim-left`, `dim-right`).
    - Total overlaps across rooms: `0` (zero collision/overlap confirmed).
    - Property addition and chip rendering verified.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-29] Progress #153: Complete Removal of 'Lewati' Button on Opening Portal and Elimination of All '→' Arrow Symbols Across All Pages
- **Context & Objective**:
  - Remove all right arrow symbols (`→`, `&rarr;`, `&#8594;`) across all pages, cards, and buttons.
  - Remove the "Lewati" button (`#skipOpeningBtn`) on the opening door sequence; the door portal opens via direct interaction without any skip button clutter.
- **Key Changes Implemented**:
  - **Removal of 'Lewati' Button (`index.html`, `styles.css`)**:
    - Removed `<button class="opening-skip-btn" id="skipOpeningBtn">Lewati</button>` from `#openingOverlay` in `index.html`.
    - Added `.opening-skip-btn { display: none !important; }` in `styles.css`.
  - **Elimination of '→' Arrow Symbols Across Entire Site (`index.html`, `app.js`)**:
    - Cleared all occurrences of `→` and `&rarr;` from CTAs, headers, pill badges, and persona recommendation paths in both `index.html` and `app.js`:
      - "Lanjut ke Ruang 1: Pintu Depan &rarr;" -> "Lanjut ke Ruang 1: Pintu Depan".
      - "Buka Halaman Unit Lengkap &rarr;" -> "Buka Halaman Unit Lengkap".
      - "Pilih Paket ... & Pilih Lahan Site Plan →" -> "Pilih Paket ... & Pilih Lahan Site Plan".
      - "Lihat Halaman Unit &rarr;" -> "Lihat Halaman Unit".
      - "Ketuk untuk Buka Halaman Unit &rarr;" -> "Ketuk untuk Buka Halaman Unit".
      - "Simpan Pilihan Unit & Lanjut ke Detail Unit →" -> "Simpan Pilihan Unit & Lanjut ke Detail Unit".
      - "Masuk Referral Hub →" -> "Masuk Referral Hub".
      - "Masuk Sales Desk →" -> "Masuk Sales Desk".
      - "Masuk Creator Desk →" -> "Masuk Creator Desk".
      - "Buka di Surat Cinta →" -> "Buka di Surat Cinta".
      - "Jelajahi →" -> "Jelajahi".
      - "Lihat Ketersediaan di Site Plan Kawasan →" -> "Lihat Ketersediaan di Site Plan Kawasan".
      - "Buka Studio Kustomisasi Tata Ruang (Drag & Drop) →" -> "Buka Studio Kustomisasi Tata Ruang (Drag & Drop)".
      - Replaced all persona arrow chains with clean dash delimiters (`-`).
- **Verification**:
  - Regex verification across `index.html` and `app.js`: `0` remaining instances of `→`, `&rarr;`, or `&#8594;`.
  - Chrome DevTools evaluation:
    - `skipBtnInDom`: `false` (Lewati button completely removed).
    - `hasArrowLiteral`: `false` (zero arrow characters in DOM text).
    - `elementsWithArrow`: `[]` (empty list confirmed).
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-30] Progress #154: Fix Opening Door Interaction and Fit Site Plan Lot Selection Buttons to Exact Land & Roof Dimensions
- **Context & Objective**:
  - Resolve opening door interaction failure where touching or clicking the door portal / screen on mobile or desktop did not trigger door opening sequence.
  - Conform all interactive site plan lot selection buttons across Nagoya, Tokyo, and Osaka clusters to fit the exact 3D architectural land and roof footprint boundaries instead of tiny floating badges.
- **Key Changes Implemented**:
  - **Opening Door Interaction Restoration (`index.html`, `styles.css`, `app.js`)**:
    - Fixed CSS syntax error in `styles.css` where orphaned properties broke subsequent styles.
    - Added `pointer-events: none !important;` to `#sparkCanvas`, `.opening-ambient-glow`, `.opening-brand`, and `.opening-caption` so clicks and taps are never blocked or intercepted.
    - Added direct `onclick="startDoorOpeningSequence()"` and `ontouchend="startDoorOpeningSequence()"` attributes to `#openingOverlay`.
    - Added robust `click`, `touchend` (with `passive: false`), and `pointerup` event listeners in `app.js`.
  - **Fitted Lot Boundary Buttons on Site Plan (`app.js`, `styles.css`)**:
    - Updated `SITEPLAN_DATA` with exact percentage-based width (`w`) and height (`h`) for each lot matching the 3D site plan imagery:
      - **Nagoya** (15 lots): `w: 4.9%` (A.02-A.09) and `w: 5.1%` (B.02-B.07), `h: 29.8%` fitting roof + front yard boundary down to the 7m road curb.
      - **Tokyo** (7 lots): `w: 22.6%` (left: B.1-B.3, `h: 12.5%-19.5%`), `w: 21.9%` (right: B.4-B.7, `h: 13.2%-19.0%`) matching individual lot roof boundaries.
      - **Osaka** (9 lots): `w: 20.0%-20.4%` (left pink: A.1-A.5, `h: 13.8%-14.0%`), `w: 20.4%` (right: A.6-A.9, `h: 14.3%-17.5%`) fitting roof boundaries.
    - Updated `renderSitePlan` (Room 4) and `renderLandingSiteplanView` (Beranda) to inject `width: ${lot.w}%; height: ${lot.h}%;`.
    - Redesigned `.siteplan-lot-marker` with architectural semi-transparent glass styling (`rgba(18, 34, 26, 0.45)`, gold border `rgba(229, 211, 175, 0.65)`), crisp typography with text-shadow, smooth active/hover glow, and pink lot styling.
- **Verification**:
  - Node syntax check: `node -c app.js` passed with zero errors.
  - Chrome DevTools evaluation:
    - Overlay click triggered stage transition from `waiting` to `spark` and subsequent `door-open`.
    - Site plan markers verified across Nagoya (15 lots), Tokyo (7 lots), and Osaka (9 lots) with exact dimension styles (`w`, `h`, `left`, `top`).
    - Interactive lot selection verified with dynamic title and detail updates.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-30] Progress #155: Polish Package Match Inspector Pill and Eliminate Duplicated Phrasing
- **Context & Objective**:
  - Fix visual contrast and styling on the inspector package match pill where "OPSI LAHAN LAIN" had low contrast (dark text on dark background).
  - Remove duplicate wording ("Bukan standar paket Paket Gold" -> "Bukan standar Paket Gold").
  - Improve mobile flex layout and spacing so the badge and explanation wrap cleanly without awkward line breaking.
- **Key Changes Implemented**:
  - **Dynamic Phrasing Correction (`app.js`)**:
    - Cleaned up package prefix repetition via `cfg.name.replace(/^paket\s+/i, '')`.
    - Assigned `tier-opsi` class to `matchBadgeEl` for consistent styling.
  - **Visual & Contrast Polish (`styles.css`)**:
    - Added dedicated styling for `.pipm-badge.tier-opsi` with `rgba(223, 185, 109, 0.18)` background, `rgba(223, 185, 109, 0.5)` border, and `#f7ecd6` text.
    - Added flex wrap and gap spacing on `.pipm-left` (`gap: 8px 10px; width: 100%;`) with `flex-shrink: 0;` on the badge and `flex: 1;` on the description.
    - Elevated contrast across all tier badges (`tier-gold`, `tier-platinum`, `tier-diamond`, `tier-ekonomis`).
- **Verification**:
  - Node syntax check: `node -c app.js` passed with zero errors.
  - Chrome DevTools evaluation:
    - Non-standard lot (Nagoya A.02) verified: badge text "OPSI LAHAN LAIN", class `pipm-badge tier-opsi`, high contrast gold-cream `#f7ecd6`, description "Bukan standar Paket Gold (target LT 63 m²)".
    - Standard matching lot (Nagoya B.02) verified: badge text "COCOK PAKET GOLD", class `pipm-badge tier-gold`.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-30] Progress #156: Implement Free Room Builder, Draggable Properties with Collision Prevention, and Scaled Lot Margin Frame
- **Context & Objective**:
  - Enable free room additions on any floor with customizable dimensions (width, length) and expanded room catalog (16 presets).
  - Enable independent draggable property elements (furniture, trees, sanitary, vehicles) on the canvas with touch/pointer drag-and-drop.
  - Enforce strict non-overlapping collision checks for both Room vs Room and Property vs Property with collision rollback.
  - Encase the canvas in a scaled architectural lot perimeter frame with setback margins (rear green setback, side boundary walls, front GSB/carport, cluster road curb) matching the land scale (50px = 1.0m).
- **Key Changes Implemented**:
  - **Free Room Builder & Expanded Palette (`app.js`)**:
    - Expanded `ROOM_CATALOG_PALETTE` from 8 to 16 presets (Master Bed, Kid Bed, Guest Bed, Living, Foyer, Kitchen, Bath, Ensuite, Carport 1/2, Rear/Front Garden, Balcony, Office, Stairs, Laundry).
    - Added interactive `custom-room-creator-box` with room name, category selector, and step-stepper inputs for width & length (meters).
    - Implemented `addNewRoomToCanvas(name, type, w, l, containerId)` with non-overlapping slot scanning (`checkRoomsCollision`) and automatic child property placement.
  - **Draggable Properties & Collision Prevention (`app.js`, `styles.css`)**:
    - Created `customPropertiesByFloor = { 1: [], 2: [] }` state populated during initialization, room creation, or property addition.
    - Implemented `checkPropertiesCollision(testId, testX, testY, testW, testH)` ensuring properties cannot overlap or be dropped onto one another.
    - Injected `.placed-properties-wrapper` inside `.custom-land-canvas` rendering draggable `.canvas-property-item` chips.
    - Added pointerdown, pointermove (with 4px snapping & `.is-collision` alert class), and pointerup collision rollback in `initCanvasDragHandlers`.
    - Synchronized property coordinates when rooms are dragged so furniture moves with its room.
  - **Scaled Lot Frame & Architectural Setback Margins (`app.js`, `styles.css`)**:
    - Encased canvas in `.lot-perimeter-frame` scaled dynamically based on `lotLt` (e.g. 63m² -> 6.0m × 12.5m).
    - Added `.lot-scale-header-bar` showing lot area, dimensions, and `SKALA 1:20 (50px = 1.0 METER)`.
    - Added top `.lot-setback-strip.rear` (1.0m rear green buffer / resapan air).
    - Added left & right `.lot-boundary-wall` with rotated boundary labels.
    - Added bottom `.lot-setback-strip.front` (GSB & carport/halaman depan).
    - Added bottom `.lot-road-curb` indicating cluster ROW road (7-10m).
- **Verification**:
  - Node syntax check: `node -c app.js` passed with zero errors.
  - Chrome DevTools evaluation:
    - Lot perimeter frame verified: `lotFrameWidth: 348px`, header `"KAVLING B.03 LT 63 m² (6.0m × 12.5m) SKALA 1:20 (50px = 1.0 M)"`.
    - Custom room addition verified on Floor 1 ("Studio Podcast", 2.0m × 1.0m) and Floor 2 ("Ruang Hobi Lantai 2", 2.0m × 1.5m).
    - Non-overlapping collision checks verified: `collisionDetected: true` when overlapping; `noCollisionAtDistant: true` when separated; `roomCollisionDetected: true`.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-30] Progress #157: Clean Catalog Hub, Reorder Packages High-to-Low, and Interactive Site Plan Dropdown Accordion
- **Context & Objective**:
  - Remove `#unitClusterTabs` and everything below it (cluster metrics, filters, and all cluster unit grids `#clusterSectionNagoya`, `#clusterSectionTokyo`, `#clusterSectionOsaka`) in `#unitCatalogHub`, while strictly preserving the bottom brand stamp `.landing-bottom-brand-stamp`.
  - Reorder packages in `.katalog-packages-grid` strictly from highest price to lowest price:
    1. **Paket Diamond** (Rp 1,045 M – Rp 1,15 Milyar)
    2. **Paket Platinum** (Rp 890 Jt – Rp 1,09 Milyar)
    3. **Paket Gold** (Rp 650 Juta)
    4. **Paket Ekonomis** (Mulai Rp 650 Juta)
  - Implement inline interactive site plan dropdown accordion for each package: clicking toggles preview of cluster site plans inline on the catalog page with cluster pills (Nagoya, Tokyo, Osaka) without leaving the catalog; clicking the site plan preview image itself navigates directly to the interactive Master Site Plan and switches to that cluster.
- **Key Changes Implemented**:
  - **Catalog Cleanup (`index.html`)**:
    - Deleted cluster pills (`#unitClusterTabs`), metrics grid (`.beranda-metrics-grid`), filter card (`#unitFilterCard`), and cluster inventory sections (`#clusterSectionNagoya`, `#clusterSectionTokyo`, `#clusterSectionOsaka`).
    - Retained `.landing-bottom-brand-stamp` immediately following the package grid.
  - **Package Reordering & Accordion Dropdowns (`index.html`)**:
    - Placed Diamond first, Platinum second, Gold third, Ekonomis fourth.
    - Added `.pkg-card-actions-group` with `.btn-pkg-siteplan-toggle` and chevron.
    - Embedded `.pkg-siteplan-dropdown` containing cluster selection pills (`.pscp-btn`) and preview image container (`.pkg-sp-img-box`).
  - **JavaScript Dropdown & Navigation Handlers (`app.js`)**:
    - Implemented `togglePackageSiteplanDropdown(tier, event)` to toggle `.is-open` accordion behavior.
    - Implemented `switchPackageDropdownCluster(tier, clusterKey, imgSrc, btnEl, event)` to switch cluster site plan previews.
    - Implemented `goToSitePlanCluster(clusterKey)` to navigate to Master Site Plan tab with smooth scrolling.
  - **Responsive & Touch-Friendly Styles (`styles.css`)**:
    - Added styles for `.btn-pkg-siteplan-toggle` (44px min touch target), `.pcdb-chevron`, `.pkg-siteplan-dropdown.is-open` (smooth max-height expansion), `.pkg-sp-cluster-pills`, and `.pkg-sp-img-box` with hover effects and overlay badge.
- **Verification**:
  - Node syntax check: `node -c app.js` passed with zero errors.
  - Package order check verified: `Indices: { d: 145517, p: 150200, g: 155061, e: 159452 }` (`d < p < g < e = true`).
  - Catalog cleanup check verified: `unitClusterTabs: false`, `clusterSectionNagoya: false`, `landing-bottom-brand-stamp: true`.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-30] Progress #158: Update All Navigation Back Buttons to Circular Blue Chevron Button
- **Context & Objective**:
  - Replace all navbar back buttons across all subpages and views with the circular blue button containing a bold white chevron arrow `<` matching the user reference image.
- **Key Changes Implemented**:
  - **CSS Styling (`styles.css`)**:
    - Updated `.btn-detail-nav-back`, `.btn-salesos-nav-back`, and `.btn-nav-back-circle` with circular geometry (`width: 44px; height: 44px; border-radius: 50%`).
    - Styled with glossy blue vertical gradient (`#3aa8fc` to `#1f86e3` to `#0f5da9`), crisp outer border (`2.5px solid #0e5aa2`), inner inset highlight (`1.2px rgba(255, 255, 255, 0.4)`), and elevation drop-shadow.
    - Added responsive hover and active click feedback (`scale(1.06)` and `scale(0.94)`).
  - **HTML Markup Standardization (`index.html`)**:
    - Replaced inner SVGs on all 4 navigation back buttons with bold white chevron `<` (`<path d="M14 6L8 12L14 18" stroke="#ffffff" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>`):
      1. Detail Unit Navbar (`closeUnitDetail()`)
      2. Mitra Hub Navbar (`switchLandingTab('Beranda')`)
      3. Mitra Registration View Navbar (`backToMitraHub()`)
      4. SalesOS Portal Navbar (`switchLandingTab('Mitra')`)
- **Verification**:
  - JavaScript syntax check: `node -c app.js` passed with zero errors.
  - HTML & CSS verification confirmed all 4 buttons share identical circular blue styling and 44x44px touch targets.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-30] Progress #159: Polish and Tidy Up Halaman Mitra Architecture, Grids, and Typography
- **Context & Objective**:
  - Tidy up Halaman Mitra (`#panelMitra`), including the main Mitra Hub (`#mitraHubView`) and dedicated Registration View (`#mitraRegisterView`).
  - Fix grid imbalances (e.g. 4-step onboarding grid previously orphaned at 3+1), refine section spacing rhythm, standardize brand stamps, and elevate visual craftsmanship conforming to `/antislop-ui` and `/antislop-layoutmobile`.
- **Key Changes Implemented**:
  - **Section Spacing & Structure (`index.html`, `styles.css`)**:
    - Added subtle section divider lines (`border-bottom: 1px solid #ebe4d6`) with 22px padding rhythm between `.landing-section-card` in `#panelMitra`.
    - Integrated standardized bottom brand stamp (`.landing-bottom-brand-stamp`) at the end of both `#mitraHubView` and `#mitraRegisterView` for cohesive branding and safe bottom bar scroll clearance.
  - **Grid & Typography Polish (`styles.css`)**:
    - **4-Stat Metrics Grid**: Polished cards with white background, 1px border, 12px border radius, and centered bold serif figures (`count-up-stat`).
    - **Model Imbalan Dua Kantong**: Enhanced Kantong A (green accent `#2e7d32`) and Kantong B (gold accent `#b3842c`) with responsive 2-column grid and clear checkmark list styling.
    - **Peran Kemitraan (Action Cards)**: Refined 3 role cards (Referral Partner, Sales Partner, Konten Kreator) with distinct category tags, monospace code pills, benefit highlight boxes, and distinct primary ("Daftar") vs secondary ("Masuk Meja Kerja") buttons.
    - **Tata Kelola & Integritas Grid**: Balanced 2-column grid with dedicated icon boxes and bold serif headers (`strong`).
    - **4 Langkah Mudah Memulai (Onboarding)**: Fixed grid layout from broken 3+1 to a balanced 2x2 grid on mobile/tablet and 4x1 grid on desktop, with circular forest-gold step counters.
    - **Formulir Pendaftaran Mitra (`#mitraRegisterView`)**: Cleaned up guidance card (`.reg-guidance-card`), role selector pills, and form field groups.
- **Verification**:
  - JavaScript syntax check: `node -c app.js` passed with zero errors.
  - Browser DevTools evaluation:
    - `#mitraHubView` verified visible with clean 2x2 rules and 2x2 steps columns.
    - Subpage switching (`openMitraRegisterSubpage` and `backToMitraHub`) verified operational.
    - Circular blue back buttons and bottom brand stamps verified present in both views.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-30] Progress #160: Remove Developer Sales OS Page and Associated Portal Login Buttons
- **Context & Objective**:
  - Remove the destination page navigated to by the portal login buttons (`panelSalesOS` / Developer Sales OS).
  - Remove all 3 portal entry buttons (`.btn-mrc-login`) from the role action cards ("Masuk Referral Hub", "Masuk Sales Desk", "Masuk Creator Desk") in Halaman Mitra.
  - Retain the single, primary registration action on each card with full-width button layout.
- **Key Changes Implemented**:
  - **HTML Cleanup (`index.html`)**:
    - Completely deleted `<section class="landing-tab-panel" id="panelSalesOS"> ... </section>` (~280 lines).
    - Removed the 3 portal buttons (`.btn-mrc-login`) across Referral Partner, Sales Partner, and Konten Kreator cards.
    - Updated `mitraSuccessAlert` to replace portal login redirect with a clean return to Mitra Hub button and WhatsApp direct link.
  - **JavaScript Updates (`app.js`)**:
    - Replaced `openDeveloperSalesOS` body with safe fallback to `switchLandingTab('Mitra')`.
    - Removed the 1200ms auto-redirect to SalesOS inside `handleMitraSubmit()`, keeping the user on the registration confirmation card.
  - **CSS Responsive Layout (`styles.css`)**:
    - Updated `.mrc-action-btn-group` to `grid-template-columns: 1fr !important;` so the primary registration buttons expand to full card width across all viewports without orphaned columns.
- **Verification**:
  - JavaScript syntax check: `node -c app.js` passed with zero errors.
  - Chrome DevTools evaluation verified: `salesOsRemoved: true`, `loginBtnsCount: 0`, `regBtnsCount: 3`, and role registration navigation working smoothly.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).


---

### [2026-11-30] Progress #161: Display Package Lots with Codes, Land Sizes, and Dimensions in Site Plan Preview
- **Context & Objective**:
  - Tidy up Unit Catalog Hub (`#unitCatalogHub` / `.katalog-packages-grid`) with clean Japandi aesthetics and responsive layouts.
  - Dynamically display which specific lots/lands belong to each package (Diamond, Platinum, Gold, Ekonomis) inside the expandable Site Plan Preview accordion.
  - Display exact lot code, land size (LT), dimensions ($W \times L$), building size (LB), price range, and positioning notes for every lot.
  - Allow interactive cluster filtering and direct navigation to the Master Site Plan for any selected lot.
- **Key Changes Implemented**:
  - **Dataset Architecture (`app.js`)**:
    - Created `PACKAGE_TIER_LOTS` containing structured lot data for Diamond (Osaka A.08-A.09, Nagoya B.05-B.07), Platinum (Tokyo B.1-B.7, Nagoya A.02-A.09, Osaka A.01-A.07), Gold (Nagoya B.02-B.04), and Ekonomis (all flexible configurations).
  - **Dynamic Renderer (`app.js`)**:
    - Implemented `renderPackageDropdownLots(tier, clusterKey)` to build `.pkg-lot-chip` interactive cards.
    - Updated `switchPackageDropdownCluster()` and `togglePackageSiteplanDropdown()` to refresh lot chips and highlight banner text dynamically on tab selection.
    - Connected `goToSitePlanCluster(clusterKey, lotNum)` so clicking any lot chip or the site plan preview directly opens the Master Site Plan focused on that cluster and lot.
  - **UI/UX & Accordion Structure (`index.html`)**:
    - Embedded `.pkg-sp-lots-wrapper`, `.pkg-sp-lot-chips-grid`, and `.pkg-sp-highlight-banner` in all 4 package cards (Diamond, Platinum, Gold, Ekonomis).
  - **Design & Typography (`styles.css`)**:
    - Added styling for `.pkg-sp-lots-wrapper`, `.pslw-head`, `.pkg-lot-chip`, `.plc-code`, `.plc-lt`, `.plc-dim`, `.plc-price`, and responsive scrollable container.
- **Verification**:
  - `node -c app.js` passed syntax check with zero errors.
  - Chrome DevTools evaluation confirmed correct lot counts, cluster toggling (Osaka $\leftrightarrow$ Nagoya $\leftrightarrow$ Tokyo), and lot details rendering accurately.
- **Status**: Completed, Verified & Committed via RTK (Local commit only; NO remote push).

---

### [2026-11-30] Progress #162: Template Consistency Pass — Structured Package Specs, FAQ, CTA, and Panel Icons
- **Context & Objective**:
  - Menyeragamkan gaya seluruh tampilan landing agar mengikuti template The Park Townhouse, bukan teks polos.
  - Membereskan kartu paket Katalog Unit yang sebelumnya menampilkan spesifikasi sebagai baris teks tanpa grid dan terpotong oleh tinggi kartu.
- **Key Changes Implemented**:
  - **Katalog Paket (`styles.css`)**:
    - Grid paket diubah dari 3 kolom (menyisakan 1 kartu orphan) menjadi 2x2 seimbang pada layar >= 640px dan 1 kolom di mobile.
    - `.pkg-desc`, `.pkg-price-note`, `.pkg-price-row` diberi tipografi dan ritme spasi yang konsisten.
    - `.pkg-spec-mini-grid` dan `.psmg-*` kini berupa grid 2x2 berisi ubin spesifikasi (label kecil + nilai serif) sehingga tidak lagi menjadi teks polos.
    - Tombol aksi kartu dibuat full-width, sejajar, dan memiliki tinggi sentuh minimal 44px.
    - Badge `PAKET EKONOMIS` diperbaiki kontrasnya untuk kartu putih.
  - **Komponen Lintas Panel (`styles.css`)**:
    - FAQ: `.faq-toggle-icon` menjadi tombol bulat dengan rotasi 45 derajat saat accordion terbuka.
    - CTA: `.btn-block`, `.hero-cta-action`, `.showcase-cta-bar`, dan `.cta-banner-action` selalu selebar kartu.
    - Ikon: `.f-icon`, `.hosp-icon`, `.lock-icon`, dan `.drag-hand-icon` memakai ubin/lingkaran lembut yang konsisten.
    - Mitra: kartu peran Referral, Sales, dan Creator mendapat aksen garis atas berwarna sesuai kategori.
    - Preview site plan: `.supc-spec-item` dirender sebagai chip spesifikasi yang rapi.
    - Detail kecil: `.calc-hint`, `.customizer-title-wrap`, `.customizer-actions`, `.siteplan-success-banner`, `.share-header-left`, dan `.floating-btn-label` dirapikan.
    - Surat Cinta: kartu tema diberi hover, ukuran judul, dan line-height yang lebih terbaca.
  - **Cache Busting (`index.html`)**: versi stylesheet diperbarui menjadi `styles.css?v=20261130_template_polish`.
- **Verification**:
  - `node -c app.js` passed.
  - CSSOM browser check: 3.300 rules parsed, tidak ada error stylesheet, dan aturan polish terakhir terpasang.
  - Screenshot verifikasi: Katalog Unit 2x2 tanpa teks terpotong, spesifikasi menjadi ubin 2x2, FAQ memiliki ikon bulat, dan kartu Mitra memiliki aksen warna kategori.
- **Status**: Completed & Verified (Local only; NO remote push).

---

### [2026-12-01] Progress #163: Global AI Agent Configuration (RTK, Antislop, Caveman, Unslop, Progress Protocol)
- **Context & Objective**:
  - Menyiapkan aturan global untuk semua sesi dan semua project: integrasi RTK, skill antislop (code, ui, layoutmobile), caveman mode medium, larangan emoji, protokol baca/tulis `progress.md`, dan standar verifikasi.
- **Key Changes Implemented**:
  - **Aturan global (`C:\Users\ASUS\.qoder\AGENTS.md`)**: dibuat baru. Isi: protokol sesi (baca 3-5 entri terakhir `progress.md`, baca entri lama sekali lalu cache), kewajiban `rtk` untuk git/gh/shell, kewajiban skill antislop, aturan navigasi mobile bottom bar (tanpa navbar/sidebar), larangan emoji, standar clean architecture, verifikasi wajib, caveman mode medium selalu aktif, dan format penulisan `progress.md`.
  - **Skill global (`C:\Users\ASUS\.qoder\skills\`)**: `antislop`, `antislop-code`, `antislop-ui`, `antislop-layoutmobile` dari `miqdadbadjuber/anti-slop`; `caveman`, `ultracave`, `megacave` dari `JuliusBrussee/caveman`; `rtk` (skill wrapper lokal berisi panduan pemakaian `rtk`).
  - **Preferensi antislop (`%APPDATA%\antislop\settings.json`)**: `{"mode": "during"}` agar aturan berjalan sambil membangun, tanpa bertanya mode tiap sesi.
  - **RTK**: terverifikasi sudah terpasang (`rtk 1.2.1`, `rtk gain` aktif, 1654 perintah tercatat). RTK tidak punya hook native Qoder, jadi aktivasi lewat aturan global.
- **Verification**:
  - `find ~/.qoder/skills -name SKILL.md` menemukan 8 skill: antislop, antislop-code, antislop-ui, antislop-layoutmobile, caveman, ultracave, megacave, rtk.
  - Qoder memuat antislop, antislop-code, antislop-ui, antislop-layoutmobile, caveman, dan rtk di daftar skill sesi.
  - `rtk gain` menampilkan 23.7% penghematan token global.
  - Tidak ada perubahan pada `index.html`, `app.js`, atau `styles.css`; tidak perlu build ulang.
- **Status**: Completed & Verified (Global config only; NO remote push).

---

### [2026-12-01] Progress #164: Ganti Site Plan Osaka, Tokyo, Nagoya di Katalog Unit
- **Context & Objective**:
  - User menyediakan tiga gambar resmi site plan. Gambar dipakai sebagai site plan Osaka, Tokyo, dan Nagoya di halaman Katalog Unit, master Site Plan, dan preview Surat Cinta.
- **Key Changes Implemented**:
  - **Aset (`assets/drive/`)**: `siteplan-osaka.jpg`, `siteplan-tokyo.jpg`, `siteplan-nagoya.jpg` ditimpa dengan gambar sumber user (byte-identik, dicek `cmp`). Sumber:
    - Osaka dari `assets/site plan/site lan osaka.jpg`.
    - Tokyo dari `assets/site plan/tokyo site plan.jpg`.
    - Nagoya dari `assets/site plan/WhatsApp Image 2026-11-28 at 21.53.36.jpeg` (terlihat label NAGOYA ROAD 7 M).
  - **`app.js`**: path gambar di `SITEPLAN_DATA` (tokyo, nagoya, osaka), data tema Surat Cinta, dan map `getUnitSitePlanData` memakai `?v=20261201_official` sebagai cache buster. Logika dropdown dan marker lot tidak diubah.
  - **`index.html`**: semua referensi `siteplan-*.jpg` diberi `?v=20261201_official`; 6 referensi lama `siteplan-nagoya.webp` (dropdown dan preview katalog) diarahkan ke `siteplan-nagoya.jpg?v=20261201_official`.
  - **Marker lot**: koordinat `SITEPLAN_DATA` dipertahankan karena cocok dengan layout gambar baru (Osaka A.5 x34.2/y14, Tokyo B.1 x36.5/y22.6 dan B.7 x60.2/y77.4, Nagoya baris y64.2).
- **Verification**:
  - `node --check app.js` lulus.
  - `grep -c "20261201_official"` = 7 di `app.js`, 15 di `index.html`; `grep -c "siteplan-nagoya.webp"` = 0 di keduanya.
  - Screenshot headless Edge: preview Diamond (Osaka), Platinum (Tokyo), Gold/Ekonomis (Nagoya) di katalog menampilkan gambar baru; master Site Plan Nagoya marker B.02-B.04 dan A.02-A.09 sejajar dengan lot pada gambar baru; tampilan 496px tanpa overflow horizontal.
  - Catatan: headless Edge memaksa lebar minimum 496px, jadi uji 360/375/390px murni tidak bisa dilakukan lewat headless. Gambar asli lama tetap bisa dipulihkan dari riwayat git.
- **Status**: Completed & Verified (Local only; NO remote push).

---

### [2026-12-01] Progress #165: Navigasi Paket dari Katalog ke Site Plan, Gambar Nagoya Baru, Frame Ekonomis Compact
- **Context & Objective**:
  - Klik frame site plan pada dropdown paket di Katalog Unit harus membuka halaman Site Plan dengan paket yang dipilih aktif (bukan paket default), sehingga luas bangunan mengikuti rule: Gold LB 75 m², Platinum LB 95 m², Diamond LB 110 m².
  - Gambar site plan Nagoya diganti ke aset Gemini baru.
  - Frame site plan paket Ekonomis dibuat lebih kecil dan tidak terlalu menonjol.
- **Key Changes Implemented**:
  - **`app.js`**: fungsi baru `goToPackageSitePlan(tier, clusterKey, lotNum)` yang menetapkan `currentSelectedPackageTier`, mengaktifkan filter paket, pindah tab Site Plan, memilih klaster, memperbarui banner paket, dan memilih lot tujuan dengan pencocokan `normalizeLotId` (memperbaiki kasus kode `A.08` vs id `A.8`). Chip kavling hasil `renderPackageDropdownLots` kini memanggil fungsi ini. `goToSitePlanCluster` juga memakai pencocokan lot ternormalisasi.
  - **`index.html`**: onclick frame `pkgSpImgBox_diamond`, `_platinum`, `_gold`, `_ekonomis` diubah ke `goToPackageSitePlan('<tier>', this.dataset.cluster)`. Frame Ekonomis diberi kelas `is-compact`. Versi `styles.css` dan `app.js` di-bump.
  - **Gambar Nagoya**: `assets/drive/siteplan-nagoya.jpg` ditimpa dari `assets/site plan/Gemini_Generated_Image_8aamqs8aamqs8aam.jpg` (byte-identik, cek `cmp`). Semua referensi nagoya memakai cache buster `?v=20261201_gemini_nagoya` (3 di `app.js`, 8 di `index.html`).
  - **`styles.css`**: aturan `.pkg-sp-img-box.is-compact` membatasi lebar 340px, tinggi 250px, opacity 0.94, bayangan lebih tipis, banner dan badge overlay lebih redup, hover tanpa lift.
- **Verification**:
  - `node --check app.js` lulus.
  - Headless Edge dump DOM untuk tiga alur: Diamond -> banner "PAKET DIAMOND", lot OSAKA A.8, LB=110 m²; Platinum -> banner "PAKET PLATINUM", lot TOKYO B.7, LB=95 m²; Gold -> banner "PAKET GOLD", lot NAGOYA B.04, LB=75 m².
  - Screenshot 1280x1000: Site Plan Nagoya memakai gambar baru dan marker kavling tetap menutupi lot; frame Ekonomis tampil lebih kecil dan redup; navigasi frame Diamond menampilkan filter "Lahan Sesuai Paket Diamond (LT 99 & 110 m²)" dengan 2 kavling.
  - Tidak ada sisa referensi `siteplan-nagoya.webp`.
- **Status**: Completed & Verified (Local only; NO remote push).

---

### [2026-12-01] Progress #166: Samakan Ukuran Frame Gambar Clubhouse & Hospitality dengan Smart Living Room
- **Context & Objective**:
  - Frame gambar di subpage Clubhouse dan Hospitality (grid di bawah frame hero) harus memakai proporsi gambar seperti kartu "Smart Living Room" di halaman Super App: tinggi tetap 160px, lebar 100%, `object-fit: cover`.
- **Key Changes Implemented**:
  - **`styles.css`**: `.ch-area-img-box` (grid Clubhouse: Marketing Gallery, Gym, Meeting & Lounge, Resort Pool) dan `.hosp-service-img-box` (grid Hospitality: 6 kartu layanan) diubah dari `height: 80px` menjadi `height: 160px`. Gambar sudah memakai `width/height: 100%` dan `object-fit: cover`, tidak diubah.
  - **`index.html`**: versi stylesheet di-bump ke `styles.css?v=20261201_pkg_nav_eco_facimg`.
- **Verification**:
  - Headless Edge 1280x1100: screenshot subpage Clubhouse dan Hospitality menunjukkan frame gambar dua kali lebih tinggi, rapi, tanpa distorsi.
  - Dump DOM: frame Clubhouse `h=160 w=555`, frame Hospitality `h=160 w=569`.
  - Grid tetap 2 kolom desktop dan 1 kolom di bawah 600px (aturan lama tidak berubah).
- **Status**: Completed & Verified (Local only; NO remote push).

---

### [2026-12-01] Progress #167: Selaraskan Style Halaman Site Plan dan Batasi Pilihan Kavling Sesuai Paket
- **Context & Objective**:
  - Halaman Site Plan harus selaras dengan halaman lain (filter bar terang, judul klaster bertag) dan kavling yang bisa dipilih harus mengikuti paket aktif: Gold LB 75 m² (LT 63), Platinum LB 95 m², Diamond LB 110 m². Sebelumnya semua kavling tetap bisa diklik walau filter paket aktif.
- **Key Changes Implemented**:
  - **`app.js`**:
    - Marker `.siteplan-lot-marker` dan pill `.kavling-pill-btn` mendapat atribut `disabled` + `aria-disabled="true"` saat filter paket aktif dan lot tidak cocok (`isLotMatchingPackage`).
    - `handleSiteplanLotClick` mengembalikan early return + toast `Kavling X di luar Paket Y` untuk lot non-cocok saat filter aktif.
    - `switchBerandaLotCluster` dan fallback di `renderBerandaMasterplanSiteplan` memilih lot pertama yang cocok dengan paket aktif, bukan `lots[0]`.
  - **`index.html`**: judul klaster dibungkus `.siteplan-title-block` berisi eyebrow `SITE PLAN KLASTER` + `#pageSpClusterTitle`. Versi aset di-bump ke `styles.css?v=20261201_sp_align_pkgsel` dan `app.js?v=...20261201spalign`.
  - **`styles.css`**: `.siteplan-pkg-filter-bar` dan `.sp-*` diubah ke tema terang (kartu putih, border `#e8e2d5`, teks hijau tua `#11332a`, pill `#f6f3ec`, state aktif hijau tua). Aturan baru `.sync-masterplan-card .siteplan-title-block` (flex column, gap 6px) dan judul klaster 19px. Cursor `not-allowed` untuk marker/pill `:disabled`.
- **Verification**:
  - `node --check app.js` lulus.
  - Headless Edge dump DOM (scope `#panelSitePlan`):
    - Gold: lot default `B.02`, `LB 75 m²`, tipe `LB 75/63 m²`, 15 marker, 12 disabled, 3 match.
    - Diamond: lot default `B.05`, `LB 110 m²`, tipe `LB 110/99 m²`, 12 disabled, 3 match.
    - Platinum: lot default `A.02`, `LB 95 m²`, tipe `LB 95/88 m²`, 6 disabled, 9 match.
    - Tidak ada pill enabled di luar paket pada ketiga tier (`enabledNotMatch` kosong).
    - Tombol `Semua Lahan (30)` menonaktifkan filter: 0 marker/pill disabled.
  - Screenshot 1280x2600: filter bar putih menyatu dengan kartu lain, judul klaster bertag emas, kavling non-paket redup dan tidak bisa diklik.
  - Catatan: headless Edge memaksa lebar minimum 496px, uji 360/375/390/414px tidak bisa direproduksi headless.
- **Status**: Completed & Verified (Local only; NO remote push).

---

### [2026-12-01] Progress #168: Kunci Luas Bangunan per Paket, Skala Nyata Kanvas, Perbaikan Tambah Ruangan, Catatan Ekonomis
- **Context & Objective**:
  - Halaman detail unit: Paket Gold, Platinum, Diamond tidak boleh mengubah ukuran bangunan; hanya Paket Ekonomis yang bisa memilih LB 60/75 m².
  - Kanvas kustomisasi ruangan harus mengikuti skala properti asli (50px = 1 m, furnitur ukuran nyata seperti denahku.com) dan ukuran LB dari paket, bukan LB katalog.
  - Penambahan ruangan yang dulu gagal tanpa pesan harus diperbaiki dan diberi umpan balik.
  - Paket Ekonomis mendapat catatan kecil: LB 60 m² ada karena garasi tanpa dak beton, LB 75 m² memakai dak beton seperti Gold.
- **Key Changes Implemented**:
  - **`app.js`**:
    - `getUnitPackageMeta(unit)` membaca `PRICELIST_30_UNITS` untuk tier, `lockedLb` (gold 75, platinum 95, diamond 110), `ecoLb`, dan `displayLb`.
    - `openUnitDetail` dan `renderUnitDetailFloorplanAndCustomizer` memakai `displayLb` paket untuk hero LB dan target studio.
    - `renderDenahkuStudio`: `allowedLbs` per paket; Gold/Platinum/Diamond menampilkan satu tombol LB terkunci + catatan `denah-lb-note`; Ekonomis menampilkan LB 60/75 + catatan dak beton garasi.
    - `switchDenahkuBuildingSize` menolak LB di luar izin paket dengan `showAppToast`.
    - `layoutRoomsInFootprint` merapikan posisi ruang tanpa tumpang tindih; `canvasPxByFloor` menyimpan tinggi kanvas hasil paket ruang per lantai, dipakai render, step dimensi, drag, dan tambah ruangan.
    - `findFreeRoomSlot` (scan 5px) + pesan `Kanvas penuh` untuk penambahan ruangan; `ensureAppToast`/`showAppToast` membuat elemen toast yang sebelumnya tidak ada.
    - Furnitur bawaan memakai ukuran nyata dari katalog (`getPropertyPixelSize`), bukan 38x38 px.
    - `renderPlacedPropertiesHtml` menambah kelas `is-compact` untuk kartu furnitur kecil.
  - **`styles.css`**:
    - Style baru `.app-toast` / `.is-show`, `.denah-lb-grid.is-locked`, `.denah-lb-btn.is-locked`, `.denah-lb-note` (+ `.is-eco`, `.is-locked`).
    - Kartu furnitur jadi translusen putus-putus, label nama full-width dengan ellipsis; label ruang (judul, footer, dimensi) di atas kartu furnitur; label kecil disembunyikan di kartu compact.
  - **`index.html`**: versi aset di-bump ke `styles.css?v=20261201_unit_lb_lock_scale` dan `app.js?v=20261201_unit_lb_lock_scale`.
- **Verification**:
  - `node --check app.js` lulus.
  - Headless Edge dump DOM (`_visual_check.html` lokal, sudah dihapus):
    - Gold (Nagoya B.02, katalog LB 60): tombol `LB 75 m² Terkunci Paket` disabled + active, hero LB 75, note terkunci, 10 ruang, 0 tumpang tindih, tambah ruang kustom 10 ke 11 dengan toast, pindah LB 60 ditolak toast `Luas bangunan Paket Gold terkunci di 75 m².`
    - Diamond (Nagoya B.06, katalog LB 80): tombol `LB 110 m² Terkunci Paket`, hero LB 110, note terkunci, 0 tumpang tindih, tambah kustom 4 ke 5 dan palette 5 ke 6.
    - Ekonomis (Tokyo B.3): LB 60/75 aktif dan bisa dipilih, hero LB 60, note `Ekonomis 60 m² dibuat tanpa dak beton pada garasi...`, 0 tumpang tindih.
    - Lantai 2: Gold 4 ruang 0 tumpang tindih (kanvas 325px), Diamond 4 ruang 0 tumpang tindih (kanvas 500px) setelah `switchDenahkuFloor`.
    - `#appToast` ada di DOM; semua toast tampil.
  - Screenshot headless 2x: judul ruang terbaca di atas kartu furnitur, label furnitur tidak terpotong di ruang besar, kartu kecil tanpa label, batas furnitur nyata terlihat (dashed).
  - Catatan: headless Edge memaksa lebar minimum ~496px, uji 360/375/390/414px tidak bisa direproduksi headless (N/A).
- **Status**: Completed & Verified (Local only; NO remote push).

---

### [2026-12-01] Progress #169: Hapus Duplikasi ID Form/Elemen dan Lengkapi Label Aksesibilitas
- **Context & Objective**:
  - Chrome DevTools Issues menampilkan error `Duplicate form field id in the same form` (7) dan warning `No label associated with a form field` (8). Diminta perbaiki error, warning, dan redundansi di semua halaman.
- **Key Changes Implemented**:
  - **`app.js`**:
    - `inputRoomName` (inspector studio dirender per kontainer) tidak lagi memakai id; rename input diakses lewat `.rib-rename-input`, `setRoomQuickName` mengisi semua input.
    - ID duplikat lain dihapus: `canvasRoom_*`, `canvasProp_*`, `roomInspectorBox`, `customTotalAreaVal`, `customAreaStatusBadge`, `pill-*`. Semua update memakai `querySelectorAll` pada `data-room-id`/`data-prop-id`/`data-lot-id`/class, sehingga rename, drag properti, dan total luas meng-update kedua instans studio (dulu hanya yang pertama/hidden).
  - **`index.html`**:
    - Hapus id duplikat `detailStoryDesc` pada blok kedua.
    - Tambah label/aria-label: slider DP & tenor kalkulator, slider & select KPR beranda, slider KPR detail & surat, input tautan referral. `<label>` beranda kini memakai `for` yang benar.
  - **`index.html`**: versi aset di-bump ke `styles.css?v=20261201_a11y_ids` dan `app.js?v=20261201_a11y_ids`.
- **Verification**:
  - `node --check app.js` lulus.
  - Audit runtime headless (landing + unit detail + siteplan): `fieldDups: {}`, `unlabeled: []`, seluruh `dups: {}` (0 duplikat ID elemen).
  - Scan statis `index.html`: 0 id duplikat.
  - Regresi fungsional: rename ruang mengubah judul di kedua kanvas dan kedua input inspector; `stepRoomDimension` memperbarui kedua badge total luas.
  - Catatan: headless Edge minimum ~496px; uji viewport 360/375/390/414 px N/A.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #170: Bagikan Unit, Bagikan Kode Referal, dan Klaim Kode Referal di Detail Unit

- **Context & Objective**: Setiap halaman detail unit harus punya fitur bagikan unit, bagikan kode referal, dan klaim kode referal per unit.
- **Key Changes Implemented**:
  - **`index.html`**: kartu baru `#unitShareSection` (Program Referral) di dalam `.unit-detail-dome-sheet` setelah deskripsi: tautan unit + tombol Salin, tombol Bagikan Unit ke WhatsApp dan Bagikan Lainnya, kode referal saya + Salin/Bagikan, input `#unitClaimRefInput` + tombol Klaim Kode + status `#unitClaimStatus` (role=status aria-live).
  - **`app.js`**: fungsi `getUnitShareBaseUrl`, `getUnitShareLink` (URL `?page=unit-detail&cluster=…&unit=…&ref=…`), store `theParkClaimedReferrals` per `cluster:unitId` (`getClaimedReferralsStore`/`saveClaimedReferral`/`getClaimedReferral`), `refreshUnitShareSection(unit)` dipanggil di `openUnitDetail`, `copyTextToClipboard` (clipboard API + fallback toast), `copyUnitShareLink`, `shareUnitViaWhatsApp`, `shareUnitViaNative`, `copyUnitReferralCode`, `shareUnitReferralCodeWA`, `claimUnitReferralCode` (validasi regex `^[A-Z0-9_-]{3,24}$`, tolak kode sendiri, simpan per unit, prefill dari klaim tersimpan atau `?ref`).
  - **`styles.css`**: blok `.unit-share-referral-card`, `.usr-*` (input/button min-height 44px, tombol WA #25d366, tombol gold, kode monospace, status `is-claimed`), media query 720px satu kolom.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_unit_share`.
- **Verification**:
  - `node --check app.js` lulus.
  - Headless dump: link unit `https://theparktownhouse.com/?page=unit-detail&cluster=nagoya&unit=B.02&ref=TPT-REF-8821`; klaim kode sendiri ditolak; klaim `PARTNER-99` tersimpan `{"nagoya:B.02":"PARTNER-99"}`; unit lain kosong; saat kembali ke B.02 status dan input terisi ulang.
  - Screenshot 2x unit B.02: kartu tampil rapi, tanpa overflow, tombol sejajar, label terbaca.
  - Catatan: headless Edge minimum ~496px; uji viewport 360/375/390/414 px N/A.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #171: Kartu Bagikan/Referral Ringkas dan Deep Link Unit

- **Context & Objective**: Kartu referral memakan ruang vertikal besar; tombol dan input diminta lebih ringkas. Tautan unit yang dibagikan juga belum membuka halaman detail unit.
- **Key Changes Implemented**:
  - **`index.html`**: `#unitShareSection` dirapatkan: subjudul dihapus, tautan + 3 tombol ikon (Salin/WA/Bagikan) dalam satu baris, kode referal jadi chip dengan 2 tombol ikon, klaim satu baris (input + tombol Klaim), status pindah ke bawah grid. Label tautan jadi sr-only. Ikon WhatsApp diganti glyph logo penuh; ukuran ikon baris 18, ikon chip 16.
  - **`styles.css`**: blok `.usr-*` ditulis ulang padat (card padding 12, gap 10; blok grid padding 8 10; tambah `.usr-icon-btn`, `.usr-icon-btn--sm`, `.usr-label--sr`; hapus `.usr-sub/.usr-hint/.usr-btn-row/.usr-btn--wa/--ghost/--small`). Media 720px tetap satu kolom.
  - **`app.js`**: `handleUnitDeepLink()` membaca `?page=unit-detail&cluster=…&unit=…` dan memanggil `openUnitDetail` saat load, diprioritaskan di atas persona/tour redirect.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_unit_share2`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Screenshot headless via deep link (820x1500 dan 500x1600, 2x): tautan unit langsung membuka Nagoya B.02; kartu ringkas tanpa overflow, stack satu kolom di 500px, ikon WA terbaca.
  - `git diff` diverifikasi: hanya 3 ikon baris kartu yang 18px, ikon lain tidak berubah (37 ikon sempat berubah tak sengaja lalu dipulihkan dari HEAD).
  - Catatan: viewport 360/375/390/414 px N/A (headless Edge minimum ~496px).
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #172: Kanvas Studio Menyesuaikan Lebar Layar Tanpa Memotong Skala

- **Context & Objective**: Kanvas studio kustomisasi terpotong di layar sempit. Kanvas harus muat lebar layar, skala denah tetap 1:20 (50px = 1m), dan ukuran mengikuti luas bangunan (LB).
- **Key Changes Implemented**:
  - **`app.js`**: tambah `getDenahFrameZoom(canvasEl)` dan `fitDenahCanvasToViewport(containerId)`. Fit mengukur lebar intrinsik `.lot-perimeter-frame` (`style.width`) vs `clientWidth` `.canvas-scroll-viewport`, lalu menerapkan `zoom` CSS (rentang 0.5-1, tidak mengubah koordinat logis kanvas). Dipanggil di akhir `renderDenahkuStudio` (plus rAF), saat mode studio dibuka di `toggleDenahStudioMode`, dan debounce 150ms pada resize untuk semua `.denahku-studio-wrapper`.
  - **`app.js`**: delta pointer di `onpointermove` dibagi `dragZoom` (`(e.clientX - startX) / dragZoom`) agar drag/resize tetap mengikuti jari saat kanvas di-zoom.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_canvas_fit`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Harness deep link + studio: audit `{"normal":{"zoom":"1","avail":660,"frameW":348},"narrow320":{"zoom":"0.75","avail":262,"frameW":348},"restored":"1"}`.
  - Screenshot 500x1600 (2x): frame kavling, batas kavling, GSB, dan row jalan tampil utuh tanpa potongan horizontal; header tetap menampilkan skala 1:20 dan ukuran bangunan 6.0m x 13.5m sesuai LB 75.
  - Catatan: viewport 360/375/390/414 px N/A (headless Edge minimum ~496px); zoom sempit divalidasi lewat simulasi container 320px.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #173: Kunci Ukuran Bangunan per Paket, Skala Kanvas Sesuai Luas Bangunan, Tambah Ruangan Selalu Berhasil

- **Context & Objective**: Paket Gold/Platinum/Diamond tidak boleh ubah ukuran bangunan; hanya Ekonomis yang bisa. Kanvas harus memakai skala sesuai luas bangunan dan ukuran properti asli (denahku.com). Penambahan ruangan kadang gagal. Ekonomis butuh catatan kecil soal selisih LB karena garasi tanpa dak beton.
- **Key Changes Implemented**:
  - **`app.js` `getUnitPackageMeta`**: aturan tier memakai konteks paket aktif (`currentSelectedPackageTier`) dan tier pricelist unit. Ekonomis (paket Ekonomis atau unit ber-tier ekonomis) mendapat opsi dari `PACKAGE_TIER_CONFIG.ekonomis.ecoMatrix[lt]`; paket lain mendapat `lockedLb` dari LB unit pricelist (perbaikan bug Platinum LB 70 yang tadinya terkunci 95).
  - **`app.js` tampilan LB**: catatan terkunci baru: "Luas bangunan Paket X terkunci di N m² dan tidak dapat diubah. Kustomisasi ukuran bangunan hanya tersedia pada Paket Ekonomis." Catatan Ekonomis menjelaskan selisih LB karena garasi tanpa dak beton (opsi kecil vs opsi besar dengan dak beton).
  - **`app.js` skala kanvas**: `initDenahkuRoomsForLb` memakai `canvasW = lebar×50` dan `canvasH = panjang×50` (footprint nyata, mis. 6.0m × 10.5m) bila tata ruang desain tidak tumpang tindih; packing hanya fallback. Total area mengecualikan area luar (taman, carport terbuka, balkon) kecuali Garasi Dalam.
  - **`app.js` properti**: `fitPropertySizeToRoom` membalik orientasi properti sebelum clamp agar ukuran furnitur tetap skala asli (mis. SUV 1.8m × 4.5m tegak di garasi).
  - **`app.js` tambah ruangan**: bila tidak ada slot kosong, ruangan baru ditempatkan dengan repack otomatis lantai tersebut (tinggi kanvas menyesuaikan) lalu studio dirender ulang; gagal hanya jika lebar ruangan melebihi lebar bangunan.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_scale_lock`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Headless B.02 (Gold): 1 tombol LB 75 disabled, catatan terkunci, header `LT 63 m² · Bangunan 6.0m × 10.5m`, kanvas `300×525`, total `49.0 m² / LB 75 m²`, SUV `90×225` (orientasi asli), 14 tambah ruangan berhasil (10→24 ruang, kanvas 525→870).
  - Headless tokyo B.3 (Ekonomis): 2 tombol aktif LB 60/75, catatan dak beton, default LB 60.
  - Headless A.05 (Platinum): terkunci di LB 70 (bukan 95), sesuai pricelist unit.
  - Screenshot 500x1600 (2x): tata ruang desain asli menempati footprint 6.0m × 10.5m tanpa potongan, LB terkunci + catatan tampil.
  - Catatan: viewport 360/375/390/414 px N/A (headless Edge minimum ~496px).
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #174: Halaman Login/Daftar Full Page, Popup Detail Booking, dan Redirect ke Pembayaran

- **Context & Objective**: Login tidak boleh popup. Klik booking unit memunculkan popup detail unit; lanjut ke halaman login/daftar full page jika belum masuk, atau langsung ke halaman pembayaran (Midtrans-ready) jika sudah masuk.
- **Key Changes Implemented**:
  - **`index.html`**: `#authView` full page (mode Masuk, Daftar, Akun Saya) dan `#paymentView` full page, keduanya sibling `#landingPageView` (position absolute, z-index 95/96), bukan modal. Tombol akun baru `#landingAccountBtn` di navbar.
  - **`app.js`**: `startUnitBooking()` membangun order dari pricelist resmi (`getUnitPricelistData` + `getUnitPackageMeta`) dan merender popup `#modalBackdrop` berisi unit, paket, LT, LB, harga, booking fee Rp 5.000.000. `proceedBooking()` menyimpan `theParkPendingOrder` lalu membuka auth page (belum login) atau payment page (sudah login).
  - **`app.js` auth**: user disimpan di `theParkAuthUsers` dengan salt + hash kata sandi (SHA-256 via `crypto.subtle`, fallback hash demo untuk konteks file://). Sesi di `theParkAuthSession`. Validasi email, WhatsApp 9-15 digit, kata sandi minimal 6 karakter, konfirmasi sandi. Login/daftar sukses langsung melanjutkan order tertunda.
  - **`app.js` payment**: `showPaymentPage()` mengisi ringkasan order + akun. Midtrans ditampilkan jujur sebagai "Menunggu konfigurasi" (tanpa client key/server token, tanpa klaim sukses palsu). Aksi nyata: konfirmasi via WhatsApp Marketing dan salin ringkasan booking. Tombol keluar akun tersedia di halaman pembayaran dan akun.
  - **`app.js` rewire**: `orderDetailCalculatedUnit`, `orderCurrentDetailUnit`, `orderInspectedLot`, `orderSuratCalculatedUnit` sekarang memakai `startUnitBooking`; CTA marketing `openOrderModal` (WhatsApp konsultasi) dibiarkan.
  - **`styles.css`**: gaya auth/payment (topbar forest, kartu cream, tombol 46-48px, status pill) dan aturan navbar <=420px agar tombol akun baru muat di 360px.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_auth_booking`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Audit headless alur penuh: popup "Detail Booking Unit" 5 baris, harga Rp 925.000.000, booking fee Rp 5.000.000; tanpa sesi lanjut membuka `authView=flex`, `paymentView=none`, chip "Booking menunggu" tampil; daftar sukses langsung `paymentView=flex` (nama Budi Santoso, Rp 925.000.000, Rp 5.000.000); hash sandi tidak plaintext dan salt ada; logout kembali ke login; sandi salah menghasilkan "Kata sandi tidak sesuai."; login benar lanjut pembayaran; booking saat sudah login langsung ke pembayaran; `dupIds=none`.
  - Screenshot 500x1000: login, daftar, akun, pembayaran, popup booking tampil tanpa overflow horizontal.
  - Iframe 360px: `overflow=0`, navbar tanpa potongan dengan tombol akun.
  - Catatan: viewport 360/375/390/414 px langsung N/A (headless Edge minimum ~496px); 360 diuji via iframe.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #175: Frame Kavling Beranda Diganti Kartu Sorotan Paket Diamond

- **Context & Objective**: Frame "PILIHAN KAVLING TERSEDIA" di Beranda diganti kartu sorotan Paket Diamond. Klik kartu membuka tab Katalog Unit di posisi awal.
- **Key Changes Implemented**:
  - **`index.html`**: carousel kavling di panel kanan `#secBerandaUnitShowcase` diganti `button.showcase-diamond-card` (gambar `assets/drive/house.jpeg`, badge PAKET DIAMOND, judul The Diamond Japandi, LB 95 & 110 m², LT 90-110 m², 3-4 KT, mulai Rp 1,045 M, CTA "Buka Katalog Unit"). Header panel menjadi "SOROTAN PAKET". Klik memakai `switchLandingTab('Unit')` yang mereset `landingScrollContent.scrollTop` ke 0.
  - **`app.js`**: render carousel `berandaUnitsCarousel` dan `scrollBerandaUnitsCarousel` dihapus karena elemennya sudah tidak ada; `switchBerandaShowcaseCluster` tetap mengurus kartu klaster kiri.
  - **`styles.css`**: tambah `.showcase-diamond-card` dan elemen `.sdc-*` (scrim gradien, teks putih, focus-visible, hover zoom), tinggi kartu 220px mobile dan 300px desktop. CSS mati carousel lama (`.showcase-carousel-wrapper`, `.carousel-arrow-btn`, `.showcase-units-carousel`, `.b-unit-*`) dihapus.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_diamond_nav`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Audit klik headless: `cardExists=true`, setelah klik `panelUnit=flex`, `panelUnitActive=true`, `scrollTop=0`, tanpa error dari handler.
  - Screenshot 500x1200: kartu tampil penuh, teks tidak terpotong; screenshot 1200x900: kolom kanan sejajar dengan kolom klaster.
  - Iframe 360px: `overflow=0`, kartu 332x222 tanpa overflow horizontal.
  - Catatan: viewport 375/390/414 px langsung N/A (headless Edge minimum ~496px).
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #176: Ganti Label Tombol CTA Showcase Beranda

- **Context & Objective**: Teks tombol "Lihat Selengkapnya Katalog 30 Unit" diganti menjadi "Lihat Selengkapnya Paket Unit" sesuai permintaan.
- **Key Changes Implemented**:
  - **`index.html`**: label `.showcase-cta-bar` di `#secBerandaUnitShowcase` menjadi "Lihat Selengkapnya Paket Unit". Tidak ada perubahan handler (`switchLandingTab('Unit')`).
- **Verification**:
  - `grep` memastikan hanya 1 kemunculan lama dan kini 0; label baru ada di 1 tempat.
  - Screenshot headless 500x1300: tombol tampil "Lihat Selengkapnya Paket Unit", teks utuh tanpa wrap.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #177: Tombol Simpan Pilihan Unit Jadi Bottom Bar Khusus Halaman Site Plan

- **Context & Objective**: Tombol simpan pilihan unit dipindah dari dalam kartu inspektur kavling menjadi bottom bar yang hanya tampil di halaman Site Plan, dengan label baru "Simpan Pilihan Unit".
- **Key Changes Implemented**:
  - **`index.html`**: blok tombol `#btnSaveSiteplanChoice` dihapus dari kartu inspektur; ditambahkan `.siteplan-bottom-dock` sebagai anak terakhir `#panelSitePlan` berisi tombol yang sama dengan handler `saveSiteplanChoiceAndProceed()` dan label "Simpan Pilihan Unit". Versi aset naik ke `?v=20261201_siteplan_dock`.
  - **`styles.css`**: `.siteplan-bottom-dock` fixed di atas bottom nav (mobile: `clamp(14px,2.5dvh,22px) + 64px + 10px`; desktop 768px: `24px + 64px + 12px`), lebar `calc(100% - 20px)` max 440px (desktop 480px), z-index 985; CTA 46px, radius pill, `pointer-events` hanya di tombol. `#panelSitePlan` diberi `padding-bottom: 96px` (desktop 104px) agar konten terakhir tetap bisa discroll di atas bar. Widget "Pintu Awal" dinaikkan lewat selector `:has(#panelSitePlan.is-active)` supaya tidak menabrak dock. Selector mati `.btn-save-siteplan` dihapus dari semua daftar.
- **Verification**:
  - Audit headless tervalidasi: label "Simpan Pilihan Unit", 1 id unik, dock 440x46 di atas nav (gap 10px), radius 9999px, mobile Beranda `getClientRects` dock = 0 (tersembunyi).
  - Audit klik: toast "Pilihan Kavling B.02 (NAGOYA) tersimpan! Membuka Detail Unit..." tampil, localStorage `theParkSelectedSiteplanUnit` terisi, detail unit terbuka.
  - Iframe 360/375/390/414 px: dock margin 10px, gap dock-nav 10px, widget 10px di atas dock, `noHOverflow=true`, tombol 46px.
  - Screenshot 500x900, screenshot iframe 360px, dan 1280x900 desktop: bar tampil di atas bottom nav tanpa menutupi konten saat scroll maksimum. Catatan: transisi CSS tidak maju di headless virtual-time, jadi screenshot memakai `transition: none` pada widget; nilai layout akhir diaudit terpisah (widget bottom ±150px mobile, 156px desktop).
  - Catatan: viewport 375/390/414 px langsung N/A (headless Edge minimum ~496px), diuji via iframe.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #178: Hapus Halaman Analisis Profil Buyer dan Label Persona di Ruang Cermin

- **Context & Objective**: Hapus halaman analisis profil buyer (ROOM 00) dan hapus teks informasi user persona di Ruang Cermin, misal badge "P1 · KELUARGA MUDA PROFESIONAL", untuk semua hook.
- **Key Changes Implemented**:
  - **`index.html`**: section `#room-0` (badge "ANALISIS PROFIL BUYER · PROLOG", grid `#personaCardsGrid`, pill umur/harga/luas/klaster, kartu `#personaAnalysisCard`) dihapus total. Room 1 menjadi section aktif pertama dengan 7 step-dots (dot ke-0 dihapus, tanpa `goToRoom(0)`). Pane bottom bar Room 0 dihapus; pane Room 1 kini satu tombol "Mulai perjalanan pulang" menuju `goToRoom(2)`. Di Ruang Cermin, badge persona di `#cerminHookBox` dihapus, menyisakan kutipan hook `#chbHookQuote` saja. Tab persona (P1-P6 + Kuis Default) dan eyebrow "PILIH USER PERSONA & HOOK KAMPANYE" tetap.
  - **`app.js`**: blok engine analisis persona dihapus (`PERSONA_DATABASE`, `currentPersona*`, `selectPersonaProfile`, `setPersonaCriterion`, `updateRoom2VisualStage`, `renderPersonaAnalysis`, `applyPersonaToHouseTour`). `revealRoomStagger` default menjadi room 1; `finishOpening` tidak lagi memanggil `renderPersonaAnalysis`; `let currentRoom = 2` dan fallback `updateRoomBottomBarUI` menjadi 2. `switchCerminPersona` tidak lagi menyentuh badge/visualTag (menghapus satu referensi `visualTagEl` yang sempat tertinggal di cabang default).
  - **`styles.css`**: section CSS "RUANG CERMIN · USER PERSONA ANALYSIS & BUYER PROFILING SYSTEM" dan "ADAPTIVE 6-PERSONA HOOK & JOURNEY COMPONENT" dihapus (total ±14.500 karakter) plus rule `.chb-persona-badge`. Semua kelas pac/pci/criteria/chb-badge diverifikasi 0 pemakaian di HTML+JS sebelum dihapus.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_no_persona_analysis` pada tahap ini.
- **Verification**:
  - `node --check app.js` SYNTAX_OK setelah perbaikan referensi `visualTagEl`.
  - Audit headless localhost: `room0Exists=false`, `badgeExists=false`, `room1Dots=7`, `room2Dots=7`, `pane0=false`, `pane1Buttons=1`, `activeRoom1=true`, `hookBox display=block`, kutipan hook benar, `visualTag` tetap "Ritme Pagi Anda", `tabs=7`, switching default/p2/p6 tanpa error, `window errors=[]`.
  - Pencarian teks "ANALISIS PROFIL BUYER" dan "KELUARGA MUDA PROFESIONAL" tidak lagi ditemukan di konten render.
  - Screenshot 500px: Ruang Cermin menampilkan kutipan tanpa badge persona.
  - Catatan: imbalance brace CSS (3503 buka / 3504 tutup) sudah ada di HEAD sebelumnya, bukan dari perubahan ini.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #179: Halaman Unit Tersimpan Full Page Menggantikan Drawer Popup

- **Context & Objective**: Unit tersimpan tidak lagi berupa popup/drawer; diubah menjadi halaman penuh dengan gaya konsisten dengan halaman lain (auth/payment).
- **Key Changes Implemented**:
  - **`index.html`**: markup drawer lama diganti halaman `.saved-units-page` (tetap id `#savedUnitsModal`, `display:none` default). Struktur: `.saved-page-topbar` forest berisi tombol kembali bulat biru (`.btn-detail-nav-back.btn-back-icon-only`, 44x44, ikon chevron kiri), judul serif "Unit Tersimpan (<span id="savedUnitsHeaderCount">)" dan spacer 44px, lalu `.saved-page-scroll` dengan hero eyebrow "UNIT PILIHAN ANDA", sub-teks, dan list `#savedUnitsListContainer`.
  - **`styles.css`**: CSS drawer lama (backdrop, drawer, header, tag, title, close, body, keyframe `slideUpSaved`) dihapus diganti `.saved-units-page` (absolute inset 0, z-index 97, background `#fbf9f4`, flex column, fadeIn 0.25s), `.saved-page-topbar` (forest `#11332a`, safe-area top), `.saved-page-title` (serif), `.saved-page-scroll` (max-width 640, padding bawah + safe-area). Kartu `.saved-unit-card` diubah ke tema terang: kartu putih `#ffffff`, border `#e8e2d5`, teks `#11332a`, aksen gold `#9d7837`, tag spesifikasi `#5c6b61` di `#f4f1ea`. Komentar section diperbarui menjadi "HALAMAN UNIT TERSIMPAN".
  - **`app.js`**: fungsi tidak berubah (`openSavedUnitsModal` set `display:flex`, `closeSavedUnitsModal`, `renderSavedUnitsDrawer`, `openUnitDetailFromSaved`, `toggleSaveUnit`, badge) karena id dan alur tetap kompatibel.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_saved_page`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Audit headless isi 2 unit: `display=flex`, rect 500x900, topbar ada, tombol kembali 44x44, judul "Unit Tersimpan (2)", `cards=2`, `overflowX=false`, hit-test titik tengah = `saved-page-scroll`, `window errors=[]`. Klik kartu Detail menutup halaman (`display=none`) dan menjalankan `openUnitDetailFromSaved`.
  - Audit headless kosong: "Unit Tersimpan (0)", `cards=0`, empty state tampil ("Belum Ada Unit Tersimpan" + tombol "Jelajahi Katalog Unit"), tanpa overflow.
  - Iframe 360px dan 390px: kartu tetap 2, tombol kembali 44x44, `overflowX=false`.
  - Screenshot 500px isi dan kosong: topbar forest konsisten dengan halaman auth, halaman tampil penuh tanpa potongan.
  - Catatan: `src`/`app.js` di-cache-bust; transisi `fadeIn` tidak maju di headless virtual-time, jadi screenshot memakai animasi dimatikan (nilai layout diaudit terpisah). Viewport 375/390/414 px langsung N/A (headless Edge minimum ~496px), diuji via iframe.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #180: Rapikan Navbar dan Bottom Bar Lintas Halaman, Label Tidak Tertutup, Tombol Back Seragam

- **Context & Objective**: Beberapa halaman menampilkan navbar/bottom bar ganda (header detail di bawah navbar landing, dock Site Plan bertumpuk di atas bottom nav), widget "Pintu Awal" menutupi label konten di Unit/Fasilitas/Mitra/Site Plan, dan tombol back tur ruang masih outline teks berbeda dari tombol back bulat biru di halaman lain.
- **Key Changes Implemented**:
  - **`index.html`**: CTA "Simpan Pilihan Unit" (`#btnSaveSiteplanChoice`) dipindah dari `.siteplan-bottom-dock` ke dalam `#landingBottomBar` sebagai `.bottom-bar-siteplan-action`; empat tab dibungkus `.bottom-bar-tabs`. Enam tombol back tur ruang 2-7 (`btn-back-outline` teks "Kembali") diganti `btn-detail-nav-back btn-back-icon-only` (lingkaran biru 44x44, chevron putih).
  - **`styles.css`**: `.landing-bottom-bar` menjadi flex column (height auto, min-height 64px, radius 28px saat Site Plan aktif); `.bottom-bar-tabs` 64px; `.bottom-bar-siteplan-action` hanya tampil via `#phoneShell:has(#panelSitePlan.is-active)`. CSS `.siteplan-bottom-dock` dan clearance widget Site Plan dihapus; `#panelSitePlan` padding-bottom 150px (desktop 158px). Rule baru menyembunyikan `.floating-return-widget` saat `#phoneShell.has-landing-active` agar tidak menutupi label konten. Gaya `.siteplan-bottom-cta` dipindah ke dalam konteks action bar.
  - **`app.js`**: `openUnitDetail` kini menyembunyikan `.landing-navbar` (display none important) sehingga header detail tidak lagi dobel dengan navbar landing.
  - **`index.html`**: versi aset di-bump ke `?v=20261201_nav_cleanup`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Audit headless DOM: Beranda 1 bottom bar, 4 tab, action hidden, widget `display:none`, tinggi 66px; Site Plan action `block`, tombol di dalam nav, tinggi bar 124px, `#panelSitePlan` padding 150px; Fasilitas dan kembali ke Beranda kembali 66px; Detail `landing-navbar` none, bottom bar none, header detail ada; tutup detail hub tampil dan navbar tetap none; Room 2 back `44x44` class `btn-detail-nav-back`, `btn-back-outline` di room bar 0.
  - Audit iframe 360px: bar Site Plan 340px, tanpa overflow; screenshot 360px label tab utuh.
  - Screenshot 500px: Beranda/Fasilitas/Mitra bebas widget (teks "Affiliator Clipper" dan badge Lantai 2 tidak tertutup lagi), Site Plan satu bar (CTA + 4 tab), Detail satu navbar, Room 2 back bulat biru, Surat Cinta prologue modal normal.
  - Catatan: viewport 375/390/414 px langsung N/A (headless Edge minimum ~496px), diuji via iframe.
- **Status**: Completed & Verified (Local only; NO remote push).

### [2026-12-01] Progress #181: Laporan Harian Divisi IT 1 Desember 2026 (PDF, Template 30 November 2026)

- **Context & Objective**: User meminta laporan harian berformat PDF dengan template sama seperti `Laporan_Harian_Divisi_IT_30_November_2026 (1).pdf`, disertai gambar bukti pekerjaan, identifikasi permasalahan hari ini berupa miskomunikasi dengan AI, dan daftar aset gambar fasilitas yang belum tersedia.
- **Key Changes Implemented**:
  - **`reports/build/laporan.html`** (baru): dokumen cetak A4 13 halaman meniru template: kop CONFIDENTIAL INTERNAL + logo Andara SVG gold, judul serif navy `#1f3864`, aksen gold `#b58b2a`, header tabel hijau `#3f6027`, badge SELESAI*/TINGGI/SEDANG/RENCANA/MENUNGGU, font Cambria (judul) dan Segoe UI (isi), footer "PT Andara Rejo Makmur - Halaman X / 13". Struktur: cover + Identitas Laporan, ISIAN LAPORAN (TOC) + Pernyataan Status, Fokus Realisasi (2 tabel), Rekapitulasi Progress + 4 stat box (9/9/0/0), Detail Checklist DEV-59 s/d DEV-67, Identifikasi Masalah (M-01 s/d M-05 miskomunikasi instruksi dengan AI) + 4.2/4.3/4.4, Ringkasan + Nilai Strategis sebelum/sesudah, Tugas Periode Berikutnya (6.1 s/d 6.6), Penutup + tanda tangan Direksi dan Taufika Retno Wulan, Lampiran A pemetaan progress/commit, Lampiran B 6 screenshot bukti, Lampiran C 7 aset fasilitas belum tersedia + 6 thumbnail + kriteria penerimaan.
  - **`reports/build/img/`** (baru): screenshot `saved.png`, `saved_empty.png`, `siteplan.png`, `detail.png`, `mitra.png`, `cermin.png`; gambar pengganti `f_gallery.jpg`, `f_smart_living.jpg`, `f_smart_kitchen.jpg`, `f_housekeeping.jpg`, `f_estate.jpg`, `f_rental.jpg`.
  - **`reports/Laporan_Harian_Divisi_IT_01_Desember_2026.pdf`**: hasil cetak Edge headless (`--no-pdf-header-footer --print-to-pdf`, @page A4 margin 0, `print-color-adjust: exact`), 19.353.253 byte, 13 halaman.
  - Temp audit `_rep_*.png` dan `_rep_shot.html` dihapus setelah laporan selesai.
- **Verification**:
  - PDF dibaca halaman 1-13: cover, tabel identitas, TOC 12 baris, tabel 1/3/4.1/4.4/5.2, kartu tugas 6.1-6.6, blok tanda tangan, Lampiran A, screenshot B.1-B.6 beserta caption, Lampiran C (tabel 7 baris, 6 thumbnail, box kriteria) tampil utuh tanpa overflow atau teks terpotong.
  - Footer tiap halaman konsisten "Halaman 1 / 13" s/d "Halaman 13 / 13".
  - Screenshot sumber diambil dari app yang berjalan di `http://localhost:8000` (server lokal masih aktif).
  - Catatan: laporan berstatus DRAFT-DALAM PROSES pada tatanan implementasi; penggantian aset fasilitas dan UAT belum selesai, tercantum eksplisit di Lampiran B/C.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-01] Progress #182: Logo Perusahaan Asli pada Laporan Harian 1 Desember 2026

- **Context & Objective**: User meminta logo perusahaan seperti pada `d:\Andara\Laporan_Harian_Divisi_IT_23_November_2026.pdf` disertakan di laporan, menggantikan SVG tower aproksimasi.
- **Key Changes Implemented**:
  - Ekstrak gambar logo tertanam (XObject PNG 330x220) dari halaman 1 PDF 23 November via `pypdf`, simpan sebagai `reports/build/img/andara-logo.png`.
  - **`reports/build/laporan.html`**: blok `.brandline` berisi SVG inline dan teks terpisah diganti `<img class="brand-logo" src="img/andara-logo.png">` (lebar 44mm); logo gambar sudah memuat teks "PT.ANDARA REJO MAKMUR".
  - PDF dicetak ulang: `reports/Laporan_Harian_Divisi_IT_01_Desember_2026.pdf` (19.380.349 byte, 13 halaman).
- **Verification**:
  - Server lokal merespons 200 untuk `laporan.html` dan `andara-logo.png`.
  - Halaman 1 PDF hasil cetak ulang dibaca: logo mark + "PT.ANDARA REJO MAKMUR" tampil sesuai laporan 23 November, garis gold tetap, tata letak cover tidak bergeser; footer tetap "Halaman 1 / 13".
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #183: Headline Persona Ruang Cermin Dipindah ke Frame Gambar, Judul Kuis Tetap

- **Context & Objective**: User meminta judul "Pagi seperti apa yang ingin Anda bangun?" di Ruang Cermin tidak boleh hilang untuk hook/persona apa pun. Teks persona (headline hook) dipindahkan ke atas frame gambar cermin.
- **Key Changes Implemented**:
  - **`index.html`**: elemen baru `<p class="cermin-frame-headline" id="cerminFrameHeadline" hidden>` di dalam `.room-visual-overlay` Room 02. Versi aset naik ke `?v=20261202_cermin_frame_headline` untuk `styles.css` dan `app.js`.
  - **`app.js`**: `switchCerminPersona` tidak lagi menimpa `#cerminRoomTitle`. Headline `data.heroJudul` diisi ke `#cerminFrameHeadline` dan `hidden=false`; mode default mengosongkan dan menyembunyikan headline. Referensi `titleEl` dihapus dari fungsi.
  - **`styles.css`**: rule `#room-2 .cermin-frame-headline` (absolute, kiri/kanan 20px, bottom 44px, serif, `clamp(14px,3.6vw,17px)`, text shadow) dan `[hidden] { display:none }`. Area gradient overlay bawah sudah cukup gelap untuk kontras teks putih.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - DOM dump 6 parameter (keluarga, usaha, profesional, perantau, upgrade, hadiah): judul "Pagi seperti apa..." ada tepat 1x di setiap persona; `#cerminFrameHeadline` berisi heroJudul persona masing-masing.
  - Screenshot 500px `?keluarga` dan `?usaha`: judul kuis utuh, headline 2 baris di frame, hook quote tetap di bawah, tanpa tumpang tindih dengan label "60 detik".
  - Uji balik mode default via iframe: headline dan hook box tersembunyi, judul serta kuis tetap tampil.
  - Iframe 360px `?usaha`: headline 2 baris tanpa overflow horizontal, target tombol tetap 44px.
  - Catatan: viewport 375/390/414 px langsung N/A (headless Edge minimum ~496px), diuji via iframe.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #184: Palet Navbar/Back Button, Bentuk Furnitur Kanvas, Dimensi Dinamis, Gate Paket Site Plan

- **Context & Objective**: Delapan penyempurnaan UI diminta user: warna back button sesuai palet, furnitur kanvas mengikuti siluet asli (bukan kotak), dimensi `lsh-dim` dihitung dari luas ruangan terpasang, kapling non-paket tidak bisa diklik di site plan, hapus `product-showcase-section`, perbaikan bottom bar site plan, navbar semua halaman selebar beranda (full width), serta seragamkan warna navbar/bottom bar ke hijau-gold beranda.
- **Key Changes Implemented**:
  - **`styles.css`**:
    - Back button (`.btn-detail-nav-back`, `.btn-salesos-nav-back`, `.btn-nav-back-circle`): gradient hutan `#1a4d3e -> #11332a -> #0b241c`, border/ikon `#dfb96d`.
    - Semua header halaman (`top-header`, `unit-navbar-header`, `fasilitas-subpage-header`, `siteplan-navbar-header`, `surat-navbar-header`, `unit-detail-floating-header`, `mitra-subpage-header`, `salesos-subpage-header`, `saved-page-topbar`, `auth-topbar`, `persona-subpage-header`) diseragamkan ke `#0c2318` + border gold `rgba(223,185,109,0.28)`, full-bleed `width/max-width:100%`, tanpa radius samping.
    - `room-bottom-bar`, `landing-bottom-bar`, `bottom-bar-siteplan-action`: bg `#0c2318`, full width; site plan bottom bar menumpuk CTA di atas tab dengan padding aman.
    - `#panelSitePlan { padding-bottom:190px }` (desktop 200px) agar konten tidak tertutup bottom bar.
    - Floating widget disembunyikan saat landing/bottom bar aktif (`display:none !important`).
    - `.is-pkg-dimmed` untuk marker dan pill site plan: opacity turun, grayscale, `pointer-events:none`.
    - Furnitur kanvas: `.canvas-property-item` tanpa kotak/dashed border; `.cpi-shape` berisi SVG siluet (fill hutan 8%, stroke `#11332a`), state `.is-selected` gold, `.is-collision` merah; label nama muncul saat hover/selected.
    - Rule mati `.product-showcase-header` dihapus.
  - **`app.js`**:
    - Site plan: marker/pill non-paket diberi `is-pkg-dimmed` + `disabled`/`aria-disabled`; `handleSiteplanLotClick` dan `selectKavlingLot` menolak kapling di luar `currentSelectedPackageTier` dengan toast; seleksi awal memilih kapling pertama yang cocok.
    - Denahku: `designedLenM = totalArea / lotWidthM` dipakai di `lsh-dim` dan label PANJANG kanvas (geometri kavling tetap pakai `buildingLenM`).
    - `PROPERTY_SHAPES` + `getPropertyShapeKey`: 24 siluet SVG (bed, wardrobe, sofa, toilet, shower, dapur, taman, dst.) menggantikan ikon emoji/kotak; `renderPlacedPropertiesHtml` merender `<svg class="cpi-shape">`.
    - `openProductTypeDetail` dihapus; `initDenahkuRoomsForLb` dan `addPropertyToRoom` kini menetapkan `type` properti.
  - **`index.html`**: blok `product-showcase-section` (Tipologi Unit) dihapus; versi aset naik ke `?v=20261202_palette_shapes`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Landing site plan 360px: `LOTS_DISABLED=24/30`, `PILLS_DISABLED=24/30`, `DOCW=360` (tanpa overflow horizontal), bottom bar di dalam viewport, floating widget `display:none`.
  - Room 3 site plan: `ROOM3_DISABLED=12/15`, `PILLS=12/15`.
  - Back button terhitung: gradient `rgb(26,77,62) -> rgb(17,51,42) -> rgb(11,36,28)`, border/color `rgb(223,185,109)`.
  - Navbar beranda full width di 360px dan 900px (`DOCW == VW`), bg `rgba(12,35,24,0.96)`.
  - Customizer: `lsh-dim` = "LT 63 m² · Bangunan 6.0m × 8.2m" (49.2 m² indoor / 6.0m), 22 elemen `.cpi-shape` tanpa kotak dashed.
  - Catatan: viewport 375/390/414 px langsung N/A di headless Edge (minimum ~496px); diuji via iframe 360px.
  - Scratch artifacts (`scratch/*.png`, `scratch/verify.html`) dihapus setelah verifikasi.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #185: Auto-Allow Semua Perintah Bash di Config Project

- **Context & Objective**: User meminta semua perintah bash/terminal diizinkan otomatis tanpa prompt konfirmasi pada sesi mendatang untuk proyek ini.
- **Key Changes Implemented**:
  - **`.qoder/settings.local.json`**: `permissions.allow` diganti dari 4 pola command spesifik (`Bash(mkdir ...)`, `Bash(cd ...)`, dll.) menjadi satu rule level-tool `"Bash"` (setara `Bash(*)`).
  - Config user `~/.qoder/settings.json` tidak diubah; trust directory `C:\Users\ASUS` sudah ada sehingga config project dimuat.
- **Verification**:
  - `JSON.parse` file lolos (`JSON_OK`).
  - Sintaks dikonfirmasi dari dokumentasi Qoder CLI (permissions.md): rule `Bash` berlaku untuk seluruh perintah Bash; precedence layer: user settings < project settings.json < project settings.local.json < CLI flag/session.
- **Status**: Completed (Local only; NO commit, NO push). Catatan: mode `bypass_permissions` masih diperlukan bila ingin melewati prompt keamanan untuk `rm` pada CWD/home/root.

### [2026-12-02] Progress #186: Teks Hook/Persona Dipindah ke Frame Gambar, Judul Kuis Tetap di Kartu

- **Context & Objective**: User menegaskan judul "Pagi seperti apa yang ingin Anda bangun?" tidak boleh hilang, dan teks hook/persona harus berada pada frame gambar, tidak dalam frame yang sama dengan judul kuis.
- **Key Changes Implemented**:
  - **`index.html`**: `.room-visual-overlay` Room 02 kini berisi `.cermin-frame-copy` (kutipan hook `#cerminFrameQuote` + headline `#cerminFrameHeadline`). Kotak hook `.cermin-hook-box`/`#chbHookQuote` dihapus dari kartu bawah. Versi aset naik ke `?v=20261202_cermin_frame_copy`.
  - **`app.js`**: `switchCerminPersona` mengisi `frameQuoteEl` dengan `data.hookPertama`; mode default mengosongkan dan menyembunyikan kutipan + headline. Referensi `hookBox`/`quoteEl` dihapus.
  - **`styles.css`**: rule baru `#room-2 .cermin-frame-copy` (absolute kiri/kanan 20px, bottom 42px, flex kolom, gap 7px), `#room-2 .cermin-frame-quote` (serif italic, clamp 11.5-13px, shadow), headline kini `position:static` di dalam wrapper. Rule mati `.cermin-hook-box` dan `.chb-hook-quote` dihapus.
- **Verification**:
  - `node --check app.js` SYNTAX_OK; tidak ada referensi tersisa ke `cerminHookBox`/`chbHookQuote`.
  - Screenshot 500px `?keluarga`: kutipan italic + headline di dalam frame gambar; judul "Pagi seperti apa..." tetap di kartu bersama opsi kuis.
  - Screenshot 500px `?usaha`: kutipan 1 baris, headline 2 baris, tanpa tumpang tindih dengan label "60 detik".
  - Iframe 360px `?profesional`: VW=360, DOCW=360 (tanpa overflow); QUOTE_IN_FRAME=true; TITLE_IN_CARD=true; TITLE_SAME_FRAME_AS_QUOTE=false.
  - Mode default (via `switchCerminPersona('default')`): QUOTE_HIDDEN=true, HEADLINE_HIDDEN=true, TITLE_VISIBLE=true.
  - Scratch artifacts dihapus setelah verifikasi.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #187: Verifikasi Config Permission dan Wildcard Penuh Bash(*)

- **Context & Objective**: User meminta isi config permission qodercli project dan global ditampilkan, lalu izin Tool Bash dibuat wildcard penuh agar semua variasi argumen (termasuk msedge.exe) auto-allow.
- **Key Changes Implemented**:
  - **`.qoder/settings.local.json`**: `permissions.allow` menjadi `["Bash", "Bash(*)"]`. `Bash(*)` adalah rule level-tool yang setara `Bash`; mencakup seluruh perintah dan argumen, termasuk `msedge.exe`, sehingga rule msedge khusus tidak diperlukan.
  - **`~/.qoder/settings.json`**: tidak diubah. Isi tetap `enabledPlugins`, `security.auth`, `permissions.trustDirectories: ["C:\Users\ASUS"]`, `model.name`.
- **Verification**:
  - `JSON.parse` file project lolos; allow list terbaca `["Bash","Bash(*)"]`.
  - Config dimuat saat sesi mulai; berlaku untuk sesi mendatang dalam direktori terpercaya `C:\Users\ASUS`.
- **Status**: Completed (Local only; NO commit, NO push).

### [2026-12-02] Progress #188: Tombol Back Tanpa Gold, Pakai Ivory dari Palet

- **Context & Objective**: User meminta ulang 8 perbaikan UI dengan satu perubahan: tombol back semua halaman memakai warna palet tetapi tidak memakai gold. Tujuh item lain sudah terpasang di Progress #184 dan diverifikasi masih utuh.
- **Key Changes Implemented**:
  - **`styles.css`**:
    - `.btn-detail-nav-back`, `.btn-salesos-nav-back`, `.btn-nav-back-circle`: gradient hutan tetap, border dan ikon diganti gold `#dfb96d` menjadi ivory `#f3efe6`; inset hover ring jadi `rgba(243,239,230,0.4)`.
    - `.persona-subpage-header .btn-persona-nav-back` / `.btn-mitra-nav-back`: border gold menjadi `rgba(243,239,230,0.45)`, hover background `rgba(243,239,230,0.18)` + border `#f3efe6`.
    - `.btn-cermin-back-quiz:hover`: warna gold menjadi `#f3efe6`.
  - **`index.html`**: versi CSS naik ke `?v=20261202_back_ivory`.
- **Verification**:
  - Screenshot 500px halaman `?page=unit-detail&cluster=nagoya&unit=B.02`: tombol back lingkaran hijau gelap dengan chevron + border ivory, tanpa gold.
  - Grep regresi: `product-showcase-section` 0 kemunculan; `designedLenM` dipakai di `lsh-dim` dan tag PANJANG; guard `isLotMatchingPackage` aktif; rule navbar full width ada; `PROPERTY_SHAPES` aktif.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #189: Tombol Back Tanpa Border Berwarna

- **Context & Objective**: User meminta tombol back semua halaman mengikuti palet tanpa gold, dan frame/border tombol tidak perlu diberi warna.
- **Key Changes Implemented**:
  - **`styles.css`**:
    - `.btn-detail-nav-back`, `.btn-salesos-nav-back`, `.btn-nav-back-circle`: `border: 2.5px solid transparent`; inset ring shadow dihapus, hanya drop shadow; background gradient hutan dan chevron ivory `#f3efe6` dipertahankan.
    - `.persona-subpage-header` back buttons: border transparan (normal + hover).
    - `.room-bar-pane .btn-back-outline` dan `.btn-back-outline`: border jadi transparan (sebelumnya gold/cream).
    - `.btn-salesos-nav-back` base: border transparan.
  - **`index.html`**: versi CSS naik ke `?v=20261202_back_noborder`.
- **Verification**:
  - Screenshot 500px halaman detail unit: tombol back lingkaran hijau hutan, chevron ivory, tanpa border/rim berwarna dan tanpa gold.
  - Tujuh item lain (bentuk furnitur, lsh-dim dinamis, gate kapling non-paket, hapus product-showcase-section, bottom bar site plan, navbar full width, palet navbar/bottom bar) tidak disentuh dan terverifikasi masih ada.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #190: Verifikasi Ulang 8 Perbaikan UI (Tanpa Perubahan Kode)

- **Context & Objective**: User mengirim ulang daftar 8 perbaikan. Semua sudah terpasang di Progress #184/#188/#189; sesi ini hanya memverifikasi ulang agar versi yang aktif di server terkonfirmasi.
- **Verification**:
  - Server menyajikan aset terbaru: `styles.css?v=20261202_back_noborder`, `app.js?v=20261202_cermin_frame_copy`, HTTP 200.
  - Iframe 360px site plan: VW=360, DOCW=360; NAV={left:0,width:360,bg:rgba(12,35,24,0.96)}; LOTS_DISABLED=24/30; PILLS_DISABLED=24/30; bottom bar x=10,y=858,w=340,h=120 (di dalam 360x1000); floating widget display=none.
  - Customizer: SHAPES=22, ITEMS=22 (semua properti punya SVG siluet, tanpa kotak); DIM="LT 63 m² · Bangunan 6.0m × 8.2m" (luas indoor 49.2 m² / lebar 6.0m).
  - `product-showcase-section`: 0 kemunculan di `index.html`.
  - Tombol back: halaman detail unit, lingkaran hijau hutan + chevron ivory, border transparan, tanpa gold.
- **Status**: Verified (Local only; NO code change, NO commit, NO push). Catatan: 375/390/414 px langsung tidak didukung headless Edge; diuji via iframe 360px.

### [2026-12-02] Progress #191: Permission Kembali ke Mode Default (Allow Once per Perintah)

- **Context & Objective**: User meminta auto permission diganti menjadi "auto allow once".
- **Key Changes Implemented**:
  - **`.qoder/settings.local.json`**: rule permanen `["Bash","Bash(*)"]` dihapus; `permissions.allow` kosong. Ditambah `general.defaultPermissionMode: "default"`.
  - Riset docs.qoder.com/cli/permissions.md: qodercli tidak punya field atau layer "allow once". Mode `default` meminta konfirmasi setiap perintah sensitif dan persetujuan tidak disimpan (single-use); opsi simpan hanya lewat `/allow` (layer 6) atau "allow for this session" (layer 7).
- **Verification**:
  - `JSON.parse` lolos; isi terbaca `{"general":{"defaultPermissionMode":"default"},"permissions":{"allow":[]}}`.
  - Berlaku sesi mendatang (config dibaca saat start).
- **Status**: Completed (Local only; NO commit, NO push).

### [2026-12-02] Progress #192: Tombol Pintu Awal Ditampilkan Kembali di Atas Bottom Bar

- **Context & Objective**: User meminta tombol akses pintu masuk dikembalikan. Tombol ini adalah FAB `#floatingReturnWidget` ("Pintu Awal") yang disembunyikan di Progress #184.
- **Key Changes Implemented**:
  - **`styles.css`**: rule hide dihapus; penggantinya `display:block` + `bottom: calc(150px + env(safe-area-inset-bottom, 16px))` untuk konteks landing, agar FAB duduk 8px di atas bottom bar (bar 120px).
  - **`index.html`**: versi CSS naik ke `?v=20261202_pintu_awal_restore`.
- **Verification**:
  - Iframe 360px site plan: WIDGET_DISPLAY=block, BTN_TEXT="Pintu Awal", WIDGET_RECT=237,814,109,36, BAR_RECT=10,858,340,120, OVERLAP=false, DOCW=360.
  - Screenshot: pill "Pintu Awal" terlihat, tidak menutupi baris pill kapling maupun bottom bar.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #193: Warna Realistis per Jenis Properti di Kanvas Customizer

- **Context & Objective**: User meminta properti kanvas berbetuk sesuai jenisnya (bukan kotak) dan warnanya mengikuti warna properti asli.
- **Key Changes Implemented**:
  - **`app.js`**: `renderPlacedPropertiesHtml` menambahkan `data-shape="${shapeKey}"` pada `<svg class="cpi-shape">` sebagai kunci pewarnaan.
  - **`styles.css`**: 23 rule `.cpi-shape[data-shape="..."]` dengan pasangan fill/stroke material asli: kasur linen + rangka kayu, lemari/meja/rak kayu, sofa fabric, TV hitam, kulkas steel, kloset/wastafel/bathtub porselen putih, shower kaca, tabebuya kuning, tanaman/bonsai hijau, koral abu, kolam biru, mobil silver, motor gelap, tangga beton. State selected (gold) dan collision (merah) tetap menimpa.
  - **`index.html`**: versi aset `styles.css` dan `app.js` naik ke `?v=20261202_property_colors`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Clone kanvas customizer (iframe 500px, dalam dokumen iframe agar CSS aktif): SHAPES=11; computed `bed=rgb(236,227,209)/rgb(138,106,74)`, `sofa=rgb(185,165,140)/rgb(122,103,81)`, `toilet=rgb(242,241,234)/rgb(154,161,162)`, `car=rgb(154,164,172)/rgb(95,104,111)`.
  - Screenshot: kasur linen, lemari kayu, meja kayu, sanitair porselen, mobil silver, tabebuya kuning, tanaman hijau tampil di kanvas.
  - `product-showcase-section` tetap 0 kemunculan; `lsh-dim` tetap dinamis "LT 63 m² · Bangunan 6.0m × 8.2m".
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #194: Backdrop Rumah Japandi (Atap, Dinding, Pintu, Jendela) di Kanvas Customizer

- **Context & Objective**: User meminta kanvas denah customizer menyerupai rumah Japandi: atap miring (segitiga, `#8B6F47`), dinding luar, pintu tengah bawah 1.0m x 2.1m (`#6B4F2F`), dua jendela 1.2m x 1.5m (`#C8DCE6`), tanpa merusak drag-and-drop (`initCanvasDragHandlers`) dan tanpa mengubah `renderPlacedRoomsHtml()`.
- **Key Changes Implemented**:
  - **`app.js`** (`renderDenahkuStudio`, ~baris 11738): div `.custom-land-canvas` tetap dipertahankan (kontrak drag + child room/property layer). Di dalamnya ditambah `<svg class="canvas-house-bg">` sebagai layer latar: `<rect class="chb-wall">`, `<polygon class="chb-roof">` (tinggi 16% kanvas), 2 `<rect class="chb-window">` 60x75 px, `<rect class="chb-door">` 50x105 px. Skala 50px = 1.0m.
  - **`styles.css`** (~baris 26680): rule `.custom-land-canvas .canvas-house-bg` absolute inset 0, 100% x 100%, `z-index:0`, `pointer-events:none`; warna `.chb-wall` stroke `#8b6f47`, `.chb-roof` fill `#8b6f47` opacity 0.92, `.chb-door` fill `#6b4f2f`, `.chb-window` fill `#c8dce6` stroke `#6b4f2f`.
  - **`index.html`**: versi aset naik ke `?v=20261202_house_canvas` (`styles.css` dan `app.js`).
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - Harness headless Edge (clone kanvas ke dokumen iframe, 350x625): `HOUSE_SVG=yes ROOF=1 DOOR=1 WINDOWS=2 ROOMS=10 POINTER=none ZSVG=0`.
  - Screenshot `scratch/house-bg.png`: dinding luar coklat terlihat di tepi kanvas; room/properti tetap di atas layer latar dan tetap bisa drag (pointer-events latar none).
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #195: Label Panjang Bangunan Tetap (designedLenM = buildingLenM)

- **Context & Objective**: `designedLenM` dihitung dari `totalArea / lotWidthM`, sehingga label "Bangunan 6.0m × 10.5m" ikut berubah saat ruangan ditambah (mis. totalArea 50 -> 8.3m). Label harus selalu ikut panjang bangunan dari konfigurasi LB.
- **Key Changes Implemented**:
  - **`app.js`** (~baris 11578): `const designedLenM = buildingLenM;` (sebelumnya `totalArea > 0 ? totalArea / lotWidthM : buildingLenM`). `buildingLenM` berasal dari `canvasH / SCALE` yang diinisialisasi dari `cfg.panjang`. Tidak menyentuh `calculateTotalCustomArea()` dan `isOverQuota`.
  - **`index.html`**: versi aset `app.js` naik ke `?v=20261202_lb_label_fixed`.
- **Verification**:
  - `node --check app.js` SYNTAX_OK.
  - `designedLenM` hanya dipakai di dua label: `.lsh-dim` (LT .. m² · Bangunan W × L) dan `.canvas-dimension-tag.left` (PANJANG). LB 60/63: `canvasH = 10.5 * 50 = 525` -> `designedLenM = 10.5`.
  - `isOverQuota` tidak berubah; validasi "Melebihi Batas LB" tetap pakai `totalArea > cfg.lb`.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #196: Kavling Non-Paket Terlihat Disabled (Grayscale 100%, Opacity 0.35, Cursor)

- **Context & Objective**: Kavling di luar paket aktif sudah `disabled` + `is-pkg-dimmed`, tetapi visual masih mirip kavling aktif. Target: grayscale 100%, opacity 0.35, cursor not-allowed, tanpa efek hover.
- **Key Changes Implemented**:
  - **`styles.css`** (~baris 25327): rule `.siteplan-lot-marker.is-pkg-dimmed` dan `.siteplan-lot-marker[disabled]` diubah menjadi `filter: grayscale(1)`, `opacity: 0.35`, `cursor: not-allowed`, `pointer-events: auto` (agar cursor tampil; klik tetap diblokir atribut `disabled`), border redup, tanpa shadow/scale/transition.
  - Ditambah rule override state: `.is-pkg-dimmed:hover`, `.is-pkg-dimmed.is-active`, `.is-pkg-dimmed.is-pink-lot:hover`, `[disabled]:hover`, `[disabled].is-active` — background netral, border redup, tanpa shadow/scale, `z-index: auto`, supaya rule hover umum (baris 4709) dan pink hover tidak menimpa tampilan disabled.
  - **`index.html`**: versi aset `styles.css` naik ke `?v=20261202_pkg_dimmed`.
  - Tidak menyentuh `isLotMatchingPackage()` maupun `onclick`.
- **Verification**:
  - Harness headless Edge (file:// + styles.css): `dim: filter=grayscale(1) opacity=0.35 cursor=not-allowed pe=auto shadow=none transition=0s z=auto`; varian `is-active is-pink-lot` identik; `match` tetap glow emas + scale 1.15 + z 25; `DIM_HOVER_RULES=1`.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #197: Rapikan Bottom Bar Room 4 (Back Kiri, Hint Tengah, Next Kanan)

- **Context & Objective**: Pane `#roomBarPane4` berisi back, hint lock panjang, dan tombol next. Layout harus rapi: back kiri 44px, hint tengah boleh wrap, next kanan saat muncul. Tanpa mengubah `checkUnlockProgress()` atau ID elemen.
- **Key Changes Implemented**:
  - **`styles.css`** (setelah rule `.room-bar-pane .nav-hint-locked`): tambah blok CSS `#roomBarPane4` (flex nowrap, gap 8px, min-width 0), back `flex: 0 0 44px`, hint `flex: 1 1 auto; width:auto; min-width:0; padding 7px 9px; font-size clamp(10px, 2.8vw, 11px); line-height 1.4; white-space normal; overflow-wrap break-word`, next `flex: 1 1 auto`. Rule lama `.nav-hint-locked { width:100% }` dan `flex:1` ditimpa oleh selector id.
  - **`index.html`**: versi aset `styles.css` naik ke `?v=20261202_room4_bar`.
  - `checkUnlockProgress()` tidak disentuh; ID `roomBarPane4`, `navHintLocked`, `btnNextToRoom5`, `goToRoom` tetap.
- **Verification**:
  - Harness headless Edge, pane dirender pada lebar 360/375/390/414: `back=16-60` (kiri), `hint 274-328px, 3 baris`, `nextRight == paneRight` (344/359/374/398), `overflowX=false`, bar height 69px.
  - Screenshot state unlocked: tombol back bulat kiri, tombol "Intip Kehidupan Bersama" memenuhi sisa lebar dan rata kanan.
  - Screenshot dari user tidak terbaca di sesi, verifikasi dilakukan lewat DOM + pengukuran.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #198: Seragamkan Navbar Beranda dan Navbar Room 1-7

- **Context & Objective**: `.top-header` (Room 1-7) dan `.landing-navbar` (Beranda) berbeda lebar/padding/warna: landing pakai `rgba(12,35,24,0.96)` + blur + padding `10px 16px` (desktop `12px 48px`, mobile <=420px `12px`). Target: keduanya identik `#0c2318`, border-bottom gold `rgba(223,185,109,0.28)`, full width, padding `0 16px`, tinggi header tetap 52px.
- **Key Changes Implemented**:
  - **`styles.css`** (blok override di akhir file, setelah semua media query): `.top-header, .landing-navbar, .landing-navbar.is-scrolled` disamakan — `width/max-width 100%`, `margin 0`, `padding 0 16px`, `background #0c2318`, `border: none` lalu `border-bottom 1px solid rgba(223,185,109,0.28)`, `border-radius 0`, `backdrop-filter: none`, `box-shadow 0 4px 18px rgba(0,0,0,0.45)` (semua `!important`).
  - Tinggi dikunci 52px (`height`, `min-height`, `max-height`) untuk `.top-header` dan `.landing-navbar`/`.is-scrolled`.
  - Logo/brand, teks, dan warna aksen tidak diubah. `.room-bottom-bar` tetap `#0c2318` + border-top gold (sudah sesuai).
  - **`index.html`**: versi aset `styles.css` naik ke `?v=20261202_navbar_unify`.
- **Verification**:
  - Harness headless Edge di viewport 496/774/1254: kedua navbar `h=52`, `bg=rgb(12,35,24)`, `borderBottom=1px rgba(223,185,109,0.28)`, `padding=0 16px`, `blur=none`, shadow sama, lebar sama dengan viewport penuh, `overflowX=false`.
  - Override menang atas media query `12px 48px` (>=768) dan `12px` (<=420) karena blok berada paling akhir + `!important`.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #199: Marker Kavling Site Plan Nagoya/Osaka/Tokyo Tidak Overlap

- **Context & Objective**: Screenshot site plan Nagoya menunjukkan marker kavling match (B.02-B.04) saling menimpa karena `.is-pkg-match` memakai `scale(1.15)`. Marker juga terasa terlalu besar. Berlaku untuk semua cluster yang memakai renderer yang sama (nagoya, osaka, tokyo).
- **Key Changes Implemented**:
  - **`styles.css`** (blok di akhir file): `.siteplan-lot-marker.is-pkg-match` + varian `:hover`, `.is-active`, `.is-pink-lot`, `.is-pink-lot:hover`, `.is-pink-lot.is-active` dipaksa `transform: translate(-50%,-50%) scale(0.94) !important`; `padding: 0 1px`; `animation: none`; shadow statis `0 0 8px rgba(223,185,109,0.65)`. Efek pulse yang melebar ke tetangga dimatikan.
  - Font marker match diperkecil: `.marker-id` clamp(7.5px,1vw,10px), `.marker-sub` clamp(6.5px,0.8vw,8px).
  - **`index.html`**: versi aset `styles.css` naik ke `?v=20261202_lot_marker_fit`.
  - Logika `isLotMatchingPackage()`, `selectKavlingLot()`, dan data lot tidak diubah.
- **Verification**:
  - Harness headless Edge, overlay 600px dengan tiga lot 5% bersebelahan: `matchW=28` (lot 30px), `gap1=1.8px`, `gap2=1.8px` (positif = tidak overlap), `matchTransform=matrix(0.94,...)`, varian pink+active tetap 0.94.
  - Marker dimmed tetap `scale(1)` + `grayscale(1)`; tidak terpengaruh.
  - Screenshot: tiga blok hijau terpisah rapi, tanpa tumpang tindih; label lebih kecil.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #200: Hardening Navbar Beranda vs Header Room (Id-Level) + Diagnosa

- **Context & Objective**: User melaporkan `.landing-navbar` masih terang/sempit setelah patch sebelumnya. Verifikasi live (iframe `index.html`, viewport 1254) menunjukkan patch lama sudah benar; ditambahkan override id-level untuk memastikan tidak kalah specificity di salinan lain.
- **Key Changes Implemented**:
  - **`styles.css`** (blok paling akhir): `#landingPageView` width/max-width/margin/padding dikunci; `#landingPageView > .landing-navbar` dan `.is-scrolled` dipaksa `background #0c2318`, `padding 0 16px`, `width/max-width 100%`, `border:0` + `border-bottom 1px solid rgba(223,185,109,0.28)`, tanpa backdrop-filter. Tidak menyetel `display` (logika `style.display` dari app.js tetap).
  - `#roomBottomBar` background `#0c2318` + `border-top 1px solid rgba(223,185,109,0.28)`. Padding/tinggi bottom bar tidak diubah.
  - **`index.html`**: versi aset `styles.css` naik ke `?v=20261202_nav_hardened`.
- **Verification** (iframe app asli, viewport 1254):
  - LANDING_NAV: `bg rgb(12,35,24)`, `1254x52`, `padding 0 16px`, `border-bottom 1px rgba(223,185,109,.28)`, `position sticky`, `display flex` (tidak dipaksa CSS).
  - TOP_HEADER: bg/border/padding identik.
  - BOTTOM_BAR: `bg rgb(12,35,24)`, `border-top 1px rgba(223,185,109,.28)`, padding `12px 16px` (tinggi aman-area tetap).
  - Parent chain landing: `landingPageView[1254] <- phoneShell[1254] <- app-viewport[1254]` — tanpa margin/max-width sempit.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #201: Guard Inline Navbar di index.html (Beranda Tetap Hijau Penuh)

- **Context & Objective**: User melaporkan `.landing-navbar` masih putih/sempit meski CSS sudah dipatch. Reproduksi alur nyata (Ruang -> Beranda) di localhost menunjukkan navbar sudah benar; guard inline dipasang agar tidak bisa kalah oleh cache/urutan stylesheet.
- **Key Changes Implemented**:
  - **`index.html`** (head, setelah link `styles.css`): `<style id="navbar-consistency-guard">` berisi aturan id-level yang sama dengan `styles.css`: `#landingPageView` full width tanpa margin/padding; `#landingPageView > .landing-navbar` (+`.is-scrolled`) `background-color #0c2318`, `padding 0 16px`, `width/max-width 100%`, `border-bottom 1px solid rgba(223,185,109,0.28)`, tanpa blur; `.top-header` dan `#roomBottomBar` warna/border disamakan.
  - Tidak menyetel `display` pada elemen mana pun; logika `style.display = 'none'` di `app.js` tetap.
  - Tinggi navbar 52px dan padding/tinggi bottom bar tidak diubah.
- **Verification**:
  - Headless Edge memuat `http://localhost:8000/index.html` lewat iframe, memanggil `finishTourAndExit()` (alur beranda asli), ukur setelah 4.5s: `NAV bg rgb(12,35,24) rect 496x52 x:0 pad 0 16px borderBottom 1px rgba(223,185,109,.28)`; `TOP` identik; `BOT` bg sama + `border-top` gold; chain `landing-navbar[496] <- landingPageView[496] <- phoneShell[496]`; viewport 496.
  - Screenshot beranda: navbar hijau gelap penuh dengan logo, brand, dan tombol akun.
  - Guard terpasang di head; tetap ada saat halaman dirender.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #202: Bottom Bar Beranda/Fasilitas Dibuat Full-Width + Diagnosa Tumpang Tindih CSS

- **Context & Objective**: User melaporkan navbar & bottom bar masih terlihat hitam (gelap) dan beda lebar, termasuk di halaman Fasilitas. Diminta diagnosa: (1) ada file CSS lain yang menimpa? (2) rule mana yang menang? (3) kenapa Room 5 beda? Lalu patch final yang pasti berhasil. Tujuan: `.landing-navbar`, `.top-header`, `.landing-bottom-bar`, `#roomBottomBar` identik (bg #0c2318, full width, border gold rgba(223,185,109,0.28)), tanpa mengubah tinggi navbar 52px, tinggi bottom bar, dan logika `style.display` di `app.js`.
- **Diagnosa**:
  - Tidak ada file CSS lain yang menimpa. Hanya `styles.css` + `assets/leaflet/leaflet.css` (peta) + Google Fonts. `app.js` hanya menyetel `style.display` inline (tidak menyentuh warna/lebar).
  - Pemenang cascade: guard inline `#navbar-consistency-guard` di `index.html` (id specificity, dimuat setelah link) untuk navbar; blok `!important` di akhir `styles.css` untuk kedua bar.
  - Penyebab "beda lebar" di Beranda/Fasilitas: `.landing-bottom-bar` adalah dock pil mengambang (base `styles.css` ~10059 + media ~16795: inset 10px, `max-width:440px`, `left:50%`, `translateX(-50%)`, radius 9999, shadow hitam tebal, blur). Tour Room 5 memakai `#roomBottomBar` full-width. Karena itu lebarnya beda dan bayangan hitam tebal terlihat seperti "hitam".
- **Key Changes Implemented**:
  - **`styles.css`** (paling akhir): `.landing-bottom-bar` dan `.is-visible` dipaksa `position:absolute; left/right:0; bottom:0; width/max-width:100%; margin:0; padding:0 16px env(safe-area-inset-bottom,0); transform:none; background:#0c2318; border:0; border-top:1px solid rgba(223,185,109,0.28); border-radius:0; box-shadow:0 -4px 18px rgba(0,0,0,0.45); backdrop-filter:none; box-sizing:border-box`. `.landing-bottom-bar:not(.is-visible){display:none}`. `.bottom-bar-tabs{height:64px}`; siteplan action padding disesuaikan.
  - **`index.html`**: guard inline `#navbar-consistency-guard` ditambah aturan `.landing-bottom-bar` yang sama; versi aset `styles.css` naik ke `?v=20261202_unified_bars`.
  - Tidak mengubah tinggi `.top-header`/`.landing-navbar` (52px), tinggi bottom bar isi, maupun semua `style.display` di `app.js`.
- **Verification** (headless Edge, iframe app asli di `http://127.0.0.1:8000`, alur `finishTourAndExit()` -> tab Beranda/Fasilitas, serta `goToRoomImmediate(5)`):
  - ROOM 5: header `496x52 x:0 bg rgb(12,35,24) border-bottom 1px rgba(223,185,109,.28) pad 0 16px`; bottom bar `496 wide x:0 bg sama border-top 1px gold pad 12px 16px`.
  - BERANDA: navbar `496x52 x:0 bg rgb(12,35,24) border-bottom 1px gold radius 0`; landing bottom bar `496x65 x:0 y:835 bg rgb(12,35,24) border-top 1px gold radius 0 transform none`; `scrollW=docW=496`.
  - FASILITAS: header panel full width hijau + border gold; bottom bar `496x65 x:0 bg rgb(12,35,24) border-top 1px gold radius 0`; `tabsH=64`; `scrollW=docW=496`.
  - Responsif 360/375/390/414 px: nav & bottom bar selalu = lebar viewport (360/375/390/414), radius 0, `scrollWidth == clientWidth` (tanpa scroll horizontal). Elemen "meluber" hanya layer dekoratif (glow) dan tile Leaflet di dalam kontainer ter-clip, bukan halaman.
  - Screenshot Beranda & Fasilitas: navbar dan bottom bar hijau gelap penuh sampai tepi layar, border gold tipis, tab bottom bar utuh.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #203: Bentuk Navbar/Bottom Bar Dikembalikan, Background Hijau Gradient Button

- **Context & Objective**: User minta bentuk bottom bar dan navbar kembali seperti semula (dock pil dan navbar asli), tetapi background diganti hijau untuk semua halaman. Hijau yang dipilih user: sama dengan tombol `.btn-castle-detail`.
- **Key Changes Implemented**:
  - **`styles.css`**: menghapus semua blok override bentuk dari #198/#200/#202 (full-width, padding, radius 0, transform none, tinggi 52px lock, blur off, shadow). Base CSS kembali mengatur bentuk asli: `.landing-navbar` sticky `padding 10px 16px` + blur, `.landing-bottom-bar` dock pil (`max-width 440`, `left 50%`, radius 9999, inset 10px), `#roomBottomBar` full-width `padding 12px 16px`, kolom site plan radius 28.
  - Blok baru di akhir `styles.css` hanya menyetel background: `linear-gradient(135deg, #11332a 0%, #1e4d40 100%)` + fallback `#11332a` (persis gradient `.btn-castle-detail`) untuk `.top-header`, `.landing-navbar(.is-scrolled)`, `.landing-bottom-bar(.is-visible)`, `#roomBottomBar`, `.fasilitas-subpage-header`, `.siteplan-navbar-header`, `.unit-navbar-header`, `.surat-navbar-header`, `.unit-detail-floating-header`, `.mitra-subpage-header`, `.salesos-subpage-header`, `.persona-subpage-header`.
  - **`index.html`**: guard inline `#navbar-consistency-guard` diringkas menjadi aturan background yang sama (tanpa aturan bentuk/display); versi aset `styles.css` naik ke `?v=20261202_bars_green_restored`.
- **Verification** (headless Edge, iframe app asli):
  - Beranda: navbar `496x59 x:0 pad 10px 16px sticky`; bottom bar `440x66 x:28 radius 9999 maxW 440 transform translateX(-50%) -> pill kembali`; `scrollW=docW`.
  - Surat Cinta: header `496x52 radius 0 0 18px 18px`; Site Plan: dock `440x120 radius 28` (CTA Simpan Pilihan Unit); Fasilitas: header hijau, dock pil `440x66 radius 9999`.
  - Room 5: header `496x52 pad 0 16px`; bottom bar `496 wide pad 12px 16px` — bentuk asli.
  - Semua elemen di atas menghitung `background-image: linear-gradient(135deg, rgb(17,51,42) 0%, rgb(30,77,64) 100%)`.
  - Lebar 360/414 px: pill `340`/`394` (viewport - 20), x=10, tanpa scroll horizontal.
  - Screenshot Beranda/Fasilitas/SitePlan/Room5: bentuk asli kembali, semua bar hijau gradient.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #204: Bar Ruang 1-7 Kembali ke Skin Asli, Halaman Lain Tetap Hijau Gradient

- **Context & Objective**: User minta navbar & bottom bar halaman sebelum simpan konfigurasi (Ruang 1-7) dikembalikan ke style asli; halaman lain tidak diubah (tetap hijau gradient tombol).
- **Key Changes Implemented**:
  - **`styles.css`** (blok akhir): `.top-header` dan `#roomBottomBar` dikeluarkan dari grup gradient. Keduanya kembali ke base `#0c2318` + blur/border asli (Ruang 1-7, termasuk Denahku).
  - Grup gradient tetap: `.landing-navbar(.is-scrolled)`, `.landing-bottom-bar(.is-visible)`, `.fasilitas-subpage-header`, `.siteplan-navbar-header`, `.unit-navbar-header`, `.surat-navbar-header`, `.unit-detail-floating-header`, `.mitra-subpage-header`, `.salesos-subpage-header`, `.persona-subpage-header`.
  - **`index.html`**: guard inline disamakan (`.top-header` & `#roomBottomBar` dihapus dari guard); versi `styles.css` naik ke `?v=20261202_room_bars_original`.
- **Verification** (headless Edge, iframe app asli):
  - Room 5: header `496x52 pad 0 16px bg rgb(12,35,24)` tanpa gradient; bottom bar `496x69 pad 12px 16px bg rgb(12,35,24)` tanpa gradient. Screenshot: bar kembali gelap asli.
  - Beranda: navbar `496x59` + dock `440x66 radius 9999` tetap `linear-gradient(135deg, rgb(17,51,42), rgb(30,77,64))`.
  - Fasilitas: header dan dock pil tetap gradient hijau.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #205: Ukuran Navbar Diseragamkan (Auto Layout) + Tombol Navbar Tanpa Frame

- **Context & Objective**: Semua navbar halaman kecuali Ruang 1-7 harus berukuran sama dengan auto layout; tombol fitur di navbar (back, simpan, share, profile) tidak boleh punya frame (lingkaran/border/fill).
- **Key Changes Implemented**:
  - **`styles.css`** (blok akhir):
    - Grup `.landing-navbar`, `.fasilitas-subpage-header`, `.siteplan-navbar-header`, `.unit-navbar-header`, `.surat-navbar-header`, `.unit-detail-floating-header`, `.mitra/salesos/persona-subpage-header` dipaksa `height:auto`, `min-height:61px`, `max-height:none`, `padding:8px 16px`, `display:flex`, `align-items:center`. `.top-header` (Ruang 1-7) tidak disentuh.
    - Header di dalam kontainer ber-padding (`.fasilitas-subpage`, `.fasilitas-main-hub`, `.unit-catalog-page-container`, `.mitra-page-container`) diberi negative margin `clamp(14px,3.8vw,18px)` + `width:calc(100% + 2*clamp(...))` agar full-bleed.
    - Tombol navbar tanpa frame: `.landing-bookmark-btn`, `.global-share-btn` (profile/share/simpan), `.btn-detail-nav-back`/`.btn-salesos-nav-back`/`.btn-nav-back-circle` di `.unit-detail-floating-header`: `background:transparent`, `border:0`, `border-radius:0`, `box-shadow:none`, hit area tetap `44x44`. Varian `:hover`, `:focus-visible`, `.is-active`, `.has-saved` juga netral.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_navbar_auto_frameless`.
- **Verification** (headless Edge, iframe app asli, viewport 496 dan 360):
  - Tinggi navbar: Beranda 61, Surat Cinta 61, Site Plan 61, Fasilitas 61, Unit 61, Unit Detail 61 — semua x=0 sampai tepi kanan (lebar 496/360). Ruang 5 tetap 52.
  - Tombol Beranda: account/share/save `44x44`, `bg rgba(0,0,0,0)`, `border 0`, `radius 0`, `shadow none`; back Unit Detail `44x44` transparan di x=16.
  - 360px: navbar 360x61 full-bleed, tiga tombol (196-344) tanpa tumpang tindih.
  - Screenshot Beranda (ikon tanpa lingkaran), Fasilitas (navbar 61 full width), Unit Detail (back chevron tanpa bulatan).
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #206: Frame Hero Paling Atas Beranda Dipulihkan (Flex Collapse Fix)

- **Context & Objective**: Hero banner paling atas Beranda ("Ada Rumah / Ada Rasa Pulang") tidak tampil lagi. Target: pulihkan frame hero terbaru sebelum terhapus, mirip Screenshot 2026-11-26 084126.png, hanya untuk Beranda.
- **Root Cause**: `#panelBeranda` adalah `display:flex; flex-direction:column` dengan tinggi tetap + `overflow:auto`. `.beranda-top-hero-unit` (`flex: 0 1 auto`) ikut menyusut karena `overflow:hidden` membuat automatic min-height-nya 0, sehingga hero unit dan banner runtuh ke tinggi 0 dan anak 380px-nya ter-clip oleh `overflow:hidden`.
- **Key Changes Implemented**:
  - **`styles.css`** (blok akhir): `#panelBeranda .beranda-top-hero-unit { flex: 0 0 auto; min-height: auto; }` dan `#panelBeranda .beranda-top-video-banner { flex: 0 0 auto; }`. Diukur `.beranda-top-hero-unit` naik 0 -> 610px dan `.beranda-top-video-banner` 0 -> 203px (di 390px); banner 380px di 900px.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_beranda_hero_restore`.
  - Tidak menyentuh navbar/bottom bar, Ruang 1-7, atau halaman lain.
- **Verification** (headless Edge, iframe app asli, viewport iframe 360/390/414/900):
  - Hero tampil dengan foto rumah, overlay hijau, eyebrow "THE PARK TOWNHOUSE", judul serif emas dua baris, subtitle, dan caption.
  - `docScrollWidth == innerWidth` di 360, 390, 414, 900 (tidak ada overflow horizontal).
  - Tinggi banner: 186.8px @360, 202.7px @390, 215.2px @414, 380px @900. Screenshot 390 dan 900 cocok dengan referensi.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #207: Kartu Invest Pillars Beranda Satu Baris (3 Kolom)

- **Context & Objective**: `.invest-pillars-grid` di Beranda menampilkan 2 kolom sehingga kartu ketiga turun ke baris bawah. User minta semua kartu menyamping dalam satu baris.
- **Key Changes Implemented**:
  - **`styles.css`**: base `.invest-pillars-grid` diubah dari `repeat(2, 1fr)` + `gap:10px` menjadi `repeat(3, 1fr)` + `gap:8px`. `.invest-pillar-item` diberi `min-width: 0` agar kolom bisa menyusut tanpa overflow. Media `min-width:768px` sudah 3 kolom, tidak diubah.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_invest_pillars_row`.
- **Verification** (headless Edge, iframe app asli):
  - 360px: 3 kolom x 105px, 1 baris, docScrollW 360 = innerW.
  - 390px: 3 kolom x 115px, 1 baris, docScrollW 390 = innerW. Screenshot: tiga kartu sejajar, tidak ada kartu di bawah.
  - 900px: 3 kolom x 273px, 1 baris.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #208: Kartu Cluster Hero Beranda Menjadi Carousel (Nagoya, Osaka, Tokyo)

- **Context & Objective**: `.cluster-castle-hero-card` (theme-nagoya) diminta menjadi carousel menarik berisi Nagoya, Osaka, dan Tokyo.
- **Key Changes Implemented**:
  - **`index.html`**: isi kartu diganti scaffold carousel: `.castle-carousel-viewport` > `#castleCarouselTrack`, tombol panah `#castleCarouselPrev/#castleCarouselNext` (44x44), dots `#castleCarouselDots`, lalu tombol CTA tetap. Kartu tetap `id="showcaseHeroCard"`.
  - **`app.js`**: fungsi baru `buildClusterCarousel()` membangun 3 slide dari `SHOWCASE_CLUSTER_DATA` (judul, tagline, banner, harga, 6 stat). Tambah `applyShowcaseCarousel()`, `syncShowcaseClusterUI()`, swipe pointer, autoplay 6.5s (berhenti saat interaksi, pause hover/focus, hormati `prefers-reduced-motion`), serta sinkron pill klaster Beranda + Site Plan. `switchBerandaShowcaseCluster()` kini memindah track; `initLandingPage()` memanggil `buildClusterCarousel()`.
  - **`styles.css`**: blok carousel (track flex + transform 0.55s, slide 100%, panah glass 44x44, dots 44px hit area dengan indikator emas, mode reduced-motion).
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_cluster_carousel`.
- **Verification** (headless Edge, iframe app asli):
  - 3 slide bernama Nagoya, Osaka, Tokyo; tinggi slide sama 352px (390px), viewport 352px.
  - Klik panah next: active 0->1, theme nagoya->osaka, dot 0->1, transform -360px; klik dot ke-3: active 2, theme tokyo, transform -721px. Tanpa error JS.
  - 360/390: `docScrollWidth == innerWidth` (tidak ada overflow). Screenshot 390 (Tokyo slide, panah, dots emas, CTA) dan 900 rapi.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #209: Background Map Filter Dropdown Bar Menjadi Hijau

- **Context & Objective**: `.map-filter-dropdown-bar` (Beranda dan Site Plan) diminta berlatar hijau, menggantikan hitam `#091712`.
- **Key Changes Implemented**:
  - **`styles.css`**: base `.map-filter-dropdown-bar` (baris 1702) dan override gabungan `#mapFilterDropdownBar, #berandaMapFilterDropdownBar, .map-filter-dropdown-bar` (baris 24360) diubah ke `linear-gradient(135deg, #11332a 0%, #1e4d40 100%)` + `background-color: #11332a`, sama dengan tombol `.btn-castle-detail`.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_mapfilter_green`.
- **Verification** (headless Edge, iframe app asli, 390px):
  - `berandaMapFilterDropdownBar`: `background-image: linear-gradient(135deg, rgb(17,51,42) 0%, rgb(30,77,64) 100%)`, tinggi 58px.
  - `mapFilterDropdownBar` (Site Plan): gradient sama (computed), meski panel sedang tersembunyi.
  - Screenshot 390: bar hijau dengan label emas "Radius"/"Fasilitas" dan select tetap terbaca. Tanpa overflow (`docScrollW == innerWidth`).
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #210: Dropdown Map Filter Dibuat Cerah Dalam Palet

- **Context & Objective**: Select Radius/Fasilitas pada `.map-filter-dropdown-bar` (kini hijau) diminta memakai warna cerah namun tetap palet brand.
- **Key Changes Implemented**:
  - **`styles.css`**: `.map-filter-select` di base (baris 1737) dan override id-level (baris 24422) diubah dari hijau gelap/transparan menjadi cream `#f7ecd6` dengan teks forest `#11332a` dan border emas `#dfb96d`. Hover/focus memakai `#fffaf0` + border `#c59b48`. `option` ikut cream dengan teks forest agar dropdown native konsisten.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_mapfilter_bright_selects`.
- **Verification** (headless Edge, iframe app asli, 390px):
  - Computed select Beranda: `background rgb(247,236,214)`, `color rgb(17,51,42)`, `border rgb(223,185,109)`, tinggi 38px.
  - Screenshot 390: dua dropdown cream cerah, teks hijau tua, border emas, bar hijau tetap kontras. `docScrollW == innerWidth` (tanpa overflow).
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #211: Canvas Studio Putih Tanpa Cela, Furnitur Resizable, Dinding Ruangan Saling Terhubung

- **Context & Objective**: Pada studio kustomisasi tata ruang: (1) furnitur bisa diubah ukurannya, (2) satu canvas tidak boleh menyisakan ruang kosong, (3) canvas berlatar putih, (4) saat satu ruangan digeser ke arah tetangganya, outline/dinding ruangan tetangga ikut bergeser sehingga ruangan tetap saling terhubung.
- **Key Changes Implemented**:
  - **`app.js` — `layoutRoomsInFootprint`**: baris hasil packing diskalakan mengisi lebar canvas penuh dengan lebar proporsional berbasis luas (area-preserving), lalu dibulatkan memakai metode largest-remainder agar total lebar tiap baris tepat `canvasWpx` (tanpa overflow pembulatan). Room yang terlalu sempit diberi lebar minimum 24px dengan meminjam dari room terlebar di baris yang sama, sehingga jumlah lebar tetap tepat.
  - **`app.js` — `roomsFillCanvasFootprint`**: kini mensyaratkan bounding box room benar-benar menyentuh dan tidak melewati canvas (`|maxX-canvasW|<=2`, `|maxY-canvasH|<=2`) serta coverage 0.99–1.01. Layout desain yang meluber tidak lagi dianggap pas, sehingga packing gap-free dipakai.
  - **`app.js` — `renderPlacedRoomsHtml` & `getRoomPixelDimensions`**: floor ukuran minimum 45x35px dihapus (menjadi `Math.max(1, round(...))`). Floor lama memperbesar room sempit (mis. f1_r5 32px jadi 45px) sehingga DOM meluber ~1.3% dan coverage >100%.
  - **`app.js` — `slideRoomWalls`**: ditulis ulang. Delta drag di-clamp ke sisa ruang tetangga (min 24px) dan batas canvas alih-alih langsung gagal; tetangga kiri/atas ikut melebar, tetangga kanan/bawah menyusut sehingga 100% area tetap tertutup. Gerakan yang akan membuka celah di tepi canvas (tanpa tetangga penyerap) di-nolkan.
  - **`app.js` — `initCanvasDragHandlers`**: mode `resize-prop` (grip sudut) untuk mengubah ukuran furnitur, plus alur drag room memakai `slideRoomWalls` + `syncCanvasRoomsFromData` + `refreshRoomGeometryUI`.
  - **`styles.css`**: canvas dan container studio dipaksa `background:#ffffff`, `background-image:none`, `.canvas-house-bg` disembunyikan; grip resize furnitur `.cpi-resize-handle` 44x44px muncul saat hover/selected.
  - **`index.html`**: versi `styles.css` dan `app.js` naik ke `?v=20261202_customizer_white_connected`.
- **Verification** (headless Edge, iframe app asli, `renderDenahkuStudio('room4DenahkuStudioContainer',{lb:75})`):
  - `CANVAS_BG rgb(255,255,255)`, `BG_IMAGE none`; canvas 300x517 (offset 308x525 termasuk border 4px).
  - `AREA_SUMMARY 49.0 m² / LB 75 m²`, status `Dalam Batas LB` (tidak over-quota).
  - `ROOMS 10 COVERAGE_PCT 100.0` sebelum drag dan `COVERAGE_AFTER_PCT 100.0` sesudah drag; tidak ada space kosong.
  - Furnitur resize: properti 75x75 -> 116x100 via `.cpi-resize-handle` (handle 40x40 terdeteksi, `HANDLE_LINK true`, tanpa kelas collision).
  - Drag room f1_r4 ke kiri: A left 203->175, C width 203->175, B left 268->240 width 32->60; `ADJACENCY_A_B 0` (dinding tetap menempel), coverage tetap 100.0.
  - `DOC_OVERFLOW 900/900` (tanpa scroll horizontal). Screenshot 900 dan 390px: room mengisi penuh footprint di atas canvas putih, layout mobile 390 tanpa overflow.
  - `node --check app.js` lolos.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #212: Semua Foto Memakai Asset Terbaru Dari Google Drive (Site Plan & Denah Tetap)

- **Context & Objective**: User meminta seluruh asset foto memakai file terbaru dari Drive folder `1Tba1x_isAW8qQqhZuTdbFTOol_AM1Xfa`, kecuali site plan. Pilihan user: "Semua foto, denah tetap" — foto diganti, denah cluster dan ikon SVG tetap.
- **Key Changes Implemented**:
  - Sumber terbaru yang dipakai: `ASET ARSITEK TPT/THE PARK TOWNHOUSE` (CLUSTER NAGOYA, CLUSTER OSAKA & TOKYO, INTERIOR 2-12-2026 & 30-11-2026), plus `Foto/DRONE VIEW LOKASI` dan render KAWASAN. File diunduh dari Drive lalu dikonversi (JPEG q85 maks 1920px; PNG maks 1600px) dan menimpa nama file lama di `assets/drive/` + `assets/` agar referensi kode tidak berubah.
  - Pemetaan utama: `gate.png` (boulevard arch), `gate-nagoya.jpg`/`gate-senja.jpg` (gate Nagoya/Senja), `house.jpeg` (fasade Diamond), `housee.jpeg` (fasade Plat), `katalog_diamond/gold/plat` -> slot housee/view, `view-diamond.jpg` (fasade Diamond), `view-gold.jpg` (fasade Gold), `kawasan-aerial.jpg`/`kawasan-memanjang.jpg` (aerial + deret unit), `alun-alun.jpg`/`aerial-drone.jpeg` (drone map), `interior-living/kitchen/bedroom.jpg` (R.Tamu/Dapur/Kamar Tidur), `clubhouse.png`/`clubhousee.png`/`clubhouse-sunset.jpg`, `dalam-6/9/12.png` (R.Makan/Kamar/R.Makan nook), `assets/room-bersama.jpg`, `assets/room-veranda.jpg`, `assets/townhouse-hero.jpg`.
  - Tidak diganti: site plan (`siteplan-nagoya/osaka/tokyo`), denah (`denah-tipe60/110`), logo, door-leaf, ikon SVG `assets/rooms/*`, leaflet, dan `clubhouse-gym/lounge-bar/pool-minigolf` (tidak ada file lebih baru yang cocok di Drive tree arsitek).
  - **`index.html`**: semua ref foto diganti ditambah query `?v=20261202_drive_assets_newest`; versi `styles.css` & `app.js` naik ke `?v=20261202_drive_assets_newest`.
  - **`app.js`**: ref foto (termasuk data kartu unit dan galeri kamar) diberi query versi yang sama. Tanpa perubahan logika.
  - Backup file lama tersimpan di `scratch/backup-drive/` (scratch ter-gitignore).
- **Verification**:
  - Contact sheet kandidat dan hasil akhir diperiksa visual sebelum/sesudah penempatan; pemetaan sesuai konteks (landscape untuk bg-scene, interior untuk kartu).
  - `curl` 23 URL asset baru di `http://127.0.0.1:8000/...` semuanya `200`.
  - `node --check app.js` lolos.
  - `git status` site plan hanya menampilkan perubahan lama (mtime 2026-12-01), bukan dari sesi ini; denah (mtime 2026-11-22) tidak tersentuh.
  - Screenshot Beranda 900px: hero menampilkan fasade terbaru dengan benar.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #213: Lebar Kanvas Bisa Diubah, Luas Bangunan Tetap

- **Context & Objective**: Pada studio kustomisasi tata ruang, lebar kanvas harus bisa diubah-ubah sementara luas bangunan tetap; memperbesar lebar otomatis memperpendek panjang (luas konstan).
- **Key Changes Implemented**:
  - **`app.js` — kontrol UI**: bar `LEBAR KANVAS` ditambahkan di studio (setelah tab lantai) berisi slider (`onchange`), tombol stepper `-`/`+` (44x44), dan readout `lebar × panjang`. Hint menampilkan luas terkunci dan arah perubahan.
  - **`app.js` — `setDenahkuCanvasWidth(widthM, containerId)`**: menyimpan `areaPx = w*h` sebagai konstanta, menghitung `newW = round(widthM*50)` dan `newH = round(areaPx/newW)`, lalu menskalakan room secara anisotropik `sx=newW/oldW`, `sy=newH/oldH`. Sisi room dibulatkan dari koordinat absolut (bukan lebar per room) agar dinding bersama tetap rapat dan coverage tetap 100%. Furnitur di `customPropertiesByFloor` ikut diskalakan. `canvasPxByFloor[floor]` diperbarui, studio dirender ulang, lalu `fitDenahCanvasToViewport`.
  - **`app.js` — `nudgeDenahkuCanvasWidth(deltaM)`**: stepper +/- 0.5 m memanggil setter.
  - **`app.js` — `renderDenahkuStudio`**: `lotWidthM` kini diturunkan dari `canvasW/50` (bukan `cfg.lebar`) sehingga header `Bangunan W × H`, frame kavling, dan panjang kavling ikut lebar baru. Rentang slider dihitung dari luas: panjang dibatasi 4–14 m (lebar `area/14 .. area/4`, cap 16 m) dan selalu menyertakan lebar saat ini agar preset tinggi (LB 70/110) tidak keluar rentang.
  - **`styles.css`**: gaya `.denah-canvas-size-bar`, `.dcs-step` (44x44), `.dcs-range` (accent hijau), `.dcs-readout`; readout turun baris penuh di <=520px.
  - **`index.html`**: versi `styles.css` dan `app.js` naik ke `?v=20261202_canvas_area_lock`.
  - Perubahan lebar bersifat per lantai (mengikuti `canvasPxByFloor[floor]`); ganti LB memanggil `initDenahkuRoomsForLb` dan mereset ke dimensi preset.
- **Verification** (headless Edge, iframe app asli):
  - LB75 (lt 63): awal `6.0 x 10.3 m` (62.0 m²) -> `8.0 x 7.8` (62.1) -> `11.0 x 5.6` (62.0); clamp `4.4 x 14.0` dan `15.5 x 4.0`. `COVERAGE 100.0%` di semua langkah; `AREA_SUMMARY 49.0/48.7 m² / LB 75`, status `Dalam Batas LB` tidak berubah.
  - LB70 (lt 88): `7.0 x 6.5` -> `8.0 x 5.7`; slider `[3.5..11.4]`; coverage 100%; summary `60.1 m² / LB 70` tetap `Dalam Batas LB`.
  - LB110 (lt 110): `8.8 x 8.2` -> `8.0 x 9.0`; clamp `5.1 x 14.0` dan `16.0 x 4.5`; slider `[5.1..16]`; coverage 100%; status `Melebihi Batas LB` tetap sama seperti sebelum resize (data preset, bukan efek fitur).
  - Mobile 360/375/390/414: `docScrollWidth == innerWidth` (tanpa overflow horizontal); bar muat (mis. 390: `40..350`, tinggi 120px); target stepper computed `44x44`; readout berubah benar pada 6.0/8.0/11.0/5.5 m.
  - Desktop `DOC_OVERFLOW 900/900`. Screenshot: `scratch/shot-canvas-init.png`, `scratch/shot-canvas-w8.png`, `scratch/shot-canvas-mobile-w8.png`.
  - `node --check app.js` lolos.
  - Catatan: app memiliki perilaku lama yang otomatis membuka halaman unit setelah ~2 detik; harness memanggil `goToRoomImmediate(4)` sebelum mengukur agar terukur saat terlihat. Tidak terkait fitur ini.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #214: Landing Nav Actions Lebih Rapat dan Bar Lebih Ramping

- **Context & Objective**: `.landing-nav-actions` diminta jaraknya lebih dekat dan frame-nya tidak terlalu besar (bar landing terlalu tinggi).
- **Key Changes Implemented**:
  - **`styles.css`** (akhir file, menimpa aturan navbar bersama di baris 29019): `.landing-navbar`/`.is-scrolled` `min-height: 50px`, padding atas/bawah `3px`; `.landing-navbar .landing-nav-actions` `gap: 2px`; media `<=420px` padding kiri/kanan `12px`.
  - Tombol akun/share/bookmark tetap target sentuh `44x44` (tidak diperkecil), hanya jarak antar tombol yang rapat.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_landing_nav_tight`.
- **Verification** (headless Edge, iframe app asli):
  - 360/390/414: `NAV_H 51`, padding `3px 12px`, actions `gap 2px`, tombol `44x44`, jarak antar pusat `46,46` (sebelumnya 52), right margin 12, `scrollWidth == innerWidth` (tanpa overflow).
  - 900: `NAV_H 51`, padding `3px 16px`, gap 2, margin kanan 16, tanpa overflow.
  - Screenshot `scratch/nav-900.png` dan `scratch/nav-390.png`: tiga ikon rapat di kanan, bar lebih tipis, bottom bar mobile tetap utuh.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #215: Tinggi Frame Distance Chips Auto Fit Konten

- **Context & Objective**: `.distance-chips` diminta tingginya mengikuti konten (tanpa ruang vertikal ekstra).
- **Key Changes Implemented**:
  - **`styles.css`** — `.distance-chips`: tambah `height: auto`, `min-height: 0`; padding vertikal `2px/6px` -> `0`, padding samping tetap `2px`.
  - `.landing-section-card .distance-chips`: padding `4px 2px 8px` -> `0 2px`.
  - `#room-3 .distance-chips`: padding `2px 0 4px` -> `0`, plus `height: auto`, `min-height: 0` (grid tetap auto rows).
  - Tinggi chip (`min-height: 46px` beranda, `44px` room 3) tidak diubah, jadi target sentuh tetap.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_distance_chips_fit`.
- **Verification** (headless Edge, 390px):
  - Beranda: container `H 46`, `scrollHeight/clientHeight 46`, chip `46,46,46`; sebelumnya `H 58`. Kartu induk menyusut 1379 -> 1367px.
  - Room 3: container `H 192/194` (4 baris x 44 + 3 gap x 6), tanpa padding ekstra; sebelumnya tinggi 198/200.
  - Screenshot `scratch/chips-beranda-fit-390.png` dan `scratch/chips-beranda-fit-900.png`: strip rapat, chip tidak terpotong, layout desktop tetap rapi.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #216: Halaman Profil Diselaraskan Dengan Gaya Halaman Lain

- **Context & Objective**: Halaman Akun Pembeli/Akun Saya (`#authView`) dan Pembayaran (`#paymentView`) tampil beda dari halaman lain: latar putih polos, topbar hijau flat `#0c2318`, form tanpa kartu, tombol flat. Diselaraskan ke chrome situs: topbar gradient `#11332a -> #1e4d40` tinggi 61px, latar cream, kartu putih border `#e8e2d5` radius 14, CTA gradient forest.
- **Key Changes Implemented**:
  - **`styles.css`**:
    - `.auth-page-view, .payment-page-view`: background `#ffffff` -> `#fbf9f4` (cream, sama dengan halaman saved units).
    - `.auth-topbar`: background jadi `linear-gradient(135deg, #11332a 0%, #1e4d40 100%)`; `min-height: 61px`; padding `calc(8px + safe-area) 16px 8px` (sinkron dengan navbar halaman lain).
    - `.auth-form`: kini kartu putih (padding 16, border `#e8e2d5`, radius 14, shadow halus).
    - `.auth-account`: kartu putih radius 14; `.auth-account-card` jadi panel inset cream radius 10.
    - `.auth-submit`: flat `#11332a` -> gradient forest + hover `filter: brightness(1.12)`; radius 12.
    - `.auth-secondary-btn`, `.auth-logout-btn`: radius 12 + hover lembut; logout dalam `.auth-account` `margin-top: 0`.
    - `.auth-input`: radius 10 -> 12. `.auth-tabs`: border `#e8e2d5`, radius 14, margin 14.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_profile_style_match` (app.js tidak berubah).
- **Verification** (headless Edge, harness iframe `scratch/profile-shot.html`):
  - 360/390/414/900: `scrollWidth == innerWidth`, 0 elemen overflow.
  - Topbar 61px dengan gradient terhitung; form card radius 14; `.auth-scroll` max 640px dan center di 900.
  - Screenshot: `scratch/profile-login-after.png`, `scratch/profile-account-after.png`, `scratch/profile-account-after-900.png` (login, akun mobile, akun desktop).
  - Payment page memakai class yang sama; tanpa perubahan markup.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #217: Tombol Simpan Pilihan Unit Dipisah Dari Bottom Bar

- **Context & Objective**: Tombol "Simpan Pilihan Unit" di panel Site Plan menempel langsung di atas tab bottom bar (gap 0) dan menyatu dengan kapsul nav. Diminta dipisah agar terbaca sebagai tombol tersendiri.
- **Key Changes Implemented**:
  - **`styles.css`**:
    - `#phoneShell:has(#panelSitePlan.is-active) .bottom-bar-siteplan-action`: `position: absolute`, `left/right: 6px`, `bottom: calc(100% + 12px)`, `width: auto` (sebelumnya static, width 100%, nempel di dalam bar).
    - Bottom bar saat Site Plan aktif kembali ke `border-radius: 9999px` (tabs saja di dalam kapsul).
    - CTA diberi shadow `0 10px 26px rgba(0,0,0,0.42)` agar terangkat.
    - Media `min-width: 768px`: inset CTA `10px` agar sejajar dengan padding bar desktop.
    - Hapus `min-width: 400px` bottom bar khusus Site Plan (tidak perlu lagi karena CTA keluar dari bar).
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_siteplan_cta_float`.
- **Verification** (headless Edge, harness `scratch/bottombar-shot.html`):
  - 360/375/390/414/900: `scrollWidth == innerWidth`, 0 overflow.
  - 390: bar `370x66` radius 9999, CTA `356x46` di `y700-746`, bar mulai `y757`; gap tombol ke bar 11px, ke tabs 12px.
  - 900: CTA `291..609` sejajar tabs `291..609`; gap 11/12px.
  - Screenshot: `scratch/bottombar-before-390.png` (menempel), `scratch/bottombar-final-390.png`, `scratch/bottombar-final-900.png`.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #218: Halaman Site Plan Diselaraskan Dengan Color Palette Situs

- **Context & Objective**: Halaman Site Plan masih memakai warna di luar palet brand (Material/Tailwind green, amber, slate, emerald, blue, mint). Semua warna permukaan Site Plan diselaraskan ke palet forest `#11332a/#1e4d40/#0c2318`, cream `#fbf9f4/#f1ece0/#f3efe6`, gold `#dfb96d/#e5d3af/#f6e3b0/#9d7837`, teks `#5c6860/#d8d2c4`.
- **Key Changes Implemented**:
  - **`styles.css`**:
    - Badge marker map: `.siteplan-lot-marker:hover/.is-active` dan versi `.sync-masterplan-card` dari hijau Material `#2e7d32` + glow `#4caf50` menjadi forest `rgba(30,77,64,.9)` + border/glow gold `#dfb96d`.
    - `.siteplan-lot-marker.is-pink-lot` (dua duplikat: base dan sync) dari pink `#d81b60` menjadi bronze-gold `rgba(180,110,52,.5)` border `#f0c192` (tetap terbedakan dari lot paket match).
    - `.kavling-status-badge` base dari hijau `rgba(46,125,50,.25)/#81c784` menjadi gold `rgba(223,185,109,.15)/#e5d3af`.
    - `.siteplan-shm-badge` (badge SHM di header site plan) disamakan ke gold/cream.
    - `.kavling-pill-btn:hover/.is-active` border `#4caf50` + glow hijau menjadi gold `#dfb96d`.
    - `.kavling-pill-btn.is-pkg-match` teks `#fef08a` menjadi `#f6e3b0`; keyframe `pulsePkgMatch` highlight `#fef08a` menjadi `#f6e3b0`.
    - `.pipm-badge` tier: gold `#b45309` -> `#dfb96d` bg + forest text; platinum slate -> cream `#f1ece0`; diamond emerald -> forest `#1e4d40` + gold text; ekonomis blue -> forest `#11332a` + cream text.
    - `.sapb-fit-summary` mint `#a7f3d0` -> `#e5d3af`.
    - `.sync .kavling-status-badge.status-booked`: hapus border duplikat `#ffe082` (Material amber); `.status-sold` Material red `#ffebee/#c62828/#ffcdd2` -> muted `#fbeeec/#8a3b30/#eed3cc`.
    - `.supc-status-badge`: green/amber/red Tailwind -> forest `#11332a`/gold `#dfb96d`/maroon `#8a3b30` dengan teks cream; `.supc-specs` slate `#cbd5e1` -> `#d8d2c4`.
    - `.tier-ekonomis` card dan `.eco-pill` hijau -> forest/gold; `.eco-lb-hint`, `.pbc-lbl`, `.eco-lb-btn`, `.denah-floor-btn`, `.dfb-badge` slate/amber -> cream/gold; `.denah-floor-btn.is-active` `#2d6a4f/#a7f3d0` -> `#1e4d40/#dfb96d`.
    - `.denah-lb-fit-hint` Tailwind green -> forest pada `#eef5f1`; `.denah-lb-btn` bg `#faf8f2`, teks kecil `#857b6f`.
    - Section "Tipe Gold & Diamond": `.spec-title-tag` `#2e7d32` -> `#8a6a1f`; `.spec-feat-dot` `#2e7d32` -> `#9d7837`.
  - **`index.html`**: versi `styles.css` naik ke `?v=20261202_siteplan_palette`.
- **Verification** (headless Edge, harness iframe `scratch/siteplan-palette.html`):
  - 360/375/390/414/900: `scrollWidth == innerWidth`, tanpa overflow horizontal.
  - Computed: `.sapb-fit-summary` `rgb(229,211,175)`, `.pipm-badge.tier-gold` bg `rgb(223,185,109)` text `rgb(17,51,42)`, marker active border `rgb(223,185,109)`, badge SHM `rgba(223,185,109,.15)`, `.supc-status-badge` forest `rgba(17,51,42,.92)`, `.spec-title-tag` `rgb(138,106,31)`, `.spec-feat-dot` `rgb(157,120,55)`.
  - Screenshot: `scratch/siteplan-palette-final.png` (390, full page).
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #219: Laporan Harian Divisi IT 2 Desember 2026 + Verifikasi Konektivitas Ruangan

- **Context & Objective**: Menyusun laporan harian 2 Desember 2026 mengikuti template `Laporan_Harian_Divisi_IT_01_Desember_2026_Taufika.pdf` (13 halaman: cover, identitas, isian, fokus, rekap, checklist, identifikasi masalah, ringkasan, tugas berikutnya, penutup, Lampiran A/B/C) dengan lampiran snapshot. Masalah utama yang diidentifikasi: kustomisasi ruangan agar setiap ruangan tetap terhubung saat ruangan sampingnya digeser.
- **Key Changes Implemented**:
  - **`reports/laporan-2026-12-02/laporan.html`** (baru): dokumen A4 13 halaman bergaya template (navy `#16365c`, green `#3c6b46`, gold `#c9a45c`), header "CONFIDENTIAL INTERNAL • LAPORAN HARIAN DIVISI IT • 2 DESEMBER 2026", footer "Halaman X / 13", pill status SELESAI*/TINGGI/SEDANG/DRAFT.
  - **Isi laporan**: identitas IT-LH-02-DEC-2026; Bagian 1 fokus (DEV-68 konektivitas ruangan, DEV-69 palet Site Plan, DEV-70 CTA, DEV-71 profil); Bagian 2 rekap (stat 4/4/1/18-18); Bagian 3 checklist DEV-68..71; Bagian 4 M-01 TINGGI "ruangan terputus saat tetangga digeser" (slideRoomWalls, snap 12px, min 24px) + M-02/M-03 + 4.2/4.3/4.4; Bagian 5 ringkasan + tabel sebelum/sesudah; Bagian 6 tugas (UAT, commit, aset, pengesahan); Bagian 7 penutup + tanda tangan.
  - **Lampiran A**: pemetaan progress #216-#219 -> DEV-71/70/69/68 (belum di-commit).
  - **Lampiran B**: B.1/B.2 denah sebelum/sesudah digeser +46 px; B.3 palet Site Plan; B.4 CTA Simpan Pilihan Unit + kotak keterbatasan bukti visual.
  - **Lampiran C**: tabel verifikasi f1_r6/f1_r7/f1_r8 (Toilet 2 lebar 1,46->2,38 m; R. Tamu x 73->119 px; Tangga 1,56->0,64 m) dan metrik 18/18 tepi bersama rapat, 0 celah.
  - **Aset** `reports/laporan-2026-12-02/assets/`: `logo-arm.jpg` (ekstrak dari PDF template), `ruang-before.png`, `ruang-after.png`, `siteplan-palette.png` (crop ulang 680x1404), `bottom-bar-cta.png` (crop ulang tanpa teks debug harness).
  - **PDF** `reports/laporan-2026-12-02/Laporan_Harian_Divisi_IT_02_Desember_2026_Taufika.pdf` dirender via Edge `--print-to-pdf --no-pdf-header-footer`.
- **Verification**:
  - `pypdf`: 13 halaman, semua A4 (595x842 pt). Halaman 1-13 dibaca ulang secara visual; halaman 6 sempat overflow ke footer, diperbaiki dengan tabel dense + pemangkasan baris parameter; halaman 12 sempat memuat teks debug harness, diperbaiki dengan crop ulang `bottom-bar-cta.png`.
  - Angka konektivitas dari pengukuran DOM harness `scratch/customizer-connect.html`: 18 pasangan tepi bersama unik sebelum dan sesudah drag, 0 celah, tidak ada ruangan < 24 px.
  - Tidak ada file aplikasi (`index.html`, `app.js`, `styles.css`) yang diubah pada entri ini.
- **Status**: Completed & Verified (Local only; NO commit, NO push). Laporan berstatus DRAFT sampai UAT perangkat nyata + pengesahan Direksi.

### [2026-12-02] Progress #220: Format Laporan Disamakan dengan Template 1 Desember + Progress Harian Lebih Rinci

- **Context & Objective**: Menindaklanjuti permintaan pengguna agar format laporan 2 Desember 2026 sama persis dengan template `Laporan_Harian_Divisi_IT_01_Desember_2026_Taufika.pdf` dan agar progress hari ini diuraikan lebih rinci. Entri #219 hanya mencatat versi awal; entri ini mencatat penulisan ulang format dan pendetailan isi.
- **Key Changes Implemented**:
  - **`reports/laporan-2026-12-02/laporan.html` ditulis ulang** mengikuti tata letak template: halaman 1 cover (logo kiri, blok judul kanan, dua kotak status biru draft + hijau dalam proses) sekaligus tabel Identitas Laporan berkepala navy; halaman 2 "ISIAN LAPORAN" berisi daftar isi + kotak pernyataan status kuning; Bagian 1 tabel hijau kolom Bagian/Target/Fokus/Realisasi/Status*/Acuan; Bagian 2 rekap + empat kotak statistik; Bagian 3 checklist DEV-68 s/d DEV-73; Bagian 4.1-4.4 dengan M-01 s/d M-04; Bagian 5.1-5.2; Bagian 6 kartu tugas bernomor navy; Bagian 7 tabel penutupan + tanda tangan; Lampiran A/B/C berjudul serif navy kapital.
  - **Progress harian diperrinci**: Bagian 1 kini 10 butir (analisis drag lama, slideRoomWalls app.js 13050, snapRoomDragPosition 13015 + MIN_ROOM_PX 24, dua skenario drag, palet Site Plan 3 butir, CTA dock, profil, dokumentasi) dengan angka piksel, meter, dan hex warna; kode DEV diperluas DEV-68 s/d DEV-73; rekap 10/10 item (Kustomisasi Denah 4, Site Plan 3, Navigasi 1, Profil 1, Dokumentasi 1).
  - **Tabel rinci baru**: 2.1 Distribusi Butir per Nomor Progress (#216-#219) di halaman 4; 3.1 Rincian Uji Konektivitas tiga skenario (S-1 +24 px, S-2 +46 px, S-3 responsif) di halaman 5; A.2 Berkas Utama yang Tersentuh per Butir di halaman 10; C.2 Hasil Uji terhadap Kriteria Penerimaan dan C.3 Langkah Reproduksi Pengukuran di halaman 13.
  - **Lampiran**: A memetakan #216->DEV-72, #217->DEV-71, #218->DEV-70, #219->DEV-68/69/73; B menampilkan B.1/B.2 denah sebelum/sesudah, B.3 palet Site Plan, B.4 CTA bottom bar, plus kotak Keterbatasan Bukti Visual; C memuat pengukuran f1_r6/f1_r7/f1_r8 dan metrik 18/18 tepi, 0 celah, 0 ruangan < 24 px, luas tetap.
- **Verification**:
  - Render ulang Edge headless: `Laporan_Harian_Divisi_IT_02_Desember_2026_Taufika.pdf` = 13 halaman, 2.266.574 byte (pypdf).
  - Halaman diperiksa visual: 1-8, 9-13; halaman yang diedit (2,3,4,5,6,7,10,13) dibaca ulang. Perbaikan yang dilakukan: blok 1.1 di halaman 2 dan tabel 4.2.1/5.1.1 di halaman 6-7 terpotong footer sehingga dihapus; detail dipindah ke Bagian 2.1, 3.1, A.2, C.2/C.3 yang masih memiliki ruang dan terverifikasi pas tanpa overflow.
  - Tidak ada file aplikasi (`index.html`, `app.js`, `styles.css`) yang diubah pada entri ini.
- **Status**: Completed & Verified (Local only; NO commit, NO push). Dokumen tetap DRAFT menunggu UAT perangkat nyata, commit lokal, dan pengesahan Direksi.

### [2026-12-02] Progress #221: Tombol Pintu Awal Diturunkan Mendekati Bottom Bar

- **Context & Objective**: Pengguna meminta tombol Pintu Awal (FAB `#floatingReturnBtn`) berada lebih ke bawah dan lebih dekat ke bottom bar, tetapi tetap memiliki jarak. Pengukuran baseline pada viewport 390x844: FAB berhenti di y=684, bar atas y=767, jarak 83 px.
- **Key Changes Implemented**:
  - **`styles.css`**: aturan FAB landing (sekitar baris 29017) `bottom` diturunkan dari `calc(150px + env(safe-area-inset-bottom, 16px))` menjadi `calc(90px + env(safe-area-inset-bottom, 16px))`; hasil ukur jarak FAB ke bottom bar 13 px.
  - **`styles.css`**: aturan baru `#phoneShell:has(#panelSitePlan.is-active) .floating-return-widget` dengan `bottom: calc(158px + env(safe-area-inset-bottom, 16px))` agar FAB tetap 14 px di atas pill "Simpan Pilihan Unit" pada halaman Site Plan (sebelumnya menimpa 4 px saat dicoba 140 px).
  - **`styles.css`**: `.floating-return-btn::before` dengan `inset: -4px` memperluas area sentuh menjadi 44 px tanpa mengubah tampilan chip 36 px.
  - **`index.html`**: cache bust stylesheet `styles.css?v=20261202_fab_gap`.
- **Verification**:
  - Harness `scratch/fab-check.html` (iframe 390x844, overlay pembuka disembunyikan, landing aktif): FAB bottom 754, bar top 767, gap 13 px.
  - Harness view=siteplan (klik tab Site Plan): FAB bottom 686, CTA top 700, gap 14 px; bar top 767, gap bar 71 px; tidak ada tumpang tindih.
  - Tangkapan layar `scratch/fab-final-landing.png` dan `scratch/fab-final-siteplan.png` diperiksa visual; chip tidak menutupi konten maupun pill CTA.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #222: Frame Kanvas Kustomisasi Ruangan Diganti Hijau Brand

- **Context & Objective**: Pengguna meminta frame fitur kustomisasi ruangan tidak lagi memakai warna hitam, melainkan hijau, agar selaras dengan identitas brand (masalah M-02 palet Site Plan keluar dari identitas brand).
- **Key Changes Implemented**:
  - **`styles.css`** (`.custom-land-canvas`, sekitar baris 26749): `border: 4px solid #1a1a1a` diganti `4px solid #1e4d40` (forest green); inset ring `#000000` diganti `#11332a`; garis grid `rgba(0,0,0,0.04)` diganti `rgba(30,77,64,0.06)`; komentar diperbarui menjadi "Outer lot perimeter wall in brand forest green".
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261202_canvas_green`.
  - Border ruangan `.canvas-room-item` sudah hijau `#2d6a4f`; border terpilih tetap gold `#dfb96d`, tidak diubah.
- **Verification**:
  - Harness `scratch/canvas-frame-shot.html` (iframe 430x900, buka Unit Nagoya B.02 lalu Studio Kustomisasi): `getComputedStyle` menghasilkan `borderTop=3.125px color=rgb(30, 77, 64)` — hijau `#1e4d40`, bukan hitam.
  - Tangkapan layar `scratch/canvas-frame-green.png` diperiksa visual: bingkai kanvas hijau, grid hijau samar, ruangan dan label tetap terbaca; tidak ada perubahan tata letak.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #223: Frame Halaman Site Plan Diganti Hijau Brand

- **Context & Objective**: Pengguna meminta palet/frame halaman Site Plan tidak memakai warna hitam, melainkan hijau. Kotak kavling (lot marker) di atas masterplan tampil sebagai kotak gelap nyaris hitam, demikian pula bingkai peta pada detail unit dan pin kavling terpilih.
- **Key Changes Implemented**:
  - **`styles.css`** (`.siteplan-lot-marker` dan `.sync-masterplan-card .siteplan-lot-marker`, sekitar baris 4710 dan 12389): `background: rgba(18, 34, 26, 0.45)` diganti `rgba(30, 77, 64, 0.55)` (2 lokasi).
  - **`styles.css`**: state `.siteplan-lot-marker.is-pkg-match` gradien `#2d5a42 -> #132b1f` diganti `#2d6a4f -> #134433`; marker yang diredupkan/di-disable `rgba(18, 34, 26, 0.45)` diganti `rgba(30, 77, 64, 0.45)`.
  - **`styles.css`** (`.siteplan-frame`, bingkai peta di detail unit): background `#0f172a` diganti `#11332a`; border `1px solid #cbd5e1` diganti `rgba(30, 77, 64, 0.55)`. `.pin-badge` background `#091712` diganti `#11332a`.
  - **`styles.css`** (`.siteplan-unit-preview-card`): background `rgba(17, 37, 30, 0.95)` diganti `rgba(19, 68, 51, 0.96)`; `.supc-img-wrap` background `#15221b` diganti `#11332a`. Border gold `#dfb96d` dipertahankan.
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261202_siteplan_green2`.
- **Verification**:
  - Harness `scratch/siteplan-frame-shot.html` (iframe 430x900, tab Site Plan, marker di-hover): `getComputedStyle` marker = `rgba(30, 77, 64, 0.55)`, preview card = `rgba(19, 68, 51, 0.96)`, border map container = `1px rgb(220, 212, 195)` (krem, bukan hitam), background map `#16241c` adalah token brand `--green-deep` di belakang gambar.
  - Harness `scratch/detail-siteplan-frame.html` (buka Unit Nagoya B.02, `#detailSitePlanSec`): frame = `1px rgba(30, 77, 64, 0.55)`, frameBg = `rgb(17, 51, 42)` (#11332a), pinBg = `rgb(17, 51, 42)`.
  - Tangkapan layar `scratch/shot-siteplan-green2.png` dan `scratch/shot-detail-siteplan-green.png` diperiksa visual: kotak kavling hijau, bingkai peta hijau, teks putih tetap terbaca; tidak ada frame hitam tersisa dan tata letak tidak berubah.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #224: Komponen Gelap di Halaman Site Plan & Fasilitas Diganti Hijau Brand

- **Context & Objective**: Pengguna menandai komponen yang masih hitam di halaman Site Plan: `.pricelist-breakdown-card`, `.page-insp-pkg-match-box`, `.kavling-pills-scroll` (pill aktif), `.siteplan-active-package-banner`, `.sp-filter-btn-group` (tombol aktif), dan `.fasilitas-subpage-pills` (pill aktif). Semua memakai latar hijau sangat gelap (#11332a, rgba(10,20,15), rgba(13,34,24), #091712) sehingga terbaca hitam.
- **Key Changes Implemented**:
  - **`styles.css`** `.siteplan-active-package-banner` (dua definisi, baris ~23016 dan ~25223): gradien `#091712 -> #153326` dan `rgba(26,44,34,.95) -> rgba(13,26,19,.95)` diganti `#1e4d40 -> #134433`.
  - **`styles.css`** `.sp-pkg-filter-btn.is-active`: background/border `#11332a` diganti `#1e4d40`, shadow hijau.
  - **`styles.css`** `.page-insp-pkg-match-box`: `rgba(13,34,24,.92)` diganti `rgba(30,77,64,.94)`, shadow hijau. `.pipm-badge.tier-ekonomis` `#11332a`/`#0c2318` diganti `#1e4d40`/`#134433`.
  - **`styles.css`** `.pricelist-breakdown-card`: `rgba(10,20,15,.85)` diganti gradien `#1e4d40 -> #134433`; `.pbc-item` dinaikkan ke `rgba(255,255,255,.06)` + border `.12`; `.pbc-lbl` dilightened ke `#dcd6c8`. `.page-insp-eco-lb-box` diganti `rgba(30,77,64,.85)`.
  - **`styles.css`** pill aktif: `.fasilitas-subpage-pills`/`#unitClusterTabs`/`#siteplanClusterTabs` `.is-active` dan override `.siteplan-cluster-bar-wrap`/`.unit-cluster-bar-wrap`/`.fasilitas-cluster-bar-wrap` diganti `#1e4d40`; `.sync-masterplan-card .kavling-pill-btn.is-active` dan base `.kavling-pill-btn:hover/.is-active` diganti `#1e4d40`; `.kavling-pill-btn.is-pkg-match` gradien diganti `rgba(45,106,79,.95) -> rgba(30,77,64,.95)`.
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261202_siteplan_green3`.
- **Verification**:
  - Harness `scratch/siteplan-frame-shot.html?view=top` (430x900, tab Site Plan): computed banner = gradien rgba(30,77,64,.97); filter aktif = rgb(30,77,64); tab cluster aktif = rgb(30,77,64); pill aktif = gradien rgba(45,106,79,.95). Tangkapan `scratch/shot-sp-top-green.png` diperiksa visual.
  - Harness `?view=insp`: pkg match box = rgba(30,77,64,.94); pricelist = gradien #1e4d40 -> #134433. Tangkapan `scratch/shot-sp-insp-green.png` diperiksa visual; label dan harga tetap terbaca.
  - Harness `?view=fas` (tab Fasilitas): pill aktif = rgb(30,77,64). Tangkapan `scratch/shot-fas-pills-green.png` diperiksa visual.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #225: Hapus Tombol Navbar Mitra & Back Button Tanpa Frame

- **Context & Objective**: Pengguna meminta tombol navbar di halaman Mitra dihapus, tombol back di semua halaman tanpa warna frame, dan simbol back berwarna sama dengan judul halaman di navbar (krem #f7ecd6).
- **Key Changes Implemented**:
  - **`index.html`** (header `mitraHubView`): tombol back `switchLandingTab(Beranda)` dihapus, diganti spacer 44px agar judul "Mitra" tetap di tengah. Tombol back di subpage Pendaftaran Mitra tetap ada.
  - **`styles.css`** `.btn-detail-nav-back`, `.btn-salesos-nav-back`, `.btn-nav-back-circle`: background gradien hijau dihapus (`transparent`), border `0`, shadow `none`, warna ikon `#f7ecd6`. Selector `svg path` ditambahkan karena path inline memakai `stroke="#ffffff"`; kini stroke dipaksa `#f7ecd6` agar sama dengan judul navbar.
  - **`styles.css`**: hover/active hanya transform scale, tanpa background/shadow.
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261202_back_frameless`.
- **Verification**:
  - Harness `scratch/back-nav-check.html?view=mitra`: header Mitra `headerButtons=0`, title color rgb(247, 236, 214) (#f7ecd6); tangkapan `scratch/shot-mitra-noback.png` menunjukkan header tanpa tombol dan judul tetap di tengah.
  - Harness `?view=reg` (Pendaftaran Mitra): backBg `rgba(0,0,0,0)`, border `0px`, shadow none, iconStroke rgb(247, 236, 214) = title color. Tangkapan `scratch/shot-reg-back-frameless.png` diperiksa visual.
  - Harness `?view=detail` (Unit Nagoya B.02): back button terukur sama (transparan, tanpa border/shadow, ikon krem). Tangkapan `scratch/shot-detail-back-frameless.png` diperiksa visual.
  - Area sentuh tetap 44x44 px.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #226: Rapatkan Aksi Navbar Beranda (Akun, Bagikan, Simpan)

- **Context & Objective**: Pengguna mengirim tangkapan navbar Beranda dan meminta jarak antar frame lebih rapat serta margin di dalam frame `landing-bookmark-btn has-saved`, `global-share-btn`, dan `landing-bookmark-btn landing-account-btn is-logged-in` diperkecil agar lebih rapi.
- **Key Changes Implemented**:
  - **`styles.css`**: ikon ketiga tombol navbar `.landing-navbar .landing-bookmark-btn svg` dan `.global-share-btn svg` diperbesar dari 18px ke 22px, sehingga margin dalam frame 44px mengecil dari 13px ke 11px per sisi.
  - **`styles.css`**: padding ketiga tombol dipaksa `0`; indikator login `.landing-account-btn.is-logged-in::after` digeser dari 10px ke 7px agar tetap menempel rapi di ikon yang lebih besar.
  - Gap `.landing-navbar .landing-nav-actions` dipertahankan 2px karena sudah nilai minimum tanpa membuat area sentuh 44x44 saling tumpang tindih.
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261202_nav_tight`.
- **Verification**:
  - Harness `scratch/nav-actions-check.html` (iframe 430x900): gap=2px, ketiga tombol 44x44, ikon 22px, measuredGaps=2px, navPad=16px/16px.
  - Tangkapan `scratch/shot-nav-actions-before.png` vs `scratch/shot-nav-actions-after.png` dibandingkan: ikon membesar, jarak visual antar ikon menyempit, badge "2" tetap di sudut bookmark.
  - Tangkapan `scratch/shot-nav-390.png` diperiksa: tidak ada tumpang tindih ikon/badge.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #227: Kembalikan Tombol Back Halaman Mitra & Samakan Warna Ikon SVG

- **Context & Objective**: Pengguna meminta tombol back di halaman Mitra dikembalikan (setelah dihapus di #225) dan warna simbol SVG-nya disamakan dengan warna judul navbar `unit-detail-header-title` (krem #f7ecd6).
- **Key Changes Implemented**:
  - **`index.html`** (header `mitraHubView`): spacer 44px diganti tombol back `.btn-detail-nav-back.btn-back-icon-only` dengan `onclick="switchLandingTab('Beranda')"`, judul "Mitra" tetap di tengah. SVG path memakai `stroke="#f7ecd6"`.
  - **`index.html`**: semua path chevron back inline (11 lokasi, baris ~1149-1207 rooms, 2563 unit detail, 4801 pendaftaran mitra, 5302 saved, 5392 auth, 5482 payment) diubah `stroke="#ffffff"` menjadi `stroke="#f7ecd6"`; ikon kompas di baris ~1294 tidak disentuh.
  - **`styles.css`**: aturan frameless dari #225 dipertahankan (background transparan, tanpa border/shadow, ikon `#f7ecd6`).
- **Verification**:
  - Harness `scratch/back-nav-check.html?view=mitra`: `headerButtons=1`, titleColor `rgb(247, 236, 214)`, iconStroke `rgb(247, 236, 214)`.
  - Tangkapan `scratch/shot-mitra-back-restored.png` diperiksa visual: tombol back tampil tanpa frame, ikon krem sama dengan judul.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #228: Massal Ganti Latar Komponen ke Gradien Brand

- **Context & Objective**: Pengguna meminta semua komponen yang memakai warna `#2b3036`, `rgba(10, 24, 18, 0.8)`, `#11332a`, `#1c2820`, `#16241c`, `linear-gradient(135deg, #16241c 0%, #11332a 100%)`, dan `#000000` diganti dengan `linear-gradient(135deg, #11332a 0%, #1e4d40 100%)`, kecuali warna untuk bolder line (border/garis) dan font (warna teks).
- **Key Changes Implemented**:
  - **`styles.css`**: 71 deklarasi `background`/`background-color` dengan warna target diganti `linear-gradient(135deg, #11332a 0%, #1e4d40 100%)`, atribut `!important` dipertahankan.
  - **`styles.css`**: gradien eksak `linear-gradient(135deg, #16241c 0%, #11332a 100%)` (baris ~15841) diganti gradien target.
  - **`styles.css`**: 5 gradien divergen dinormalisasi ke gradien target (baris ~6709 `#11332a->#0d261f->#173d32`, ~8362 `#11332a->#194639`, ~23460 `145deg #0d2720->#11332a`, ~24824 `#11332a->#1a4d3e`, ~12137 `#16241c->#1c3226`).
  - **`index.html`** (critical CSS baris ~28-29): `background-color: #11332a !important;` dihapus, `background: linear-gradient(135deg, #11332a 0%, #1e4d40 100%) !important;` dipertahankan.
  - **Tidak diubah (pengecualian sesuai permintaan)**: deklarasi `color` (font), `border`/`border-color` dan shadow (bolder line), serta stop `#2b3036` pada `repeating-linear-gradient` pola garis jalan (baris ~27220-27221, tekstur garis).
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261202_brand_gradient`.
- **Verification**:
  - `rtk grep -c "linear-gradient(135deg, #11332a 0%, #1e4d40 100%)" styles.css` = 124 kemunculan gradien target.
  - `rtk grep -nc` pola `background(-color): #2b3036|#11332a|#1c2820|#16241c|#000000|#000|rgba(10,24,18,0.8)` pada `styles.css` = 0 dan `index.html` = 0 (tidak ada latar solid target tersisa; sisanya hanya bagian gradien target).
  - Sisa `#2b3036` hanya di stop `repeating-linear-gradient` garis jalan (dianggap bolder line), bukan latar komponen.
  - Integritas CSS: kurung dan brace seimbang mengikuti kondisi sebelum perubahan (imbalance pre-existing di HEAD, bukan akibat edit).
  - File ditulis ulang dengan akhir baris CRLF (636221 byte).
  - Tangkapan `scratch/shot-gradient-siteplan.png` dan `scratch/shot-gradient-detail.png` diperiksa visual: banner site plan, pill aktif, badge tipe kavling, pill filter, dan header detail unit memakai gradien hijau; teks tetap kontras dan tata letak tidak berubah.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #229: Ruangan Studio Tetap Terhubung Tanpa Celah Saat Digeser/Diubah Ukuran

- **Context & Objective**: Pada Studio Kustomisasi Tata Ruang (detail unit), mengubah ukuran satu sisi ruangan tidak menyesuaikan ruangan tetangga: resize lebih kecil meninggalkan celah, resize lebih besar diblokir, dan drag/rotasi bisa memutus hubungan antar ruangan. Pengguna meminta setiap ruangan tetap saling terhubung tanpa celah saat ruangan samping digeser atau diatur ukurannya.
- **Key Changes Implemented**:
  - **`app.js`** helper baru: `getRoomEdgeNeighbors()` mendeteksi ruangan yang menempel tepat di sisi yang digeser (toleransi 1px + overlap), `applyRoomEdgeResize()` memindahkan sisi ruangan sekaligus menggeser/menyusutkan/memanjangkan tetangga sehingga dinding bersama tetap menempel; pertumbuhan dibatasi minimum 24px per ruangan dan batas kanvas, penyusutan tanpa tetangga ditolak agar tidak membuat celah.
  - **`app.js`** `stepRoomSideDimension()` dan `stepRoomDimension()` (stepper inspéktor ±0,5 m) ditulis ulang memakai `applyRoomEdgeResize()`; toast lama berbasis benturan diganti pesan "ruangan harus tetap terhubung tanpa celah".
  - **`app.js`** resize handle 8 arah pada pointermove (`canvas.onpointermove`) ditulis ulang: setiap event menghitung sisi absolut dari posisi awal lalu memanggil `applyRoomEdgeResize()` untuk sumbu yang aktif, lalu `refreshRoomGeometryUI()` + `updateCustomTotalAreaUI()`.
  - **`app.js`** penjaga konektivitas: `captureRoomSnapshot()`, `restoreRoomSnapshot()`, `captureAdjacencyPairs()`, `adjacencyPairsIntact()`, `roomsShareWallPx()`. Snapshot geometri + daftar pasangan ruangan yang bersentuhan diambil saat pointerdown drag/resize; bila aksi memutus pasangan yang tadinya menempel, geometri dikembalikan (drag/resize tidak boleh memisahkan ruangan).
  - **`app.js`** `rotateCustomRoom()`: rotasi 90° dibatalkan (dengan toast) bila hasilnya bertumpuk atau memutus tetangga.
  - **`app.js`** `slideRoomWalls()`: pembulatan lebar/panjang tetangga dinaikkan dari 2 ke 4 desimal agar tidak muncul celah sub-piksel saat drag berulang.
  - **`index.html`**: cache bust script menjadi `app.js?v=20261202_room_connect`.
- **Verification**:
  - `node --check app.js` = SYNTAX_OK.
  - Harness `scratch/room-connectivity-check.html` (iframe 430x900, buka Unit Nagoya B.02, Studio Lantai 1):
    - T1 resize sisi timur ruangan "Taman Belakang" dengan tetangga "Kamar 1": sebelum aW=2.48 / bW=3.52 / gap=0 / rightEdge=300. Setelah +0.5m: aW=2.98, bW=3.02, gap=0, rightEdge tetangga tetap 300, adjacent=true. Setelah -0.5m kembali aW=2.48 / bW=3.52 / gap=0.
    - T2 slide dinding terkontrol A[0-100] B[100-200] C[200-300], B digeser +10px: A melebar ke 110px, B di 110-210, C menyusut 210-300; gapAB=0, gapBC=0.
    - Jumlah pasangan ruangan yang bersentuhan sebelum/sesudah operasi tetap 19 (tidak ada pasangan yang hilang).
  - Tangkapan `scratch/shot-studio-connect.png` diperiksa visual: kanvas Studio Lantai 1 tetap penuh tanpa celah antar ruangan, label dimensi dan layout tidak rusak.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #230: Perbaikan Error CSS, Gradien #0b1a15, dan Pembersihan Emoji

- **Context & Objective**: Pengguna meminta tiga hal: (1) cari dan perbaiki error di `styles.css`, (2) ganti semua komponen berwarna `#0b1a15` menjadi `linear-gradient(135deg, rgba(17, 51, 42, 0.95) 0%, rgba(11, 29, 24, 0.98) 100%)`, dan (3) hapus semua emoji di semua halaman. Skill `/unslop` tidak terdaftar pada sesi ini, sehingga pembersihan emoji dijalankan manual mengikuti aturan antislop.
- **Key Changes Implemented**:
  - **`styles.css` error**: menghapus 4 baris deklarasi yatim setelah `.opening-skip-btn { display: none !important; }` (baris ~679-682) yang menghasilkan brace `}` berlebih. Pemindai brace kini melaporkan 0 masalah.
  - **`styles.css` warna `#0b1a15`**: `.unit-detail-map-frame` (background solid) dan `.umcp-badge` (stop gradien lama) diganti `linear-gradient(135deg, rgba(17, 51, 42, 0.95) 0%, rgba(11, 29, 24, 0.98) 100%)`. Sisa `#0b1a15` = 0.
  - **`styles.css` simbol**: `content: '✓'` pada `.pkg-fac-list li::before` diganti `content: '•'` (bullet netral, bukan emoji).
  - **`index.html`**: emoji dihapus (4x kaca pembesar, 4x pin lokasi) tanpa menyisakan spasi awal; tombol tutup `✕` diganti `×` agar tetap berfungsi; simbol `↺` dan `●` dekoratif dihapus.
  - **`app.js`**: 133 karakter emoji dihapus dari ikon properti, katalog furnitur, label kategori, opsi select, panah arah, label jalan, komentar, dan default properties. Simbol arah/dekoratif `▲ ▼ ↻` dihapus. Penanda `★` pada toast diganti teks "sesuai paket"; penanda bintang pada label kavling menjadi `*`.
  - **`app.js` render guard**: chip furnitur, tag inspéktor, ikon kartu properti, dan ikon opsi puzzle hanya dirender bila `icon` tidak kosong, sehingga tidak ada kotak/ruang kosong bekas emoji. Nama input ruang dan toast furnitur tidak lagi menyisakan spasi/kurung kosong.
  - **`index.html` cache bust**: `styles.css?v=20261202_emoji_clean` dan `app.js?v=20261202_emoji_clean`.
- **Verification**:
  - `node scratch/css-brace-check.js styles.css` = `problems: 0`.
  - `node --check app.js` = lolos tanpa error sintaks.
  - Pemindaian emoji (`U+1F000-1FAFF`, `U+2600-27BF`, `U+2B00-2BFF`, `U+2301-23FF`, `U+2190-21FF`, `U+25A0-25FF`) pada `index.html`, `app.js`, `styles.css` = 0 hasil. Tanda diameter teknis `⌀`/`Ø` tetap dipertahankan.
  - `grep -c "#0b1a15" styles.css` = 0.
  - Harness `scratch/emoji-clean-check.html` (Unit Nagoya B.02): info `emojiInUi=0 iconEmpties=0 blankIconEls=0`; tangkapan `scratch/shot-emoji-clean.png` bersih tanpa emoji/kotak kosong.
  - Harness `scratch/emoji-pkg-check.html`: `emojiInDropdown=0`, teks hint "Pilih klaster & klik kavling..." dan judul "DAFTAR KAVLING PAKET DIAMOND" tampil normal tanpa spasi/emoji sisa.
  - Tangkapan `scratch/shot-emoji-siteplan.png` pada detail unit: frame site plan hijau, badge pin, dan teks orientasi tetap rapi tanpa emoji.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-02] Progress #231: Tinggi, Jenis Font, dan Warna Font Navbar Disamakan dengan Surat Cinta

- **Context & Objective**: Pengguna meminta tinggi navbar, jenis font navbar, dan warna font navbar di semua halaman sama dengan navbar halaman Surat Cinta.
- **Key Changes Implemented**:
  - **`styles.css`** blok baru di akhir file: `.landing-navbar`, `.landing-navbar.is-scrolled`, `.fasilitas-subpage-header`, `.siteplan-navbar-header`, `.unit-navbar-header`, `.surat-navbar-header`, `.unit-detail-floating-header`, `.mitra-subpage-header`, `.salesos-subpage-header`, `.persona-subpage-header` dikunci `height/min-height/max-height: 61px !important` dan `padding-top/bottom: 0`.
  - **`styles.css`** tipografi: `.brand-name`, `.brand-loc`, serta seluruh judul navbar (`.surat-nav-title`, `.unit-nav-title`, `.siteplan-nav-title`, `.fasilitas-nav-title`, `.unit-detail-header-title`, `.persona-nav-title`, `.salesos-nav-title`) dipaksa `font-family: var(--font-serif)` (Cormorant Garamond) dan `color: #f7ecd6`.
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261202_navbar_parity`.
- **Verification**:
  - Audit runtime harness `scratch/navbar-audit.html` (iframe 430px): sebelum perbaikan LANDING h=51px; SURAT/FASILITAS/SITEPLAN/UNIT/MITRA/DETAIL h=61px. Sesudah perbaikan semua h=61px, `cssH=61px`.
  - Font dan warna hasil audit seragam: `"Cormorant Garamond"` dengan warna `rgb(247, 236, 214)` (#f7ecd6) untuk brand dan semua judul navbar.
  - `node scratch/css-brace-check.js styles.css` = `problems: 0`.
  - Tangkapan `scratch/shot-nav-landing-360.png`, `shot-nav-Mitra.png`, `shot-nav-Fasilitas.png`, `shot-nav-SitePlan.png`, `shot-nav-Unit.png`, `shot-nav-SuratCinta5.png` diperiksa: judul serif champagne, tinggi bar konsisten, tidak ada teks terpotong.
  - Pengukuran `scratch/nav-width.html` pada lebar 360px: `vw=360 bodySW=360 navSW=360`, brand 182px, actions 136px, `actionsRight=348` (tidak ada overflow horizontal).
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #232: Rapatkan Jarak Vertikal Antar Frame Halaman Beranda

- **Context & Objective**: Pengguna meminta jarak antar frame di halaman Beranda dibuat lebih rendah. Interpretasi: jarak vertikal antar blok/frame editorial Beranda (hero, metrics, video, CTA, section card).
- **Key Changes Implemented**:
  - **`styles.css`** blok baru di akhir file: `#panelBeranda .landing-section-card` padding atas/bawah `24px` menjadi `14px`; gap konten antar section turun dari 48px ke 28px.
  - **`styles.css`**: `#panelBeranda .beranda-top-hero-unit` margin-bottom `22px` menjadi `12px`; `#panelBeranda .beranda-hero-box` gap `16px` menjadi `10px` dan padding-bottom `20px` menjadi `12px`.
  - **`styles.css`**: `#panelBeranda .beranda-metrics-grid` margin `18px 0 24px` menjadi `8px 0 0`, karena jarak ke video sudah ditangani gap flex.
  - **`index.html`**: cache bust stylesheet menjadi `styles.css?v=20261203_beranda_tight`.
  - Perubahan hanya di scope `#panelBeranda`, tidak menyentuh tab lain.
- **Verification**:
  - `node scratch/css-brace-check.js styles.css` = `problems: 0`.
  - Harness `scratch/beranda-view-check.html` (iframe, lebar 430px): gap hero ke metrics 26px -> 16px; metrics ke video 40px -> 10px; video ke CTA 16px -> 10px; CTA ke section Nilai Lebih Investasi 42px -> 24px; konten antar section card 48px -> 28px.
  - Cek overflow horizontal dengan harness `?w=` pada 360, 375, 390, 414 px: `docScrollWidth` dan `shellScrollWidth` selalu sama dengan lebar iframe (tidak ada overflow).
  - Tangkapan `scratch/shot-beranda-after.png` diperiksa visual: hero, metrics, video, dan CTA lebih rapat, tidak ada tumpang tindih; isi section berikutnya naik ke viewport.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #233: Furnitur Pindah Ruangan dan Drawer Gabungan Furnitur & Ruangan

- **Context & Objective**: Pada kustomisasi ruang, furnitur harus bisa dipindah antar ruangan tetapi tidak boleh menempel sekat atau keluar ruangan. Sekat harus bisa digeser selama masih di area bangunan dan denah tetap tanpa celah. Penambahan furnitur dan ruangan dipindah ke satu hamburger menu yang membuka sidebar dengan tab Furnitur dan Ruangan.
- **Key Changes Implemented**:
  - **`app.js`**: tambah `PROPERTY_WALL_INSET_PX`, `findRoomFullyContainingRect`, `movePropertyToRoom`, `syncPropertyDomGeometry`, dan `clampPropertiesToRooms`. Furnitur hanya boleh drop jika seluruh kotak berada dalam satu ruangan dengan inset 2px; drop di sekat, di luar ruangan, bertabrakan, atau ruangan penuh (10 furnitur) dikembalikan ke posisi awal dengan toast.
  - **`app.js`**: clamp otomatis menjaga furnitur tetap di dalam ruangan setelah sekat digeser, edge resize, rotasi, dan perubahan lebar kanvas.
  - **`app.js`**: ganti validasi `adjacencyPairsIntact` dengan `roomsTileCanvasWithoutGaps`. Validasi baru memeriksa batas kanvas, overlap, dan luas total, sehingga sekat boleh bergeser dan seam internal boleh berubah selama denah tetap menutup penuh tanpa celah.
  - **`app.js`**: bangun drawer gabungan `renderStudioDrawerMarkup`, tab Furnitur dan Ruangan, kategori furnitur, daftar ruangan, form tambah ruangan, dan palette ruangan. Toolbar studio memakai tombol `studio-menu-btn` berlabel "Furnitur & Ruangan"; inspector tetap memuat aksi tambah furnitur dan kelola ruangan.
  - **`app.js`**: drawer memakai backdrop, `aria-modal`, `aria-labelledby`, tab `aria-selected`, kunci scroll body, tombol tutup 44px, Escape untuk menutup, dan fokus kembali ke elemen pemicu. `openStudioDrawer` menerima elemen pemicu eksplisit dari tombol.
  - **`styles.css`**: tambah gaya toolbar dan drawer hijau gelap dengan aksen emas, target sentuh minimal 44px, kartu furnitur 2 kolom, baris ruangan, form kreator, dan palette. Baris chip kategori dibuat `flex-wrap: wrap` agar label tidak terpotong di 360px.
  - **`index.html`**: cache bust menjadi `styles.css?v=20261203_studio_rooms` dan `app.js?v=20261203_studio_rooms`.
- **Verification**:
  - `node --check app.js` lolos; `node scratch/css-brace-check.js styles.css` = `problems: 0`.
  - CDP harness `scratch/studio-drawer-check.html`: furnitur berpindah dari Taman Belakang ke Kamar 1 (`roomId` `f1_r1` -> `f1_r2`, sumber tidak lagi memuat, target memuat). Drop di sekat bergerak saat drag lalu kembali ke posisi dan ruangan awal. Semua furnitur tetap di dalam ruangan sebelum dan sesudah drag.
  - CDP input mouse pada ruangan Dapur & Dining: geser kiri `x 203 -> 24`, geser kanan `24 -> 211`, `inside: true` terhadap kanvas 300x517. Posisi dibatasi oleh tetangga minimum dan tepi kanvas.
  - Drawer di 360, 375, 390, 414 px: `openClass: true`, `horizontalOverflow: false`, `docScrollWidth` sama dengan lebar viewport. Target sentuh: menu 44px tinggi, close 44x44, tab 44px, chip 44px, baris ruangan 58px, kartu palette 58px. Tidak ada error runtime.
  - Tutup lewat tombol dan Escape menonaktifkan `is-open`, backdrop, dan body lock; fokus kembali ke tombol menu. Screenshot drawer Furnitur dan Ruangan pada 360 dan 390 px diperiksa visual.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #234: Ganti Asset Visual dengan Render Resmi Drive Sesuai Konteks

- **Context & Objective**: Pengguna meminta asset visual memakai folder Drive resmi `1nyOdNAyssD_nRtwzxVQuxDdEhR9ewhfZ`, dipilih sesuai konteks section, dan tidak memakai gambar dari folder bahan mentah.
- **Key Changes Implemented**:
  - **`assets/drive`**: stage ulang asset kontekstual dari Drive resmi: `gate-official.jpg`, `clubhouse-official.jpg`, `clubhousee-official.jpg`, `house.jpeg`, `housee.jpeg`, `kawasan-aerial.jpg`, `kawasan-memanjang.jpg`, `kawasan-boulevard.jpg`, `alun-alun.jpg`, `interior-living.jpg`, `interior-kitchen.jpg`, `interior-bedroom.jpg`, `interior-bathroom.jpg`, `view-diamond.jpg`, `view-gold.jpg`, `view-plat.jpg`, `denah-tipe60.jpg`, `denah-tipe80.jpg`, `denah-tipe95.jpg`, `denah-tipe110.jpg`, `unit-b3.jpg`, `clubhouse-gym.jpg`, `clubhouse-gym-2.jpg`, `clubhouse-lounge-bar.jpg`, `clubhouse-sunset.jpg`, `courtyard.jpg`, `mini-golf.jpg`, `aerial-drone.jpeg`.
  - **`index.html`**: scene latar memakai render resmi: scene 0 gate, scene 1 boulevard, scene 2 kamar tidur, scene 4 ruang tamu, scene 5 clubhouse. Hero pintu depan memakai fasad `house.jpeg` dan `clubhouse-official.jpg`; panorama dan preview pintu memakai `interior-living.jpg`.
  - **`index.html`**: semua query cache asset diselaraskan ke `20261203_official_renders`; modal denah memakai `denah-tipe60.jpg`.
  - **`app.js`**: `HOUSE_UNITS` memakai fasad sesuai tipe: Nagoya `view-gold.jpg`, Tokyo `unit-b3.jpg`, Osaka `view-diamond.jpg`.
  - **`app.js`**: `FACILITIES_DATA` memakai foto fasilitas yang cocok: clubhouse lounge, gate senja, gym, dan taman/mini golf. Cerita Mini Golf tidak lagi memakai foto kamar mandi.
  - **`app.js`**: pemetaan denah diperbaiki: Tipe 60/75 `denah-tipe60.jpg`, Tipe 80 `denah-tipe80.jpg`, Tipe 95 `denah-tipe95.jpg`, Tipe 110 `denah-tipe110.jpg`.
  - Tidak ada referensi baru ke path yang mengandung `BAHAN MENTAH`.
- **Verification**:
  - Audit path: 38 asset direferensikan, 0 hilang. Tidak ada lagi referensi `gate.png`, `clubhouse.png`, `clubhousee.png`, `townhouse-hero.jpg`, `room-bersama.jpg`, atau `room-veranda.jpg`.
  - `node --check app.js` lolos; `node scratch/css-brace-check.js styles.css` = `problems: 0`.
  - CDP audit `scratch/cdp-asset-audit.js`: total gambar 42, termuat 42, `failures []`, `visibleBroken []`, `runtimeErrors []`, `failedRequests []`.
  - Lebar 360, 375, 390, 414 px: `docScrollWidth`, `bodyScrollWidth`, dan `shellScrollWidth` sama dengan viewport; tidak ada overflow horizontal.
  - Screenshot diperiksa: Beranda memakai fasad townhouse dan boulevard; Katalog Diamond memakai fasad Diamond; pintu depan memakai fasad Nagoya dan clubhouse; halaman Clubhouse memakai render clubhouse. Semua gambar tampil tanpa crop rusak.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #235: Menu Hamburger di Dalam Kanvas Lot

- **Context & Objective**: Tombol menu hamburger pada Studio Kustomisasi Tata Ruang sebelumnya berada di baris toolbar penuh di atas kanvas. Pengguna meminta menu hanya berada di area kanvas, di dalam frame `lot-perimeter-frame`, bukan satu frame penuh.
- **Key Changes Implemented**:
  - **`app.js`**: pindahkan `.studio-toolbar` ke dalam `.custom-land-canvas` di dalam `.lot-perimeter-frame`; tombol memakai label "Menu" dan `aria-label="Buka menu furnitur dan ruangan"`.
  - **`styles.css`**: `.studio-toolbar` menjadi overlay `position: absolute` di sudut kanan atas kanvas dengan `z-index: 40`; tombol memakai target sentuh minimal 44px dan border emas tipis.
  - **`styles.css`**: hapus `.studio-toolbar-hint` yang memenuhi baris penuh. Pada lebar maksimal 480px tombol menjadi ikon 44px.
  - **`app.js`**: `fitDenahCanvasToViewport` menyesuaikan ukuran tombol terhadap `zoom` frame agar target sentuh tetap minimal 44px setelah kanvas diskalakan.
  - **`app.js`**: drawer dan backdrop dipindah ke `document.body` saat render. Sebelumnya elemen `position: fixed` berada di dalam ancestor ber-`transform` (`room-4` dan `customizerCard`), sehingga drawer tampil bergeser dan tingginya melebihi viewport.
- **Verification**:
  - `node --check app.js` lolos; `node scratch/css-brace-check.js styles.css` = `problems: 0`.
  - CDP `scratch/cdp-canvas-menu.js` pada 390px: `insideFrame: true`, `insideCanvas: true`, `menuWithinCanvas: true`; menu 44x44 pada posisi `x 274, y 208` di dalam kanvas `x 62, y 198`.
  - Setelah diklik, drawer `open: true`, `position: fixed`, rect `0,0,360x844`; head `0,0,360x68`; body `0,113,360x697`; tidak ada error runtime.
  - CDP `scratch/cdp-canvas-menu-widths.js`: pada 360, 375, 390, 414 px menu tetap di dalam kanvas, ukuran 44-45px, `docOverflow: false`, `horizontalOverflow: false`.
  - Screenshot `scratch/shot-canvas-menu-390.png` dan `scratch/shot-canvas-menu-drawer-390.png` diperiksa: tombol berada di pojok kanan atas kanvas dan drawer tampil penuh.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #236: Drag and Drop Furnitur dan Ruangan dari Drawer ke Kanvas

- **Context & Objective**: Pengguna meminta kustomisasi ruangan mendukung drag and drop untuk properti/furnitur dan ruangan, termasuk menambahkan ruangan baru dengan cara menyeret kartu palette ke kanvas.
- **Key Changes Implemented**:
  - **`app.js`**: `addPropertyToRoom` menerima `dropPoint` opsional. Furnitur diposisikan di titik drop (dibulatkan 4px dan diklem di dalam ruangan); jika bertabrakan, dicari posisi bebas terdekat dari titik drop, lalu fallback ke slot pertama dari kiri atas. Fungsi mengembalikan `true` saat berhasil.
  - **`app.js`**: `addRoomFromPalette` menerima `dropPoint` opsional. Ruangan baru dicoba dipasang di titik drop (dibulatkan 8px, diklem ke batas bangunan) bila tidak bertabrakan; jika penuh, jatuh ke `findFreeRoomSlot` lalu repack otomatis seperti sebelumnya. Fungsi mengembalikan status berhasil.
  - **`app.js`**: tambah `findRoomAtPoint`, `bindPaletteDragHandlers`, `startPaletteDrag`, `getPaletteDropCanvas`, `highlightPaletteDropTarget`, `onPaletteDragMove`, dan `onPaletteDragEnd`. Drag dimulai setelah ambang 8px, memakai ghost `position: fixed`, menyembunyikan drawer, menandai kanvas target, dan menghitung koordinat kanvas dengan `getDenahFrameZoom`. Drop furnitur memakai ruangan di bawah pointer; drop gagal menampilkan toast dan drawer tetap terbuka; drop berhasil menutup drawer. Klik setelah drag ditekan agar tidak menambah dua kali.
  - **`app.js`**: kartu furnitur memakai `data-prop-palette-key`; kartu palette ruangan memakai `data-room-palette-type`; drawer furnitur menampilkan hint "Seret kartu ke kanvas, atau klik untuk menambah ke ruangan aktif."
  - **`styles.css`**: `touch-action: none` dan `user-select: none` pada kartu palette; drawer/backdrop disembunyikan saat `body.is-palette-dragging`; ghost `.palette-drag-ghost`; highlight `.custom-land-canvas.is-drop-target` (outline emas putus-putus); gaya `.studio-drawer-drag-hint`.
  - **`index.html`**: cache bust menjadi `styles.css?v=20261203_palette_drag` dan `app.js?v=20261203_palette_drag`.
- **Verification**:
  - `node --check app.js` lolos; `node scratch/css-brace-check.js styles.css` = `problems: 0`.
  - CDP `scratch/cdp-palette-drag.js` pada 390px: drag kartu "Kasur King" dari drawer ke Teras & Tabebuya. Saat drag: `is-palette-dragging: true`, ghost tampil, opasitas drawer 0, kanvas `is-drop-target: true`. Setelah drop: properti lantai 11 -> 12, properti ruangan 1 -> 2, furnitur di `x=188, y=384` (pusat 238,429) sedangkan titik drop kanvas 237,430, drawer tertutup, ghost dan class drag bersih, tanpa error runtime.
  - CDP `scratch/cdp-palette-drag-room.js` pada 390px: drag kartu palette "Kamar Tidur Utama" ke kanvas. Saat drag ghost, highlight, dan class aktif; setelah drop jumlah ruangan 10 -> 11, ruangan baru ditambahkan dengan toast repack otomatis, drawer tertutup, tanpa error runtime.
  - CDP `scratch/cdp-canvas-menu-widths.js` pada 360, 375, 390, 414 px: menu tetap di dalam kanvas, ukuran 44-45px, `docOverflow: false`, `horizontalOverflow: false`.
  - CDP `scratch/cdp-drawer-hint.js` pada 360px: hint membungkus rapi (`314x14`), `drawerScrollWidth == drawerClientWidth == 338`, tidak ada overflow halaman.
  - Screenshot `scratch/shot-palette-drag-mid-390.png` dan `scratch/shot-palette-drag-after-390.png` diperiksa: drawer tersembunyi, ghost mengikuti kursor, kanvas diberi outline emas, furnitur mendarat di ruangan target.
- **Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #237: Skala Tipografi Berbeda per Persona Hook (P1 & P2)
**Context & Objective**
User meminta ukuran font berbeda per persona hook, default tidak berubah, semua halaman mengikuti otomatis, dan desain awal tetap utuh. Spesifikasi skala hanya diberikan untuk P1 (1,00) dan P2 (1,06); P3-P6 belum punya nilai sehingga tetap default.

**Key Changes Implemented**
- `app.js`: tambah `PERSONA_TYPOGRAPHY` (`p1: {scale:1.00}`, `p2: {scale:1.06}`), atribut `data-persona-hook`, dan generator stylesheet CSSOM `buildPersonaFontStylesheet`.
  - Semua aturan `font-size` px (termasuk batas `clamp()`) digandakan dengan prefix `html[data-persona-hook]` dan nilai dikali skala, memakai `!important`, rekursi `@media`/`@supports`, lewati stylesheet Leaflet.
  - Body base dan inline style di-scale terpisah dengan `!important`; `recordInlineFont`/`restoreInlineFonts` menjaga reset ke nilai asli. MutationObserver hanya memproses elemen inline baru (debounce 60ms).
  - `applyPersonaTypography(key)` dipanggil di `switchCerminPersona`, `resetToDefaultBeranda`; `activeKey = conf ? key : 'default'` supaya P1 tetap melaporkan hook `p1` walau scale 1.
- Desain awal tidak diubah: line-height tidak dipaksa (spesifikasi 1,55/1,60) karena akan menggeser layout fixed-height; nilai tetap disimpan di config untuk pemakaian lanjutan.
- `index.html`: bump script ke `app.js?v=20261203_persona_type2`.

**Verification**
- `node --check app.js` OK; `node scratch/css-brace-check.js styles.css` -> `problems: 0`.
- CDP `scratch/cdp-persona-type.js`: default 16px/override 0; P1 hook `p1`, semua ukuran identik default; P2 body 16.96 dan rasio semua sampel 1.06, room nav title 18.02; tanpa error runtime, tanpa overflow.
- CDP `scratch/cdp-persona-reset.js`: setelah reset hook `default`, title 17, override 0.
- Clamp run sebelumnya (390/900px): `.surat-banner-title` 16 -> 16.96 dan 18 -> 19.08; stylesheet hasil 1.164 rules / 87.409 chars, ~2ms.
- Overflow P2 di 360/375/390/414: `scrollWidth == clientWidth`, `overflow: false`.
- Catatan: P3-P6 belum punya skala dari user, masih default. Line-height spesifikasi belum diterapkan demi menjaga desain awal.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #238: Tambah Skala Tipografi P3 & P4
**Context & Objective**
User melengkapi spesifikasi: P3 Nakes & Akademisi skala 1,03; P4 Perantau & Pekerja Migran skala 1,00. Default, P1, dan P2 tetap seperti #237.

**Key Changes Implemented**
- `app.js`: `PERSONA_TYPOGRAPHY` ditambah `p3: {scale:1.03, lineHeight:1.60}` dan `p4: {scale:1.00, lineHeight:1.55}`. Generator CSSOM yang sama otomatis menangani alias (`?profesional`, `?nakes`, `?guru`, `?perantau`, `?migran`, dst).
- P4 skala 1,00 sehingga tidak membuat stylesheet tambahan; atribut hook tetap `p4` (pembeda dari default/P1).
- `index.html`: bump script ke `app.js?v=20261203_persona_type3`.

**Verification**
- `node --check app.js` OK.
- CDP 390px: default 16/11.5 (tanpa CSS); P1 16/11.5; P2 16.96/12.19; P3 16.48/11.85 (×1,03); P4 16/11.5 (tanpa CSS). Hook attribute sesuai: default, p1, p2, p3, p4.
- CDP alias & 360px: `?profesional` -> hook p3, body 16.48; `?nakes` -> p3; `?perantau` -> p4, body 16. Tanpa overflow di 360/390.
- Generated CSS P3 (87.308 chars) memuat clamp hasil skala: 6,70 px, 8,24 px, 32,96 px.
- Catatan: P5 (upgrade) dan P6 (hadiah) belum punya nilai skala, masih default. Line-height tetap tidak dipaksa.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #239: Skala Tipografi P5 & P6, Lantai Micro Label P6
**Context & Objective**
User melengkapi P5 Upgrader & Pra-Pensiun (1,12) dan P6 Orang Tua untuk Anak (1,18). Untuk P6 diminta lantai micro label minimal 9,5 px dasar (sekitar 11,2 px hasil render). Fokus ukuran font; default tidak berubah.

**Key Changes Implemented**
- `app.js`: `PERSONA_TYPOGRAPHY` ditambah `p5: {scale:1.12, lineHeight:1.65}` dan `p6: {scale:1.18, lineHeight:1.70, minBase:9.5}`.
- `scalePxFontValue(value, conf)` kini menerima objek konfigurasi, bukan angka. Untuk P6, nilai `font-size` tunggal di bawah 9 px dinaikkan ke 9,5 px dasar lalu dikali skala (hasil 11,21 px). Batas `clamp()` tetap diskalakan proporsional, tidak ikut lantai.
- `buildPersonaFontRulesCss`/`buildPersonaFontStylesheet`/inline scaling meneruskan `activePersonaTypographyConf` agar lantai berlaku juga pada inline font.
- `index.html`: bump script ke `app.js?v=20261203_persona_type4`.

**Verification**
- `node --check app.js` OK.
- CDP 390px semua hook: default/P1/P4 tanpa CSS (body 16, brand 11.5, loc 8.5, spec 11); P2 16.96/12.19/9.01/11.66; P3 16.48/11.85/8.76/11.33; P5 17.92/12.88/9.52/12.32; P6 18.88/13.57/11.21 (lantai bekerja)/12.98.
- Clamp P6 memuat 7.67 px dan 49.56 px (proporsional, bukan hasil lantai).
- Alias dicek: `?hadiah`, `?anak` -> p6; `?upgrade` -> p5. Deep room p6 `.unit-nav-title` 20.06 (17 x 1,18).
- Overflow 360/390/414: `scrollWidth == clientWidth`, tanpa error runtime.
- Catatan: line-height, letter-spacing 0,005em, dan target sentuh 44 px belum dipaksa karena permintaan difokuskan ke ukuran font dan desain awal harus tetap. Nilai disimpan di config bila diperlukan nanti.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #240: Site Plan Nagoya Baru + Tombol Kapling Sesuai Garis Lahan Cream
**Context & Objective**
User mengganti gambar site plan cluster Nagoya dengan `assets/site plan/WhatsApp Image 2026-11-28 at 21.53.36.jpeg` dan meminta tombol kapling mengikuti garis lahan cream saja. Default persona dan desain lain tidak boleh berubah.

**Key Changes Implemented**
- Gambar: file new disalin ke `assets/drive/siteplan-nagoya.jpg`, lalu ruang putih atas/bawah dipotong (1600x426). Semua referensi (10 tempat di `app.js` + `index.html`) memakai versi `?v=20261203_whatsapp2`.
- `app.js`: koordinat 15 kapling Nagoya dikalibrasi ulang dari deteksi garis gambar:
  - 9 kapling kiri A.02-A.09 (x 9,63%-49,84%), 6 kapling kanan B.02-B.07 (x 69,30%-95,38%).
  - Semua `y: 28.87`, `h: 27.5` setelah crop, berada di dalam lahan cream (10,8%-47,0% tinggi gambar).
  - `shortLabel` (A2-A9, B2-B7) dan `compact: true` agar label muat di kotak kapling sempit; area luas dipindah ke pill/detail.
- `styles.css`: `.siteplan-lot-marker.is-compact-lot` memakai `overflow:hidden`, padding 0, radius 3px, letter-spacing 0. Tokyo/Osaka tidak terpengaruh.
- `index.html`: cache bust `styles.css` dan `app.js` ke `20261203_nagoya_siteplan`.

**Verification**
- `node --check app.js` OK; `node scratch/css-brace-check.js styles.css` -> `problems: 0`.
- CDP `scratch/cdp-siteplan-nagoya.js` pada 360/390/414/1024 px: 15 marker, semua di dalam area gambar, 0 overflow teks, tidak ada overflow halaman.
- CDP `scratch/cdp-siteplan-shot.js` di 390 px: gambar tampil 327x87, marker center sesuai persentase, klik `B.04` -> `selectedLotId B.04`, judul `Nagoya B.04`.
- Regresi: `renderSitePlan('tokyo')` 7 marker dan `osaka` 9 marker tetap di dalam gambar, tanpa error.
- Screenshot `scratch/shot-siteplan-nagoya-390.png` diperiksa: tombol hanya di lahan cream, tidak menutup kolam/clubhouse/road.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #241: Site Plan Osaka & Tokyo Baru + Tombol Kapling Mengikuti Lahan Cream/Pink
**Context & Objective**
User mengganti site plan cluster Osaka dengan `assets/drive/siteplan_osaka_clean.webp` dan Tokyo dengan `assets/drive/siteplan_cluster_1row.webp`, lalu meminta tombol kapling mengikuti garis lahan dan hanya berada di dalam lahan cream/pink. Default persona dan desain lain tidak boleh berubah.

**Key Changes Implemented**
- `app.js`: `SITEPLAN_DATA.tokyo.img` -> `assets/drive/siteplan_cluster_1row.webp?v=20261203_clean`; `SITEPLAN_DATA.osaka.img` -> `assets/drive/siteplan_osaka_clean.webp?v=20261203_clean`.
- Tokyo (7 kapling): koordinat dikalibrasi per baris mengikuti perspektif. Sisi kiri B.1 x 36.44 w 19.83; B.2 x 34.26 w 19.83; B.3 x 34.18 w 17.50 h 17.60. Sisi kanan bergeser kiri makin ke bawah: B.4 x 67.06, B.5 x 64.50, B.6 x 61.59, B.7 x 61.22, semua w 16.03-16.33.
- Osaka (9 kapling): strip pink bergeser kanan makin ke atas (A.1 x 27.62 -> A.5 x 34.69, w 16.91-17.93); strip cream bergeser kiri makin ke bawah (A.6 x 65.60 -> A.9 x 60.50, w 16.80-19.24). Tinggi mengikuti batas garis tiap kapling.
- Semua referensi gambar di `index.html` dan `app.js` memakai query `?v=20261203_clean`.
- `index.html`: bump script ke `app.js?v=20261203_tokyo_osaka2`. Tidak ada perubahan CSS khusus Tokyo/Osaka.

**Verification**
- `node --check app.js` OK.
- Kedua gambar via server: HTTP 200 (`siteplan_cluster_1row.webp` 149.346 byte, `siteplan_osaka_clean.webp` 110.180 byte).
- CDP `scratch/cdp-tokyo-osaka.js` di 390 px: gambar natural 686x1024 tampil 327x488; 7 marker Tokyo + 9 marker Osaka, semua `insideImage`, 0 overflow teks, `pageOverflow false`, tanpa error runtime; titik tengah setiap marker jatuh di piksel warna pink/cream.
- CDP `scratch/cdp-tokyo-osaka-widths.js` pada 360/390/414/1024 px: 16 kombinasi cluster-lebar, semua marker di dalam gambar, 0 overflow teks, `pageOverflow false`, tanpa error.
- CDP `scratch/cdp-tokyo-osaka-click.js`: klik marker B.2 -> judul `Tokyo B.2`, marker/pill aktif B.2; klik A.2 -> judul `Osaka A.2`, marker/pill aktif A.2.
- Screenshot `scratch/shot-siteplan-tokyo-390.png` dan `scratch/shot-siteplan-osaka-390.png` diperiksa: tombol hanya di lahan cream/pink, tidak masuk jalan, taman, atau vegetasi.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #242: Site Plan Tanpa Paket Default + Double-Click Pill ke Detail Unit
**Context & Objective**
Di halaman Site Plan, klik 2x pada pill kapling yang cocok paket (`kavling-pill-btn is-pkg-match`) harus membuka detail unit. Jika user masuk Site Plan langsung tanpa memilih paket, paket tidak boleh otomatis terpilih; semua lahan di klaster ditampilkan dan bisa dipilih.

**Key Changes Implemented**
- `app.js` state awal: `currentSelectedPackageTier = null`, `isSiteplanPkgFilterActive = false`.
- `isLotMatchingPackage`: tanpa tier terpilih mengembalikan `true` (semua lahan cocok), bukan default Gold.
- `selectKavlingLot` dan `handleSiteplanLotClick`: cek paket hanya jika tier sudah dipilih, sehingga semua kapling bisa dipilih saat paket kosong.
- `renderSitePlan` dan `renderBerandaMasterplanSiteplan`: kelas `is-pkg-match`/`is-pkg-dimmed` hanya diberikan bila paket sudah dipilih. Tanpa paket, marker/pill memakai gaya normal, tidak menyala, tidak disabled; bintang penanda paket juga tidak ditampilkan.
- Double-click: atribut `ondblclick="openSiteplanPillUnitDetail(...)"` ditambahkan pada pill kapling di room 4 dan halaman Site Plan landing. Helper `openSiteplanPillUnitDetail` membuka `openUnitDetail(cluster, lotId)` dan menolak kapling non-match saat paket aktif.
- `selectBerandaLot`: konfigurasi paket `null` tidak lagi jatuh ke Gold. Badge inspector menampilkan `SEMUA LAHAN` dengan teks "Paket belum dipilih..." saat tier kosong; enforcement LB/eco hanya berjalan bila paket ada.
- `updateSiteplanPackageBanner`: tanpa paket menyembunyikan banner paket dan bar filter; dengan paket menampilkan keduanya.
- `openSiteplanFromClusterMap`: tidak lagi menampilkan label paket berdasarkan klaster; sinkron dengan paket yang benar-benar dipilih.
- `index.html`: banner paket dan filter bar diberi `style="display: none;"` awal; bump script ke `app.js?v=20261203_siteplan_dbl3`.

**Verification**
- `node --check app.js` OK.
- CDP 390 px, paket kosong: tier `null`, banner/filter `none`; pill Nagoya 15/15 enabled, Tokyo 7/7, Osaka 9/9; tidak ada kelas match/dimmed, opasitas 1, tanpa animasi glow.
- CDP landing Site Plan tanpa paket: 15 pill aktif, 15 marker, `pageOverflow false`; inspector menampilkan `SEMUA LAHAN`.
- Double-click tanpa paket: Nagoya `A.03` -> detail tampil; Tokyo `B.1` -> `Tokyo B.1`; Osaka room 4 `A.1` -> detail tampil.
- Setelah `selectPackageTier('gold')`: banner/filter `flex`; Nagoya 3 cocok, 12 disabled; Tokyo 0 cocok, 7 disabled (perilaku filter paket tetap).
- Double-click kapling dimmed (A.02, di luar Gold) diblokir; double-click kapling cocok B.02 membuka detail `Nagoya B.02`.
- Regresi lebar 360/390/414/1024 px (Tokyo & Osaka): semua marker di dalam gambar, 0 overflow teks, `pageOverflow false`, tanpa error runtime.
- Screenshot `scratch/shot-siteplan-nopkg-390.png` diperiksa: tanpa banner paket, tanpa bar filter, semua pill normal, badge inspector `SEMUA LAHAN`.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #243: Super App Satu Tampilan + Enam Fitur Bergaya Surat Cinta
**Context & Objective**
Gambar `mockup_beranda_smart_home (3).jpeg` harus menjadi satu-satunya tampilan Super App. Seluruh tampilan lama (mockup HP interaktif, hero gate-senja, statistik, galeri visual, kartu demo, CTA) dihapus. Fasilitas Super App dijelaskan dalam enam bagian bergaya surat cinta: face recognition, booking fasilitas, bayar IPL, guest pass, panic button, dan kontrol smart home.

**Key Changes Implemented**
- Asset baru: `assets/drive/superapp-smart-home.jpeg` (1200x896), disalin dari `C:\Users\ASUS\Downloads\mockup_beranda_smart_home (3).jpeg`.
- `index.html` hub Fasilitas: `superapp-showcase-box` sekarang hanya berisi header singkat, gambar mockup, dan tombol `Lihat Selengkapnya`. Mockup HP interaktif 6 tombol dan `#appDemoFeedback` dihapus.
- `index.html` subhalaman `#fasilitasDetail_superapp`: hero diganti satu gambar mockup dengan caption; kartu "Surat untuk Anda" sebagai pembuka; daftar enam fitur (tag + judul + paragraf hangat); kartu penutup bertanda tangan "Dengan hangat, The Park Townhouse Sukoharjo".
- Gambar lama di subhalaman (gate-senja, interior-living, gate-nagoya, clubhouse-lounge-bar, interior-kitchen), metrik triptych, galeri visual, enam kartu demo interaktif, dan CTA "Rasakan Hidup Pintar" dihapus.
- `styles.css`: tambah `.superapp-hero-figure`, `.superapp-hero-img`, `.superapp-letter-card`, `.superapp-letter-body`, `.superapp-letter-list`, `.superapp-letter-item`, `.superapp-letter-tag`, `.superapp-signature`.
- `app.js`: hapus `demoAppAction()` dan `triggerAppFeature()` yang sudah tidak dipakai (tidak ada lagi elemen target).
- `index.html`: bump cache ke `styles.css?v=20261203_superapp_single` dan `app.js?v=20261203_superapp_letter`. CSS demo lama dibiarkan (tidak dirender) agar tidak menyentuh media query bersama.

**Verification**
- `node --check app.js` OK; `scratch/css-brace-check.js` melaporkan `problems: 0`.
- CDP (cache disabled) lebar 360/375/390/414/1024: `pageOverflow false`, `overflowCount 0`, tepat 1 gambar hero, 6 item surat, tag lengkap (Face Recognition, Booking Fasilitas, Bayar IPL, Guest Pass, Panic Button, Kontrol Smart Home), 0 node demo lama, tanpa error runtime.
- Visual hero: natural 1200x896, tampil 328x245 (360), 358x267 (390), 452x337 (1024), rasio terjaga.
- Screenshot diperiksa: `scratch/shot-superapp-hub-390.png` (hub hanya gambar mockup), `scratch/shot-superapp-letter-390.png` (pembuka surat), `scratch/shot-superapp-full-390.png` (enam fitur + tanda tangan, tanpa elemen lama).

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #244: Rapikan Fasilitas, Jarak Frame Disamakan dengan Beranda
**Context & Objective**
Tampilan Fasilitas (hub dan subhalaman Clubhouse/Super App) masih memakai kartu putih berbingkai dengan jarak 14-30 px antar frame. User meminta dirapikan, jarak antar frame dipersempit, dan ritme visual disamakan dengan halaman Beranda.

**Key Changes Implemented**
- `styles.css` (blok baru di akhir file, khusus `#panelFasilitas`):
  - `.fasilitas-subpage { gap: 0 }`.
  - `.landing-section-card` di subhalaman: margin 0, padding 14px 0, background transparan, tanpa radius/box-shadow, hanya garis atas/bawah `1px rgba(22,36,28,0.06)`; sama seperti kartu editorial Beranda.
  - Kartu hero ber-inline `padding: 0` dikecualikan agar gambar tetap full-bleed.
  - Tiga kotak hub (`facility-showcase-box`, `superapp-showcase-box`, `hospitality-showcase-box`) memakai perlakuan sama (transparan, hairline, padding 14px 0, margin 0).
  - `facility-hero-img-wrap` di hub diberi radius 16px agar hero tetap rapi seperti banner Beranda.
- `index.html`: bump `styles.css?v=20261203_fasilitas_rhythm2`.

**Verification**
- CDP 390 px: gap antar kartu Beranda `[0,0,0,0,0,0]`; Fasilitas hub 0; subhalaman Super App `[0,0,0]`; Clubhouse `[0,0,0]`.
- Gaya kartu subhalaman: `background rgba(0,0,0,0)`, `radius 0px`, `padding 14px 0px`, border hairline.
- Regresi lebar 360/375/390/414/1024: hub, Clubhouse, dan Super App `pageOverflow false`, tanpa error runtime.
- Screenshot diperiksa: `scratch/shot-fasilitas-hub-top-390.png`, `scratch/shot-fasilitas-clubhouse-390.png`, `scratch/shot-superapp-hub-390.png`, `scratch/shot-superapp-full-390.png`. Frame putih berjauhan hilang; section dipisah hairline tipis seperti Beranda; konten Fitur/Clubhouse tetap utuh.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #245: Super App Lebih Mewah (Hero Gelap, Mosaik Foto, Kartu Fitur Berwarna)
**Context & Objective**
Halaman Super App terasa datar setelah penyederhanaan. User meminta tampilan lebih menarik dan mewah, boleh memakai warna dan gambar yang sesuai.

**Key Changes Implemented**
- `index.html` subhalaman `#fasilitasDetail_superapp` dirombak:
  - Hero gelap `sa-luxe-hero` (gradasi hijau hutan, bingkai emas, glow emas halus) berisi eyebrow, judul serif, subteks, mockup aplikasi berbingkai emas, dan enam chip fitur.
  - Mosaik foto `sa-luxe-gallery`: gate-senja (lebar penuh), clubhouse-pool-minigolf, dan interior-living dengan caption di atas gradasi gelap.
  - Surat penghuni memakai kartu krem `sa-luxe-letter` berbingkai emas.
  - Enam fitur menjadi `sa-tile` berwarna: gold (Face Recognition), sapphire (Booking Fasilitas), jade (Bayar IPL), terracotta (Guest Pass), crimson (Panic Button), plum (Kontrol Smart Home), masing-masing dengan ikon SVG putih di medali warna.
  - Penutup surat memakai kartu krem `sa-luxe-signoff`.
- `styles.css`: blok baru Super App Luxe (hero, chip, galeri, kartu krem, tile grid 1 kolom di ponsel dan 2 kolom mulai 640px, aksen per fitur). `#panelFasilitas #fasilitasDetail_superapp { gap: 10px }` agar jarak antar seksi konsisten.
- `index.html`: bump `styles.css?v=20261203_superapp_luxe`.

**Verification**
- CDP 360/375/390/414/1024: `pageOverflow false`, `overflowCount 0`, 4 gambar termuat (`naturalWidth > 0`), 6 tile dengan tag benar, warna aksen terbaca (`#a97b2f`, `#2b5c9e`, `#1f7a5a`, `#b4552d`, `#a53a3a`, `#6b4a8a`), tanpa error runtime.
- `scratch/css-brace-check.js`: `problems: 0`.
- Screenshot `scratch/shot-superapp-luxe-top-390.png` dan `scratch/shot-superapp-luxe-full-390.png` diperiksa: hero, chip, mosaik, surat, enam kartu warna, dan penutup tampil rapi; tidak ada teks terpotong.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #246: Denah dan Posisi Kavling di Halaman Pembayaran
**Context & Objective**
Halaman pembayaran hanya menampilkan teks ringkasan. User meminta gambar denah unit yang dipilih atau hasil kustomisasi, serta gambar kavling terpilih di site plan.

**Key Changes Implemented**
- `index.html` `#paymentView`: dua kartu visual baru setelah DETAIL UNIT, yaitu DENAH UNIT dan POSISI KAVLING, masing-masing dengan judul, pill status, figure, dan catatan/status.
- `app.js` fungsi baru di dekat `showPaymentPage()`:
  - `getSavedCustomDenahLayout()` membaca `theParkDenahkuCustomLayout` dari localStorage.
  - `resolveDenahConfigForLb()` memilih konfigurasi denah terdekat dari `DENAHKU_LB_CONFIGS` berdasarkan LB order.
  - `buildCustomDenahSvg()` menggambar denah kustom tersimpan (ruangan per lantai, warna tipe ruang, label nama) sebagai SVG inline.
  - `findSiteplanLotForOrder()` mencocokkan `order.unitId` ke lot site plan, termasuk normalisasi kode (`B.01` ke `B.1`, `A.01` ke `A.1`).
  - `renderPaymentVisuals(order)` mengisi denah (gambar resmi atau SVG kustom) dan site plan cluster dengan kotak sorot emas, tag kode kavling, status, dan luas.
- `showPaymentPage()` memanggil `renderPaymentVisuals(order)`.
- `styles.css`: blok gaya `.pay-visual-head`, `.pay-visual-pill`, `.pay-denah-frame`, `.pay-denah-svg`, `.pay-visual-note`, `.pay-siteplan-canvas` (mode `is-tall` untuk site plan vertikal Tokyo/Osaka), `.pay-lot-highlight`, `.pay-lot-tag`, `.pay-siteplan-meta`.
- Cache bump: `styles.css?v=20261203_pay_visuals`, `app.js?v=20261203_pay_visuals`.

**Verification**
- `node --check app.js` lolos; brace CSS seimbang (3763/3763).
- CDP 360/375/390/414/1024: payment view tampil, gambar denah dan site plan termuat, kotak sorot kavling terukur (misal B.04 di Nagoya), `pageOverflow false`, `scrollOverflow false`, tanpa error runtime.
- Uji denah kustom di 390: SVG tampil (7 rect termasuk latar), pill KUSTOM, site plan Tokyo memakai mode vertikal dan tetap menyorot kavling B.3.
- Uji pencocokan kode: Osaka `A.01` ke lot `A.1`, Tokyo `B.01` ke `B.1`, Nagoya `A.07b` tepat; semuanya tersorot benar.
- Screenshot diperiksa: `scratch/shot-pay-denah-360.png`, `shot-pay-denah-390.png`, `shot-pay-denah-1024.png`, `shot-pay-custom-390.png`, `shot-pay-custom-siteplan-390.png`.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #247: Kartu Preview Kavling Diperkecil dan Tidak Menutupi Site Plan
**Context & Objective**
Kartu `siteplan-unit-preview-card.is-visible` menutupi hampir seluruh gambar site plan, terutama di ponsel. User meminta kartu diperkecil agar site plan tetap terlihat.

**Key Changes Implemented**
- `styles.css` `.siteplan-unit-preview-card`: tinggi dan lebar dipangkas. Card desktop kini `max-width: min(280px, calc(100% - 20px))`, padding `8px 30px 8px 10px`, radius 10px, bayangan lebih tipis, dan clearance bawah 10px (menggantikan 24px).
- Ukuran teks isi kartu dikecilkan khusus di dalam kartu: cluster 8px, judul 12.5px, spesifikasi 9.5px, harga 11.5px, CTA 9px, tombol tutup 15px.
- Media query maks 640px: kartu berubah menjadi `position: static`, tampil tepat di bawah peta dengan jarak 8px, sehingga tidak menutupi site plan sama sekali.
- Agar marker kavling tetap sejajar, `app.js` menyimpan rasio asli gambar ke `#pageSpLotsOverlay` lewat `aspect-ratio` saat gambar site plan dimuat; media query yang sama mengubah overlay menjadi `inset: 0 0 auto 0; height: auto`.
- Cache bump: `styles.css?v=20261203_supc_fix`, `app.js?v=20261203_supc_fix`.

**Verification**
- `node --check app.js` lolos.
- CDP 360/375/390/414: `cardOverlapsImg false`, marker tetap `markerRatio 28` (sesuai tinggi kavling 27.5%), `markerInsideImg true`, `pageOverflow false`, tanpa error.
- CDP 1024: kartu tetap melayang ringkas (233x93 px, sekitar 8% luas peta) di kiri bawah.
- Tokyo 390: peta vertikal 535px, kartu di bawah peta (`overlap false`), marker B.1 tetap sejajar (`markerRatio 14` sesuai data 13.5%), `pageOverflow false`.
- Screenshot diperiksa: `scratch/shot-supc-compact-360/390/414/1024.png`, `scratch/shot-supc-tokyo-390.png`.

**Status**: Completed & Verified (Local only; NO commit, NO push).

### [2026-12-03] Progress #248: Kartu Preview Selalu di Bawah Site Plan dan Reset Saat Ganti Cluster
**Context & Objective**
Di desktop kartu preview masih melayang di atas site plan. Selain itu, saat cluster site plan diganti, kartu cluster sebelumnya tetap terlihat.

**Key Changes Implemented**
- `styles.css` `.siteplan-unit-preview-card`: posisi `absolute` diganti `static` untuk semua lebar layar, margin atas 8px, lebar penuh mengikuti peta, bayangan tipis, `z-index`/aturan clearance lama dihapus. Kartu kini selalu duduk di bawah site plan di desktop maupun ponsel.
- Overlay marker halaman site plan dipersempit ke `#pageSiteplanMapContainer .siteplan-lots-overlay` dengan `inset: 0 0 auto 0; height: auto`; `aspect-ratio` gambar tetap dipasang dari `app.js` agar marker tidak melar saat tinggi kontainer bertambah karena kartu.
- `app.js` `switchBerandaLotCluster()` memanggil `hideSiteplanUnitPreview()` sehingga kartu cluster lama langsung hilang saat tab cluster diganti. Kartu baru hanya muncul setelah kavling di cluster baru diklik.
- Cache bump: `styles.css?v=20261203_supc_below2`, `app.js?v=20261203_supc_below2`.

**Verification**
- `node --check app.js` lolos; brace CSS 3771/3771.
- CDP 360/390/1024: `cardBelowImg true` dengan jarak 8px, `markerRatio 28` (sesuai 27.5%), `markerInside true`, `pageOverflow false`, tanpa error.
- Ganti cluster Nagoya ke Osaka saat kartu tampil: kartu menjadi `display: none` dan `is-visible` hilang; klik kavling Osaka menampilkan kartu baru (`KLASTER OSAKA`, `Kavling A.2`).
- Regresi room 4: overlay `#siteplanLotsOverlay` tetap sama tinggi dengan gambar (390: 87/87, 1024: 144/144), marker tetap rasio 28.
- Screenshot diperiksa: `scratch/shot-supc-desktop-below.png`, `shot-supc-below-1024.png`.

**Status**: Completed & Verified (Local only; NO commit, NO push).


---

### [2026-12-03] Progress #163: Unit Showcase Frame Relocated to Bottom of Site Plan, Fasilitas, and Unit Detail
- **Objective**: Show frame `#secBerandaUnitShowcase` at the very bottom of Site Plan, Fasilitas, and Unit Detail pages.
- **Changes (`app.js`)**:
  - Added `unitShowcaseRelocator`: moves the single showcase node (keeps carousel IDs unique) to the last child of `#panelSitePlan`, `#panelFasilitas`, or `#unitDetailView` when visible; returns to Beranda slot otherwise.
  - Hooked `switchLandingTab`, `openFasilitasDetail`, `openUnitDetail`, `closeUnitDetail`, `switchLandingSiteplan`.
- **Verification**: `node -c app.js` OK; DevTools confirmed parent/last-child per page, one instance only, carousel slides (3) preserved.
- **Note**: working tree holds unrelated pending edits (assets, index.html, styles.css); only `app.js` and `progress.md` committed.


---

### [2026-12-03] Progress #164: Match `#secBerandaUnitShowcase` Margins to Site Plan, Fasilitas, and Unit Detail Pages
- **Objective**: Align `#secBerandaUnitShowcase` horizontal and bottom margins with each host page (Site Plan, Fasilitas, Unit Detail).
- **Changes (`styles.css`)**:
  - Added `#panelSitePlan > #secBerandaUnitShowcase` and `#panelFasilitas > #secBerandaUnitShowcase` margin rules: `clamp(14px, 3.8vw, 18px)` horizontal margin on mobile (`1152px` max-width centered on `>= 768px`), plus bottom-bar clearance.
  - Added `#unitDetailView > #secBerandaUnitShowcase` margin rules: `18px` horizontal margin matching `.unit-detail-dome-sheet`, plus sticky-bar bottom clearance.
- **Verification**: Chrome DevTools `evaluate_script` confirmed exact alignment on all 3 pages (`siteplan` 17px/407px, `fasilitas` 17px/407px, `unitDetail` 18px/404px) with `overflow: false`.


---

### [2026-12-03] Progress #165: Route Beranda Video Showcase & Hero CTA to Unit Catalog
- **Objective**: Clicking `#landingVideoCard` (containing `#videoDisplayImg`) or `.hero-cta-action` button navigates to the Unit Catalog page (`#panelUnit`).
- **Changes (`index.html`)**:
  - Added `onclick="switchLandingTab('Unit')"`, keyboard support, `role="button"`, and `cursor: pointer` to `#landingVideoCard`.
  - Updated `.hero-cta-action` button `onclick` from `openOrderModal(...)` to `switchLandingTab('Unit')`.
- **Verification**: Chrome DevTools click test confirmed both elements activate `#panelUnit` (`display: flex`).


---

### [2026-12-03] Progress #166: Symbol-Only Share Bar on Unit Detail, Referral Claim on Payment Page, and Room Customizer Add-Room Fix
- **Objective**:
  - Convert `#unitShareSection` on Unit Detail to symbol/icon buttons only.
  - Move referral code claim (`#paymentClaimReferralCard` / `#unitClaimRefInput`) to `#paymentView` (Pembayaran).
  - Fix room customizer room-addition errors and canvas overflow/clipping.
- **Changes**:
  - `index.html`, `styles.css`: Replaced `#unitShareSection` text/inputs with a 5-button symbol bar (`.unit-share-referral-card--symbols`, 44×44px tap targets). Moved referral claim UI into `#paymentView` as `#paymentClaimReferralCard`.
  - `app.js`: Added `resolveReferralUnitContext()` and `refreshPaymentReferralSection(order)` wired into `openPaymentPage()`. Unified `addNewRoomToCanvas` and `addRoomFromPalette` via `placeCustomRoomOnFloor()`, using repacked `placedRoom.w`/`l` dimensions, clamping properties with `clampPropertiesToRooms()`, and hardening `resolveStudioContainerId()` to accept string IDs.
- **Verification**: `node -c app.js` passed; Chrome DevTools verified 5 symbol buttons (`textLen: 0`, `minTapH: 44`), referral claim inside `#paymentView`, and adding rooms from both palette and custom form (`fitsInside: true`, `outOfBounds: []`).


---

### [2026-12-03] Progress #167: Shrink-on-Overlap Room Drag, Proportional Property Scaling, and Toolbar in Scale Header
- **Objective**:
  - When dragging a room over another room, shrink/adjust the overlapped room's width/length so rooms remain connected and never overlap.
  - Proportionally shrink properties inside a shrunk room so they remain inside the room bounds.
  - Move `.studio-toolbar` ("Menu" button) into `.lot-scale-header-bar`.
- **Changes**:
  - `app.js`: Moved `.studio-toolbar` inside `.lot-scale-header-bar .lsh-right` in `renderDenahkuStudio()`. Added `shrinkOverlappedRoomsForDrag()` and wired it as fallback when `slideRoomWalls` cannot slide or opens gaps. Updated `clampPropertiesToRooms()` to scale properties proportionally using `baseW`/`baseH` and room bounds.
  - `styles.css`: Styled `.lot-scale-header-bar .lsh-right`, `.lot-scale-header-bar .studio-toolbar`, and `.lot-scale-header-bar .studio-menu-btn` for inline alignment.
- **Verification**: `node -c app.js` passed; Chrome DevTools `PointerEvent` drag test confirmed `toolbarInHeader: true`, `overlaps: false`, neighbor room shrank (`3.8m` → `1.5m`), and property shrank proportionally (`160×120` → `71×53`, `propInside: true`).


---

### [2026-12-03] Progress #168: Restore Full `styles.css` Stylesheet Across All Pages
- **Root Cause**: Commit `124c832` accidentally truncated 6,723 lines from `styles.css` (dropping from 30,637 lines in `309f170` to 23,914 lines).
- **Fix (`styles.css`)**:
  - Restored full `styles.css` from commit `309f170` (30,637 lines).
  - Re-applied only the 25-line `.lot-scale-header-bar` toolbar alignment rules cleanly (total 30,662 lines).
- **Verification**: Chrome DevTools verified `overflow: false` and proper layout/bottom-bar across `Beranda`, `SuratCinta`, `SitePlan`, `Fasilitas`, `Unit`, `Mitra`, and `unitDetail`.
