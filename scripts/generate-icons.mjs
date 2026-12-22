import satori from 'satori';
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const stix700 = await readFile(
  join(root, 'node_modules/@fontsource/stix-two-text/files/stix-two-text-latin-700-normal.woff')
);

// White initials on the site's link color, matching public/favicon.svg.
const icon = (size) => ({
  type: 'div',
  props: {
    style: {
      width: `${size}px`,
      height: `${size}px`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: '#9b1b30',
      color: '#ffffff',
      fontFamily: 'STIX Two Text',
      fontWeight: 700,
      fontSize: `${Math.round(size * 0.53)}px`,
      lineHeight: 1,
    },
    children: 'EH',
  },
});

const targets = [
  { name: 'apple-touch-icon.png', size: 180 },
  { name: 'icon-192.png', size: 192 },
  { name: 'icon-512.png', size: 512 },
];

for (const { name, size } of targets) {
  const svg = await satori(icon(size), {
    width: size,
    height: size,
    fonts: [{ name: 'STIX Two Text', data: stix700, weight: 700, style: 'normal' }],
  });
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  await writeFile(join(root, 'public', name), png);
  console.log(`wrote ${name} (${size}x${size}, ${png.length} bytes)`);
}
