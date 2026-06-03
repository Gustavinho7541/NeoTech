import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Foto1 from '../assets/img/4121.svg';

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");

  const navCadastro = () => {
    navigate('/Cadastro');
  };

  const navEsqueciSenha = () => {
    navigate('/EsqueciSenha');
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3333/users/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password: senha
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Login realizado com sucesso!");
        console.log("Token:", data.token);
        // Salvar o token no localStorage, se quiser:
        localStorage.setItem("token", data.token);
        // Redirecionar para página principal
        navigate('/');
      } else {
        alert("❌ Erro: " + data.error);
      }
    } catch (error) {
      console.error("Erro ao fazer login:", error);
      alert("❌ Erro ao conectar com a API.");
    }
  };

  return (
    <div id="containerLogin">
      <form className="form" onSubmit={handleLogin}>
        <div id="ss">
          <img src={Foto1} width="150" height="150" alt="Logo NeoTech" />
          <h2>Bem-vindo(a) de volta</h2>
        </div>

        <p>Olá! Se você já comprou na loja da NeoTech antes, <br /> por favor, informe seu e-mail e senha.</p>

        <div id="ss">
          <input
            className="inputLogin"
            type="email"
            placeholder="Digite seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength="50"
            required
          />
        </div>

        <div id="ss">
          <input
            className="inputLogin"
            type="password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>

        <input className="buttonLogin" type="submit" value="Sign In" />

        <div id="ss" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px' }}>
          <span>
            <a className="Login" href="#" onClick={navEsqueciSenha}>
              Esqueci Minha Senha
            </a>
          </span>
          <span>
            <a className="Login" href="#" onClick={navCadastro}>
              Criar Conta
            </a>
          </span>
        </div>
      </form>
    </div>
  );
};

export default Login;