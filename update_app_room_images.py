# -*- coding: utf-8 -*-
with open('app.js', 'r', encoding='utf-8') as f:
    js = f.read()

# Update ROOM_CATALOG_PALETTE to use the real SVG image assets in assets/rooms/
old_palette = """const ROOM_CATALOG_PALETTE = [
  { type: 'master_bed', name: 'Kamar Tidur Utama', w: 4.0, l: 3.5, icon: 'bed', color: '#2d6a4f', bg: '#f2f8f5' },
  { type: 'kid_bed', name: 'Kamar Tidur Anak', w: 3.0, l: 3.0, icon: 'bed', color: '#2b5f75', bg: '#f0f6f8' },
  { type: 'living', name: 'Ruang Keluarga & Tamu', w: 4.5, l: 3.5, icon: 'sofa', color: '#7a5a22', bg: '#fcf8f2' },
  { type: 'kitchen', name: 'Dapur & Ruang Makan', w: 3.5, l: 3.0, icon: 'kitchen', color: '#556b2f', bg: '#f6f9f2' },
  { type: 'bathroom', name: 'Kamar Mandi Utama', w: 2.5, l: 2.0, icon: 'bath', color: '#206371', bg: '#f0f8fa' },
  { type: 'powder_room', name: 'Kamar Mandi Tamu', w: 2.0, l: 1.5, icon: 'bath', color: '#4a6b5d', bg: '#f2f6f4' },
  { type: 'carport', name: 'Carport Teduh', w: 5.0, l: 3.0, icon: 'car', color: '#3d4f45', bg: '#f2f4f3' },
  { type: 'garden', name: 'Taman Zen Belakang', w: 3.0, l: 2.5, icon: 'tree', color: '#2e7d32', bg: '#f1f8f3' },
  { type: 'office', name: 'Ruang Kerja / Studio', w: 3.0, l: 2.5, icon: 'desk', color: '#4a4063', bg: '#f5f3f9' }
];"""

new_palette = """const ROOM_CATALOG_PALETTE = [
  { type: 'master_bed', name: 'Kamar Tidur Utama', w: 4.0, l: 3.5, image: 'master-bedroom.svg', color: '#2d6a4f', bg: '#f2f8f5' },
  { type: 'kid_bed', name: 'Kamar Tidur Anak', w: 3.0, l: 3.0, image: 'kid-bedroom.svg', color: '#2b5f75', bg: '#f0f6f8' },
  { type: 'living', name: 'Ruang Keluarga & Tamu', w: 4.5, l: 3.5, image: 'living-room.svg', color: '#7a5a22', bg: '#fcf8f2' },
  { type: 'kitchen', name: 'Dapur & Ruang Makan', w: 3.5, l: 3.0, image: 'kitchen-dining.svg', color: '#556b2f', bg: '#f6f9f2' },
  { type: 'bathroom', name: 'Kamar Mandi Utama', w: 2.5, l: 2.0, image: 'master-bathroom.svg', color: '#206371', bg: '#f0f8fa' },
  { type: 'carport', name: 'Carport Teduh', w: 5.0, l: 3.0, image: 'carport.svg', color: '#3d4f45', bg: '#f2f4f3' },
  { type: 'garden', name: 'Taman Zen Belakang', w: 3.0, l: 2.5, image: 'zen-garden.svg', color: '#2e7d32', bg: '#f1f8f3' },
  { type: 'office', name: 'Ruang Kerja / Studio', w: 3.0, l: 2.5, image: 'home-office.svg', color: '#4a4063', bg: '#f5f3f9' }
];"""

if old_palette in js:
    js = js.replace(old_palette, new_palette, 1)
    print("Updated ROOM_CATALOG_PALETTE with image assets!")

