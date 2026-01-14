# 🏠 3D Home Design Application

A fully interactive 3D living room designer built with **THREE.js**, featuring furniture placement, drag-and-drop controls, color customization, and smooth animations.

---

## 📋 Features

### Core Requirements (100%)

#### ✅ R1 - 3D Living Room Environment (40%)
- Complete 3D scene with PerspectiveCamera and WebGLRenderer
- Realistic living room environment (floor, walls, ceiling)
- OrbitControls for camera manipulation (zoom, pan, rotate)
- Multiple light sources (ambient, directional, point lights)
- Shadow rendering with PCFSoftShadowMap

#### ✅ R2 - Furniture Interaction (30%)
- **9 Furniture Variants** across 3 categories:
  - **Sofas**: 3-seater, 2-seater (Loveseat), Corner (L-shaped)
  - **Tables**: Coffee table, Dining table, Side table
  - **Chairs**: Dining chair, Armchair, Stool
- Raycaster-based mouse selection with visual feedback
- Drag-and-drop furniture movement on floor plane
- Real-time color customization with color picker
- Smooth GSAP-powered animations

#### ✅ R3 - Application Logic & UI (30%)
- Dropdown selectors for furniture type variants
- Add/Remove furniture functionality
- Reset room feature
- Visual feedback (emissive highlighting, info panel)
- Glassmorphic UI design with smooth transitions

### Bonus Features (+40%)
- ✅ **9 Furniture Variants** with dropdown selection (+10%)
- ✅ **GSAP Animations** for add/remove/color change (+10%)
- ✅ **UI Menu System** with modern glassmorphic design (+10%)
- ✅ **Sound Feedback** via Web Audio API (+10%)

**Total Estimated Score: 140%**

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd home-design-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

```bash
npm run build
```

---

## 🎮 Controls & Interaction Guide

### Camera Controls (OrbitControls)
- **Left Mouse Drag**: Rotate camera around the room
- **Right Mouse Drag**: Pan camera horizontally/vertically
- **Mouse Scroll**: Zoom in/out

### Furniture Interaction
1. **Select Furniture Type**: Choose from dropdown menus
   - Sofa Type: 3-seater / 2-seater / Corner
   - Table Type: Coffee / Dining / Side
   - Chair Type: Dining / Armchair / Stool

2. **Add Furniture**: Click "➕ Thêm..." buttons

3. **Select Object**: Click on any furniture in the scene
   - Object highlights with emissive glow
   - Info panel shows selection details

4. **Move Furniture**: 
   - Click and drag selected furniture across the floor
   - Movement constrained to room bounds

5. **Change Color**:
   - Select furniture first
   - Use color picker to change material color
   - Smooth color transition animation

6. **Remove Furniture**: Select object → Click "🗑️ Xóa"

7. **Reset Room**: Click "🔄 Reset Phòng" to clear all furniture

---

## 📁 Project Structure

```
home-design-app/
├── index.html              # Main HTML entry point
├── package.json            # Dependencies & scripts
├── vite.config.js          # Vite configuration
├── src/
│   ├── main.js             # Application entry point
│   ├── style.css           # Glassmorphic UI styles
│   │
│   ├── environment/
│   │   └── Room.js         # Room geometry (floor, walls, ceiling)
│   │
│   ├── furniture/
│   │   └── FurnitureFactory.js  # Creates 9 furniture variants
│   │
│   ├── interaction/
│   │   ├── RaycasterManager.js  # Mouse picking/selection
│   │   └── DragControls.js      # Drag-and-drop movement
│   │
│   ├── ui/
│   │   └── UIManager.js         # UI event handling
│   │
│   └── utils/
│       ├── AnimationManager.js  # GSAP animations
│       ├── SoundManager.js      # Web Audio feedback
│       └── StateManager.js      # Save/load state (optional)
```

---

## 📚 Libraries & Technologies Used

### Core Libraries
- **[THREE.js](https://threejs.org/)** (r168) - 3D graphics engine
- **[Vite](https://vitejs.dev/)** - Fast build tool & dev server
- **[GSAP](https://gsap.com/)** - Animation library

### THREE.js Modules
- `PerspectiveCamera` - Camera with realistic perspective
- `WebGLRenderer` - Hardware-accelerated rendering
- `OrbitControls` - Camera navigation
- `Raycaster` - Mouse picking for selection
- `Mesh`, `BoxGeometry`, `CylinderGeometry` - 3D objects
- `MeshStandardMaterial` - PBR materials with lighting
- `AmbientLight`, `DirectionalLight`, `PointLight` - Scene lighting

### Web APIs
- **Web Audio API** - Sound effects for user actions
- **Canvas API** - Rendering target
- **LocalStorage** - State persistence (optional)

---

## 🎨 Design Highlights

### Visual Design
- **Glassmorphism UI**: Semi-transparent panels with backdrop blur
- **Color Palette**: Dark theme (#1a1a2e) with vibrant accent gradients
- **Typography**: Modern sans-serif with proper hierarchy
- **Responsive Layout**: Adapts to different screen sizes

### User Experience
- **Visual Feedback**: 
  - Emissive highlighting on selection
  - Hover effects on buttons
  - Info panel updates
- **Smooth Transitions**: All interactions use easing curves
- **Sound Feedback**: Audio cues for place/remove actions
- **Intuitive Controls**: Familiar mouse/keyboard interactions

---

## 🐛 Known Issues & Limitations

- Furniture starts at default position (0,0,0) - user must drag to desired location
- GSAP CDN fallback: if GSAP fails to load, color changes work without animation
- No collision detection between furniture items
- Camera OrbitControls limited to prevent viewing outside room

---

## 🎓 Academic Context

**Course**: 3D Programming  
**Challenge**: Challenge 2 - 3D Home Design Application  
**Requirements Met**: 100% core + 40% bonus = **140%**

---

## 📝 License

This project is created for educational purposes.

---

## 👨‍💻 Author

Tran Bao Nhi - 22090015

---

## 🙏 Acknowledgments

- THREE.js community for excellent documentation
- GSAP for smooth animation library
- Vite for blazing-fast development experience
