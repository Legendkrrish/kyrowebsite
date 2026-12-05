/* eslint-disable */
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function createOgImage() {
  const width = 1200;
  const height = 630;
  
  const logoBuffer = await sharp('d:/kyro/public/images/kyro-logo.png')
    .resize(400, 400, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const svgOverlay = Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="goldGlow" cx="30%" cy="50%" r="50%" fx="30%" fy="50%">
          <stop offset="0%" stop-color="#E5B842" stop-opacity="0.25" />
          <stop offset="100%" stop-color="#050505" stop-opacity="0" />
        </radialGradient>
        <linearGradient id="goldText" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="50%" stop-color="#F3D079" />
          <stop offset="100%" stop-color="#E5B842" />
        </linearGradient>
      </defs>
      
      <rect width="${width}" height="${height}" fill="#050505" />
      <circle cx="280" cy="315" r="350" fill="url(#goldGlow)" />
      
      <rect x="20" y="20" width="1160" height="590" rx="16" fill="none" stroke="#E5B842" stroke-width="1.5" stroke-opacity="0.3" />
      <line x1="60" y1="60" x2="180" y2="60" stroke="#E5B842" stroke-width="3" />
      
      <text x="530" y="220" font-family="Arial, sans-serif" font-size="20" font-weight="bold" fill="#E5B842" letter-spacing="6">KYRO FOREVER // APEX HUNT</text>
      <text x="530" y="300" font-family="Arial, sans-serif" font-size="64" font-weight="900" fill="url(#goldText)" letter-spacing="4">KYRO ESPORTS</text>
      <text x="530" y="360" font-family="Arial, sans-serif" font-size="22" font-weight="bold" fill="#FFFFFF" letter-spacing="2">ELITE INDIAN ESPORTS ORGANIZATION</text>
      
      <text x="530" y="420" font-family="Arial, sans-serif" font-size="16" fill="#A1A1AA" letter-spacing="1">TIER-1 BGMI • FREE FIRE PRO CIRCUITS • CREATOR NETWORK</text>
      
      <rect x="530" y="460" width="300" height="42" rx="8" fill="#18181B" stroke="#27272A" stroke-width="1" />
      <text x="680" y="487" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="#E5B842" text-anchor="middle" letter-spacing="2">EST. 2026 • JAIPUR, RAJASTHAN</text>
    </svg>
  `);

  await sharp({
    create: {
      width,
      height,
      channels: 4,
      background: { r: 5, g: 5, b: 5, alpha: 1 }
    }
  })
  .composite([
    { input: svgOverlay, top: 0, left: 0 },
    { input: logoBuffer, top: 115, left: 70 }
  ])
  .png()
  .toFile('d:/kyro/public/images/og-image.png');

  console.log('og-image.png created successfully!');
}

createOgImage().catch(err => {
  console.error(err);
  process.exit(1);
});
