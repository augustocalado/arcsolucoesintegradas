import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'ARC — instalação, manutenção e SPDA em baixa tensão';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const logoFile = await readFile(join(process.cwd(), 'public/images/logo_arc_dark_bg.png'));
  const logo = `data:image/png;base64,${logoFile.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #081426 0%, #0d2140 55%, #0f5be0 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <img src={logo} alt="" width={244} height={163} style={{ objectFit: 'contain' }} />

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              color: '#ffb020',
              fontSize: '20px',
              fontWeight: 700,
              letterSpacing: '4px',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Baixa tensão · até 1 kV
          </span>
          <span
            style={{
              color: '#ffffff',
              fontSize: '64px',
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '-2px',
              maxWidth: '960px',
            }}
          >
            Instalação, manutenção e SPDA
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '16px',
            color: 'rgba(255,255,255,0.8)',
            fontSize: '22px',
          }}
        >
          <span>NBR 5410</span>
          <span style={{ color: 'rgba(255,255,255,0.35)' }}>·</span>
          <span>NBR 5419</span>
          <span style={{ color: 'rgba(255,255,255,0.35)' }}>·</span>
          <span>Guarulhos e São José dos Campos</span>
        </div>
      </div>
    ),
    size
  );
}
