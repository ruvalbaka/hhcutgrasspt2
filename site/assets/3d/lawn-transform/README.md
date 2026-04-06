# Lawn Transformation 3D Asset

Interactive Three.js grass animation for H&H Cut Grass. Transitions from overgrown/messy lawn to perfectly manicured with scroll-driven control.

## Features
- **80,000 procedural grass blades** via InstancedBufferGeometry (GPU instancing)
- **Scroll-driven transformation**: overgrown → cut with GSAP ScrollTrigger
- **Mowing stripe pattern** appears as lawn gets cut
- **Dandelion weeds** that disappear during mowing
- **Grass clipping particles** float during the cut
- **Dynamic sky** brightens as lawn gets cleaner
- **Wind simulation** — wild when overgrown, gentle when cut
- **Brand-matched colors** from H&H research

## Quick Preview
Open `index.html` in a browser — it's a fully standalone demo with scroll interaction.

## Integration into the Site

### Option 1: Hero Background (replaces placeholder)
Add to `index.html` `<head>`:
```html
<script type="importmap">
{ "imports": { "three": "https://unpkg.com/three@0.162.0/build/three.module.js" } }
</script>
```

Replace the hero asset placeholder with:
```html
<div id="lawn-3d" style="position:absolute;inset:0;z-index:0;"></div>
```

Add before `</body>`:
```html
<script type="module">
  import { LawnScene } from './assets/3d/lawn-transform/lawn-scene.js';
  const lawn = new LawnScene(document.getElementById('lawn-3d'));

  // GSAP ScrollTrigger integration
  ScrollTrigger.create({
    trigger: '#hero',
    start: 'top top',
    end: 'bottom top',
    scrub: 1,
    onUpdate: (self) => lawn.setProgress(self.progress)
  });
</script>
```

### Option 2: Full-page Standalone
Use `index.html` as-is — perfect for a dedicated "Our Process" or landing page.

### Option 3: Section Background
Use the `LawnScene` class and mount it in any section container.

## Customization

The `LawnScene` constructor accepts options:
```javascript
new LawnScene(container, {
  bladeCount: 60000,      // Performance vs density
  maxHeight: 2.8,          // Overgrown blade height
  minHeight: 0.25,         // Cut blade height
  fieldSize: 16,           // Grass field radius
  smoothing: 0.05,         // Progress easing speed
  showWeeds: true,         // Dandelion weeds
  showClippings: true,     // Grass clipping particles
  cameraHeight: 3.5,
  cameraDistance: 8,
  // Custom colors (hex)
  overgrownBase: 0x1a3318,
  cutTip: 0x4aba4a,
  // ... any color from the config
});
```

## Performance
- **Desktop**: 60fps with 80K blades
- **Mobile**: Reduce `bladeCount` to 30K-40K for 30fps+
- **GPU instancing**: All blades are a single draw call
- Uses `prefers-reduced-motion` to disable on accessibility preference
