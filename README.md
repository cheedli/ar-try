# Web AR Landing Experience

A production-ready Web AR landing page built with React + Vite that enables augmented reality experiences across iOS and Android devices via QR code.

## Features

- 🚀 **iOS AR Quick Look** - Launches USDZ models on iPhone/iPad
- 🤖 **Android Scene Viewer** - Launches GLB models on Android devices
- 🎨 **3D Preview Fallback** - Interactive 3D viewer for desktop browsers
- 📱 **Auto-launch AR** - Automatically triggers AR on mobile devices
- 🎯 **QR Code Ready** - Optimized for QR code scanning
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance
- 🌐 **Netlify Ready** - One-command deployment

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **3D Rendering**: Three.js + React Three Fiber
- **Routing**: React Router v6
- **Deployment**: Netlify (static site)

## Project Structure

```
web-ar-landing/
├── public/
│   └── models/
│       ├── model.glb      # For Android & 3D preview
│       ├── model.usdz     # For iOS AR Quick Look
│       └── model.obj      # Source file (reference only)
├── src/
│   ├── components/
│   │   ├── ARPage.tsx     # Main AR experience page
│   │   ├── ARPage.css     # Styling
│   │   └── ThreeDPreview.tsx  # 3D viewer component
│   ├── utils/
│   │   └── deviceDetection.ts  # Device & AR detection
│   ├── App.tsx            # Router setup
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── index.html
├── package.json
├── vite.config.ts
├── netlify.toml           # Netlify configuration
└── tsconfig.json
```

## Setup Instructions

### 1. Install Dependencies

```bash
cd web-ar-landing
npm install
```

### 2. Add Your 3D Models

Place your converted models in the `public/models/` directory:

- `model.glb` - For Android and web preview
- `model.usdz` - For iOS AR Quick Look
- `model.obj` - Optional reference file

See the **Model Conversion Guide** section below for conversion instructions.

### 3. Run Locally

```bash
npm run dev
```

The app will be available at `http://localhost:5173/ar`

### 4. Build for Production

```bash
npm run build
```

The production build will be in the `dist/` folder.

## Deployment to Netlify

### Option 1: Netlify CLI

```bash
# Install Netlify CLI globally
npm install -g netlify-cli

# Build the project
npm run build

# Deploy to Netlify
netlify deploy --prod
```

Follow the prompts to create a new site or link to an existing one.

### Option 2: Netlify UI

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your repository
5. Build settings (auto-detected from `netlify.toml`):
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
6. Click "Deploy site"

Your site will be live at `https://[your-site-name].netlify.app`

### Option 3: Drag & Drop

```bash
npm run build
```

Then drag the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

## Generating QR Code

Once deployed, generate a QR code pointing to your AR page:

```
https://[your-site-name].netlify.app/ar
```

**Free QR Code Generators:**
- [QR Code Generator](https://www.qr-code-generator.com/)
- [QRCode Monkey](https://www.qrcode-monkey.com/)
- [Canva QR Code](https://www.canva.com/qr-code-generator/)

**Tips:**
- Use high error correction (L or M level)
- Test the QR code on both iOS and Android devices
- Print at least 2cm x 2cm for reliable scanning

## Model Conversion Guide

### Converting OBJ to GLB (for Android & Web)

#### Using Blender (Free, Cross-platform)

1. **Install Blender** (https://www.blender.org/download/)

2. **Import OBJ**:
   - Open Blender
   - File → Import → Wavefront (.obj)
   - Select your `model.obj`

3. **Optimize the Model**:
   - **Scale**: Select object → Press `S` → Type scale factor → Enter
   - **Center**: Object → Set Origin → Origin to Geometry
   - **Reduce Polygons** (if needed):
     - Select object → Modifiers → Add Modifier → Decimate
     - Adjust ratio (0.5 = 50% reduction)
     - Apply modifier

4. **Export GLB**:
   - File → Export → glTF 2.0 (.glb/.gltf)
   - Format: **glTF Binary (.glb)**
   - Check: ✅ Remember Export Settings
   - Check: ✅ Apply Modifiers
   - Check: ✅ Compression (if available)
   - Export

5. **Save** to `public/models/model.glb`

### Converting to USDZ (for iOS)

#### Option 1: Reality Converter (macOS only, Free)

1. **Download Reality Converter** from Apple:
   - https://developer.apple.com/augmented-reality/tools/

2. **Convert**:
   - Drag your `model.obj` (or `model.glb`) into Reality Converter
   - Adjust scale and orientation if needed
   - File → Export → Save as `model.usdz`

3. **Save** to `public/models/model.usdz`

#### Option 2: Blender with USDZ Export Add-on

1. **Install USD for Blender**:
   - Download from https://developer.apple.com/download/all/
   - Search for "USD Python"
   - Install the add-on in Blender

2. **Export USDZ**:
   - File → Export → Universal Scene Description (.usdz)
   - Export to `public/models/model.usdz`

#### Option 3: Online Converters

- **Autodesk Viewer**: Upload OBJ, download USDZ
- **Vectary**: https://www.vectary.com/ (supports USDZ export)

### Optimization Tips for Mobile AR

1. **Polygon Count**:
   - Target: < 100k triangles for mobile
   - Use Blender's Decimate modifier to reduce

2. **Texture Size**:
   - Max: 2048x2048 pixels
   - Use JPEG for color maps (smaller than PNG)
   - Compress textures with tools like [TinyPNG](https://tinypng.com/)

3. **File Size**:
   - GLB: Aim for < 5MB
   - USDZ: Aim for < 10MB
   - Enable Draco compression in GLB export (Blender)

4. **Materials**:
   - Use PBR materials (Metallic/Roughness workflow)
   - Limit to 1-2 materials if possible

5. **Testing**:
   - Test on actual devices (iPhone, Android)
   - Check loading times on 4G/5G networks

## How It Works

### Device Detection

The app automatically detects the user's device and AR capabilities:

- **iOS Safari**: Launches AR Quick Look with USDZ
- **Android Chrome**: Launches Scene Viewer with GLB
- **Desktop/Other**: Shows 3D preview in browser

### AR Launch Flow

1. User scans QR code → Opens `/ar` page
2. App detects device type
3. **Mobile with AR support**:
   - Auto-launches AR (with fallback button)
   - Shows instructions
4. **Desktop/No AR**:
   - Shows 3D preview
   - Displays message to use mobile device

### 3D Preview

- Uses Three.js with React Three Fiber
- Orbit controls (drag to rotate, scroll to zoom)
- Auto-rotation enabled
- Proper lighting and shadows
- Responsive and performant

## Browser Compatibility

| Browser | AR Support | 3D Preview |
|---------|-----------|------------|
| iOS Safari 12+ | ✅ AR Quick Look | ✅ |
| Android Chrome 79+ | ✅ Scene Viewer | ✅ |
| Desktop Chrome | ❌ | ✅ |
| Desktop Safari | ❌ | ✅ |
| Desktop Firefox | ❌ | ✅ |

## Troubleshooting

### AR not launching on iOS

- Ensure the site is served over **HTTPS** (required for AR Quick Look)
- Check that `model.usdz` file exists and is valid
- Test with Safari (not Chrome on iOS)

### AR not launching on Android

- Ensure Google app is installed (includes Scene Viewer)
- Check that `model.glb` file exists and is valid
- Test with Chrome browser

### 3D Preview not loading

- Check browser console for errors
- Ensure `model.glb` file exists in `public/models/`
- Verify GLB file is valid (test in Blender or online viewer)

### Build errors

```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

## License

MIT

## Credits

Built with ❤️ using React, Three.js, and Vite