# Update initDefaultRoomsForUnit to use image assets
old_default_rooms = """function initDefaultRoomsForUnit(unit) {
  const cluster = (unit && unit.cluster) || 'nagoya';
  if (cluster === 'osaka') {
    activeCustomRoomsList = [
      { id: 'r1', name: 'Grand Master Bedroom Suite', w: 4.5, l: 4.0, x: 20, y: 20, type: 'master_bed', color: '#2d6a4f' },
      { id: 'r2', name: 'Kamar Tidur Anak 1', w: 3.5, l: 3.0, x: 190, y: 20, type: 'kid_bed', color: '#2b5f75' },
      { id: 'r3', name: 'Ruang Tamu & Keluarga Luas', w: 5.0, l: 4.0, x: 20, y: 140, type: 'living', color: '#7a5a22' },
      { id: 'r4', name: 'Dapur Island & Ruang Makan', w: 4.0, l: 3.0, x: 190, y: 140, type: 'kitchen', color: '#556b2f' },
      { id: 'r5', name: 'Double Carport Kanopi', w: 5.5, l: 3.5, x: 20, y: 260, type: 'carport', color: '#3d4f45' }
    ];
  } else if (cluster === 'tokyo') {
    activeCustomRoomsList = [
      { id: 'r1', name: 'Kamar Tidur Utama + Balkon', w: 4.0, l: 3.5, x: 20, y: 20, type: 'master_bed', color: '#2d6a4f' },
      { id: 'r2', name: 'Kamar Tidur Anak', w: 3.0, l: 3.0, x: 180, y: 20, type: 'kid_bed', color: '#2b5f75' },
      { id: 'r3', name: 'Ruang Keluarga Japandi', w: 4.0, l: 3.5, x: 20, y: 130, type: 'living', color: '#7a5a22' },
      { id: 'r4', name: 'Dapur & Meja Bar', w: 3.5, l: 2.5, x: 180, y: 130, type: 'kitchen', color: '#556b2f' },
      { id: 'r5', name: 'Carport 2 Mobil', w: 5.0, l: 3.0, x: 20, y: 250, type: 'carport', color: '#3d4f45' }
    ];
  } else {
    activeCustomRoomsList = [
      { id: 'r1', name: 'Kamar Tidur Utama', w: 3.5, l: 3.5, x: 20, y: 20, type: 'master_bed', color: '#2d6a4f' },
      { id: 'r2', name: 'Kamar Tidur Anak', w: 3.0, l: 3.0, x: 170, y: 20, type: 'kid_bed', color: '#2b5f75' },
      { id: 'r3', name: 'Ruang Tamu Terbuka', w: 4.0, l: 3.0, x: 20, y: 130, type: 'living', color: '#7a5a22' },
      { id: 'r4', name: 'Dapur Sehat & Ruang Makan', w: 3.0, l: 2.5, x: 170, y: 130, type: 'kitchen', color: '#556b2f' },
      { id: 'r5', name: 'Carport & Taman Depan', w: 4.5, l: 3.0, x: 20, y: 250, type: 'carport', color: '#3d4f45' }
    ];
  }
  selectedCustomRoomId = activeCustomRoomsList[0].id;
}"""

new_default_rooms = """function initDefaultRoomsForUnit(unit) {
  const cluster = (unit && unit.cluster) || 'nagoya';
  if (cluster === 'osaka') {
    activeCustomRoomsList = [
      { id: 'r1', name: 'Grand Master Bedroom Suite', w: 4.5, l: 4.0, x: 15, y: 15, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
      { id: 'r2', name: 'Kamar Tidur Anak', w: 3.5, l: 3.0, x: 175, y: 15, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
      { id: 'r3', name: 'Ruang Tamu & Keluarga Luas', w: 4.5, l: 3.5, x: 15, y: 135, image: 'living-room.svg', type: 'living', color: '#7a5a22' },
      { id: 'r4', name: 'Dapur Island & Ruang Makan', w: 3.5, l: 3.0, x: 175, y: 135, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f' },
      { id: 'r5', name: 'Double Carport Kanopi', w: 5.0, l: 3.0, x: 15, y: 250, image: 'carport.svg', type: 'carport', color: '#3d4f45' }
    ];
  } else if (cluster === 'tokyo') {
    activeCustomRoomsList = [
      { id: 'r1', name: 'Kamar Tidur Utama + Balkon', w: 4.0, l: 3.5, x: 15, y: 15, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
      { id: 'r2', name: 'Kamar Tidur Anak', w: 3.0, l: 3.0, x: 170, y: 15, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
      { id: 'r3', name: 'Ruang Keluarga Japandi', w: 4.0, l: 3.5, x: 15, y: 130, image: 'living-room.svg', type: 'living', color: '#7a5a22' },
      { id: 'r4', name: 'Dapur & Meja Bar', w: 3.5, l: 2.5, x: 170, y: 130, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f' },
      { id: 'r5', name: 'Carport 2 Mobil', w: 4.5, l: 3.0, x: 15, y: 245, image: 'carport.svg', type: 'carport', color: '#3d4f45' }
    ];
  } else {
    activeCustomRoomsList = [
      { id: 'r1', name: 'Kamar Tidur Utama', w: 3.5, l: 3.5, x: 15, y: 15, image: 'master-bedroom.svg', type: 'master_bed', color: '#2d6a4f' },
      { id: 'r2', name: 'Kamar Tidur Anak', w: 3.0, l: 3.0, x: 165, y: 15, image: 'kid-bedroom.svg', type: 'kid_bed', color: '#2b5f75' },
      { id: 'r3', name: 'Ruang Tamu Terbuka', w: 4.0, l: 3.0, x: 15, y: 130, image: 'living-room.svg', type: 'living', color: '#7a5a22' },
      { id: 'r4', name: 'Dapur Sehat & Ruang Makan', w: 3.0, l: 2.5, x: 165, y: 130, image: 'kitchen-dining.svg', type: 'kitchen', color: '#556b2f' },
      { id: 'r5', name: 'Carport & Taman Depan', w: 4.5, l: 3.0, x: 15, y: 245, image: 'carport.svg', type: 'carport', color: '#3d4f45' }
    ];
  }
  selectedCustomRoomId = activeCustomRoomsList[0].id;
}"""

