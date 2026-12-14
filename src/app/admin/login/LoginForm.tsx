'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { entrar, type EstadoLogin } from '../actions';

const inicial: EstadoLogin = { erro: '' };

export default function LoginForm({ next }: { next: string }) {
  const [estado, formAction, pendente] = useActionState(entrar, inicial);
  const [senha, setSenha] = useState('');
  const [visivel, setVisivel] = useState(false);
  const [erroVisivel, setErroVisivel] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setErroVisivel(Boolean(estado.erro));
    if (estado.erro) {
      setSenha('');
      inputRef.current?.focus();
    }
  }, [estado]);

  return (
    <form action={formAction} className="login-form">
      <input type="hidden" name="next" value={next} />

      <div className="field">
        <label htmlFor="senha">Senha</label>
        <div className="login-input">
          <Lock size={16} aria-hidden="true" />
          <input
            ref={inputRef}
            id="senha"
            name="senha"
            type={visivel ? 'text' : 'password'}
            value={senha}
            onChange={(evento) => {
              setSenha(evento.target.value);
              setErroVisivel(false);
            }}
            autoComplete="current-password"
            autoFocus
            required
            placeholder="••••••••"
            aria-describedby={erroVisivel ? 'login-erro' : undefined}
          />
          <button
            type="button"
            className="login-eye"
            onClick={() => setVisivel((atual) => !atual)}
            aria-label={visivel ? 'Ocultar senha' : 'Mostrar senha'}
            title={visivel ? 'Ocultar senha' : 'Mostrar senha'}
          >
            {visivel ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      {erroVisivel && (
        <p className="login-erro" id="login-erro" role="alert">
          {estado.erro}
        </p>
      )}

      <button type="submit" className="btn btn-primary" style={{ width: '100%' }} disabled={pendente}>
        {pendente ? 'Entrando…' : 'Entrar'}
      </button>
    </form>
  );
}
