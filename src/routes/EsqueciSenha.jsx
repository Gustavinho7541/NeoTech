// src/pages/EsqueciSenha.jsx
import React, { useState } from 'react';
import emailjs from '@emailjs/browser';

const EsqueciSenha = () => {
  const [email, setEmail] = useState('');
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email) {
      setErro('Digite seu e-mail');
      return;
    }

    try {
      await emailjs.send(
        'seu_service_id',        // Coloque aqui seu SERVICE ID
        'seu_template_id',       // Coloque aqui seu TEMPLATE ID
        { email_usuario: email },
        'seu_public_key'         // Coloque aqui sua PUBLIC KEY
      );

      setEnviado(true);
      setErro('');
    } catch (error) {
      console.error(error);
      setErro('Erro ao enviar o e-mail. Tente novamente.');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '100px auto', textAlign: 'center' }}>
      <h2>Esqueci a Senha</h2>
      {enviado ? (
        <p style={{ color: 'green' }}>
          Um link de redefinição foi enviado para o seu e-mail!
        </p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              marginBottom: '10px',
              fontSize: '16px',
            }}
          />
          <button
            type="submit"
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: '#4caf50',
              color: 'white',
              fontSize: '16px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Enviar link
          </button>
          {erro && <p style={{ color: 'red', marginTop: '10px' }}>{erro}</p>}
        </form>
      )}
    </div>
  );
};

export default EsqueciSenha;
