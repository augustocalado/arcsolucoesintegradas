import React from 'react';
import {
  Cable,
  ClipboardCheck,
  LampCeiling,
  PlugZap,
  Ruler,
  ShieldCheck,
  Siren,
  PanelsTopLeft,
  Wrench,
} from 'lucide-react';
import type { ServiceIconKey } from '@/data/seo-pages';

const icons = {
  cable: Cable,
  wrench: Wrench,
  shield: ShieldCheck,
  panel: PanelsTopLeft,
  plug: PlugZap,
  lamp: LampCeiling,
  clipboard: ClipboardCheck,
  ruler: Ruler,
  siren: Siren,
} as const;

type Props = {
  name: ServiceIconKey;
  size?: number;
  strokeWidth?: number;
};

export default function ServiceIcon({ name, size = 26, strokeWidth = 1.8 }: Props) {
  const Icon = icons[name] ?? ZapFallback;
  return <Icon size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}

function ZapFallback(props: { size?: number; strokeWidth?: number }) {
  return <ShieldCheck {...props} />;
}
