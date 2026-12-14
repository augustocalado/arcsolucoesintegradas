import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

type LogoProps = {
  light?: boolean;
  href?: string;
  /** Altura em pixels. O header usa 58, o footer 50. */
  size?: number;
};

export default function Logo({ light = false, href = '/', size = 58 }: LogoProps) {
  return (
    <Link href={href} className="brand" aria-label="ARC — página inicial">
      <Image
        src={light ? '/images/logo_arc_dark_bg.png' : '/images/logo_arc.png'}
        alt="ARC"
        width={435}
        height={291}
        priority={!light}
        style={{ height: `${size}px`, width: 'auto', objectFit: 'contain' }}
      />
    </Link>
  );
}