if old_default_rooms in js:
    js = js.replace(old_default_rooms, new_default_rooms, 1)
    print("Updated initDefaultRoomsForUnit with image assets!")

# Update renderPlacedRoomsHtml to render the room image
old_placed_rooms = """        <div class="cri-icon-box">
          ${getRoomSvgIcon(room.icon || 'bed')}
        </div>"""

new_placed_rooms = """        <div class="cri-img-box">
          <img src="assets/rooms/${room.image || 'master-bedroom.svg'}" alt="${room.name}" class="cri-room-visual-img" draggable="false" />
        </div>"""

if old_placed_rooms in js:
    js = js.replace(old_placed_rooms, new_placed_rooms, 1)
    print("Updated renderPlacedRoomsHtml to display actual room SVG image!")

# Update palette room card in renderUnitDetailFloorplanAndCustomizer
old_palette_card = """          ${ROOM_CATALOG_PALETTE.map(item => `
            <div class="palette-room-card" onclick="addRoomFromPalette('${item.type}')">
              <div class="prc-icon-wrap" style="color:${item.color};">
                ${getRoomSvgIcon(item.icon)}
              </div>
              <div class="prc-info">
                <strong class="prc-name">${item.name}</strong>
                <span class="prc-default-dim">${item.w}m × ${item.l}m (${(item.w * item.l).toFixed(1)} m²)</span>
              </div>
            </div>
          `).join('')}"""

new_palette_card = """          ${ROOM_CATALOG_PALETTE.map(item => `
            <div class="palette-room-card" onclick="addRoomFromPalette('${item.type}')" title="Klik untuk pasang ruangan ini ke kanvas">
              <div class="prc-thumb-box">
                <img src="assets/rooms/${item.image}" alt="${item.name}" class="prc-thumb-img" draggable="false" />
              </div>
              <div class="prc-info">
                <strong class="prc-name">${item.name}</strong>
                <span class="prc-default-dim">${item.w}m × ${item.l}m (${(item.w * item.l).toFixed(1)} m²)</span>
              </div>
            </div>
          `).join('')}"""

if old_palette_card in js:
    js = js.replace(old_palette_card, new_palette_card, 1)
    print("Updated palette cards with real image assets!")

# Update addRoomFromPalette to set image
old_add_room = """  const newRoom = {
    id: newId,
    name: sample.name,
    w: sample.w,
    l: sample.l,
    x: 30 + (activeCustomRoomsList.length * 15) % 120,
    y: 30 + (activeCustomRoomsList.length * 20) % 140,
    type: sample.type,
    color: sample.color
  };"""

new_add_room = """  const newRoom = {
    id: newId,
    name: sample.name,
    w: sample.w,
    l: sample.l,
    image: sample.image,
    x: 20 + (activeCustomRoomsList.length * 15) % 110,
    y: 20 + (activeCustomRoomsList.length * 20) % 130,
    type: sample.type,
    color: sample.color
  };"""

if old_add_room in js:
    js = js.replace(old_add_room, new_add_room, 1)
    print("Updated addRoomFromPalette with image asset!")

with open('app.js', 'w', encoding='utf-8') as f:
    f.write(js)

print("app.js room image assets integration complete.")
