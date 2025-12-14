# Quick Start: Deploy to Netlify & Enable Mobile AR

## ✅ Code is Ready!

Your code has been pushed to: **https://github.com/cheedli/ar-try**

## 🚀 Deploy to Netlify (3 Steps)

### Option 1: Netlify UI (Recommended)

1. Go to [Netlify](https://app.netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Select **GitHub** → Choose **cheedli/ar-try** repository
4. Netlify will auto-detect settings from `netlify.toml`:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. Click **"Deploy site"**

Your site will be live at: `https://[your-site-name].netlify.app/ar`

### Option 2: Netlify CLI

```bash
cd /Users/octa/Desktop/mlops-iris/web-ar-landing
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

## 📱 Enable AR on Mobile Phones

**IMPORTANT:** Currently, the app only has the OBJ file. For AR to work on phones, you need GLB and USDZ formats.

### Convert OBJ to GLB (for Android AR)

#### Method 1: Online Converter (Easiest)
1. Go to https://products.aspose.app/3d/conversion/obj-to-glb
2. Upload `public/models/model.obj`
3. Download the converted GLB file
4. Save as `public/models/model.glb`

#### Method 2: Blender (Best Quality)
1. Download [Blender](https://www.blender.org/download/)
2. Open Blender → File → Import → Wavefront (.obj)
3. Select your `model.obj`
4. File → Export → glTF 2.0 (.glb)
5. Format: **glTF Binary (.glb)**
6. Save to `public/models/model.glb`

### Convert to USDZ (for iOS AR)

#### Method 1: Reality Converter (macOS only)
1. Download [Reality Converter](https://developer.apple.com/augmented-reality/tools/)
2. Drag your `model.obj` or `model.glb` into the app
3. Export as USDZ
4. Save to `public/models/model.usdz`

#### Method 2: Online Converter
1. Go to https://products.aspose.app/3d/conversion/obj-to-usdz
2. Upload `model.obj`
3. Download USDZ
4. Save to `public/models/model.usdz`

### After Converting

1. Add the new files to git:
```bash
cd /Users/octa/Desktop/mlops-iris/web-ar-landing
git add public/models/model.glb public/models/model.usdz
git commit -m "Add GLB and USDZ models for AR support"
git push
```

2. Netlify will auto-deploy the update

3. Update the app to use GLB instead of OBJ for better performance:
   - Edit `src/components/ARPage.tsx` line 111
   - Change: `modelUrl={`${baseUrl}/models/model.obj`} modelFormat="obj"`
   - To: `modelUrl={`${baseUrl}/models/model.glb`} modelFormat="glb"`

## 🧪 Test AR on Your Phone

### iOS (iPhone/iPad)
1. Open Safari (not Chrome!)
2. Go to your Netlify URL: `https://[your-site].netlify.app/ar`
3. Tap **"View in AR"**
4. AR Quick Look should launch
5. Point camera at a flat surface

### Android
1. Open Chrome browser
2. Go to your Netlify URL: `https://[your-site].netlify.app/ar`
3. Tap **"View in AR"**
4. Scene Viewer should launch
5. Point camera at a flat surface

## 📋 QR Code for Easy Access

Once deployed, create a QR code:
1. Go to https://www.qr-code-generator.com/
2. Enter your URL: `https://[your-site].netlify.app/ar`
3. Download and print the QR code

## ⚠️ Current Status

- ✅ Code pushed to GitHub
- ✅ 3D preview works (using OBJ)
- ⚠️ AR needs GLB + USDZ files (follow conversion steps above)
- ✅ Netlify config ready
- ✅ Mobile-responsive UI

## 🔧 Troubleshooting

**AR not working on iPhone?**
- Make sure you created the USDZ file
- Use Safari browser (not Chrome)
- Site must be HTTPS (Netlify provides this automatically)

**AR not working on Android?**
- Make sure you created the GLB file
- Use Chrome browser
- Ensure Google app is installed (includes Scene Viewer)

**Model too large?**
- Your OBJ is 98MB - consider optimizing it
- Use Blender's Decimate modifier to reduce polygons
- Compress textures to 2048x2048 or smaller
