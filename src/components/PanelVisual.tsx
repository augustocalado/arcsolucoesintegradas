import React from 'react';
import { ShieldCheck, Zap } from 'lucide-react';

const circuitos = [
  { nome: 'Iluminação', detalhe: '10 A · B' },
  { nome: 'Tomadas gerais', detalhe: '20 A · B' },
  { nome: 'Ar-condicionado', detalhe: '20 A · C' },
  { nome: 'SPDA / DPS', detalhe: 'Protegido' },
  { nome: 'Aterramento', detalhe: 'Medido' },
  { nome: 'Reserva', detalhe: 'Livre' },
];

export default function PanelVisual() {
  return (
    <div className="panel-scene" aria-hidden="true">
      <div className="panel-card">
        <div className="panel-card-head">
          <p>Quadro de distribuição</p>
          <span className="panel-status">Conforme</span>
        </div>

        <div className="breaker-grid">
          {circuitos.map((circuito, index) => (
            <div className="breaker" key={circuito.nome}>
              <span className={`breaker-toggle${index === 5 ? ' off' : ''}`} />
              <span className="breaker-label">
                <strong>{circuito.nome}</strong>
                <span>{circuito.detalhe}</span>
              </span>
            </div>
          ))}
        </div>

        <div className="panel-card-foot">
          <span className="chip">
            <ShieldCheck size={13} /> NBR 5410
          </span>
          <strong>Circuito identificado</strong>
        </div>
      </div>

      <div className="panel-float">
        <Zap size={16} /> Baixa tensão · até 1 kV
      </div>
    </div>
  );
}
