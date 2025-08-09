import React, { useState } from 'react';

export default function App() {
  const [user, setUser] = useState(null);

  const login = () => setUser({ name: 'Aluno Demo' });
  const logout = () => setUser(null);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: 20 }}>
      {!user ? (
        <>
          <h1>Login - Catalisador 30 Dias</h1>
          <button onClick={login}>Entrar</button>
        </>
      ) : (
        <>
          <h1>Bem-vindo, {user.name}</h1>
          <button onClick={logout}>Sair</button>
        </>
      )}
    </div>
  );
}
