import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { quoteMessage, whatsappLink } from '@/data/site';

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={whatsappLink(quoteMessage())}
      target="_blank"
      rel="noreferrer"
      aria-label="Falar com a ARC pelo WhatsApp"
    >
      <WhatsAppIcon size={30} color="#ffffff" />
    </a>
  );
}
