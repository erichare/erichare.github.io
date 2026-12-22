import fs from 'node:fs/promises';
import path from 'node:path';
import type { APIRoute } from 'astro';
import satori from 'satori';
import sharp from 'sharp';

export const prerender = true;

const font = (weight: number) =>
  fs.readFile(
    path.resolve(`node_modules/@fontsource/stix-two-text/files/stix-two-text-latin-${weight}-normal.woff`)
  );

export const GET: APIRoute = async () => {
  const [stix400, stix500] = await Promise.all([font(400), font(500)]);

  const element = {
    type: 'div',
    props: {
      style: {
        width: '1200px',
        height: '630px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '84px 96px 72px',
        background: '#ffffff',
        color: '#141414',
        fontFamily: 'STIX Two Text',
        fontSize: '38px',
        lineHeight: 1.4,
      },
      children: [
        {
          type: 'div',
          props: {
            style: { display: 'flex', flexDirection: 'column' },
            children: [
              {
                type: 'div',
                props: {
                  style: { fontSize: '104px', fontWeight: 500, lineHeight: 1.1, marginBottom: '28px' },
                  children: 'Eric Hare',
                },
              },
              { type: 'div', props: { children: 'Software engineer and statistician' } },
              { type: 'div', props: { children: 'Core maintainer of Langflow at IBM' } },
            ],
          },
        },
        {
          type: 'div',
          props: {
            style: { paddingTop: '24px', borderTop: '2px solid #141414', color: '#9b1b30', display: 'flex' },
            children: 'erichare.me',
          },
        },
      ],
    },
  };

  const svg = await satori(element as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'STIX Two Text', data: stix400, weight: 400, style: 'normal' },
      { name: 'STIX Two Text', data: stix500, weight: 500, style: 'normal' },
    ],
  });

  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
