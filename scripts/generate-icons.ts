import * as fs from 'fs';
import * as path from 'path';

// SVG icon: dark bg with cyan lightning bolt / timer symbol
const createSVG = (size: number) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="80" fill="#0A0A0F"/>
  <defs>
    <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#00F0FF;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#00A8FF;stop-opacity:1" />
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="8" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <!-- Lightning bolt / timer symbol -->
  <g filter="url(#glow)">
    <polygon points="280,80 180,280 250,280 220,432 340,220 270,220 310,80" fill="url(#g)" opacity="0.9"/>
  </g>
  <!-- Outer ring -->
  <circle cx="256" cy="256" r="220" fill="none" stroke="#00F0FF" stroke-width="8" opacity="0.2"/>
  <circle cx="256" cy="256" r="220" fill="none" stroke="#00F0FF" stroke-width="8" stroke-dasharray="200 1200" stroke-linecap="round" opacity="0.6"/>
</svg>`;

const SIZES = [72, 96, 128, 144, 152, 192, 384, 512];
const iconsDir = path.resolve(__dirname, '..', 'public', 'icons');

async function main() {
  console.log('Generating PWA icons...');

  fs.mkdirSync(iconsDir, { recursive: true });

  // Try to use sharp if available
  let sharp: any;
  try {
    sharp = (await import('sharp')).default;
  } catch {
    console.log('sharp not available, generating SVG icons only');
    sharp = null;
  }

  for (const size of SIZES) {
    const svg = createSVG(size);
    const svgPath = path.join(iconsDir, `icon-${size}x${size}.svg`);
    const pngPath = path.join(iconsDir, `icon-${size}x${size}.png`);

    fs.writeFileSync(svgPath, svg);

    if (sharp) {
      try {
        await sharp(Buffer.from(svg))
          .resize(size, size)
          .png()
          .toFile(pngPath);
        console.log(`  ✓ Generated: icon-${size}x${size}.png`);
      } catch (err) {
        console.log(`  ⚠ PNG failed for ${size}x${size}, SVG available`);
      }
    } else {
      console.log(`  ✓ Generated: icon-${size}x${size}.svg`);
    }
  }

  // Also create a simple favicon
  const faviconSvg = createSVG(32);
  const publicDir = path.resolve(__dirname, '..', 'public');
  fs.writeFileSync(path.join(publicDir, 'favicon.svg'), faviconSvg);
  console.log('  ✓ Generated: favicon.svg');

  console.log('\nDone! Icons saved to public/icons/');
  if (!sharp) {
    console.log('Tip: Install sharp (npm i -D sharp) to also generate PNG icons.');
  }
}

main();
