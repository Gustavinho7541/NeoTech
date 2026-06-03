import { useState } from "react";
import Foto2 from '../assets/img/gamer.svg';

const Cadastro = () => {
  const [cpf, setCpf] = useState("");
  const [type, setType] = useState("text");

  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [email, setEmail] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [password, setPassword] = useState("");

  const formatarCPF = (value) => {
    value = value.replace(/\D/g, "");
    if (value.length <= 3) {
      return value.replace(/(\d{3})(\d{0,})/, "$1.$2");
    } else if (value.length <= 6) {
      return value.replace(/(\d{3})(\d{3})(\d{0,})/, "$1.$2.$3");
    } else if (value.length <= 9) {
      return value.replace(/(\d{3})(\d{3})(\d{3})(\d{0,})/, "$1.$2.$3-$4");
    } else {
      return value.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4");
    }
  };

  const handleCpfChange = (e) => {
    const formattedCpf = formatarCPF(e.target.value);
    setCpf(formattedCpf);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Remove a máscara do CPF
    const cpfLimpo = cpf.replace(/\D/g, "");

    try {
      const response = await fetch("http://localhost:3333/users/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: `${nome} ${sobrenome}`,
          email,
          password,
          cpf: cpfLimpo,
          birthDate: new Date(nascimento).toISOString()
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("✅ Cadastro realizado com sucesso!");
      } else {
        alert(`❌ Erro: ${data.error || "Erro desconhecido"}`);
      }
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
      alert("❌ Erro ao conectar com a API.");
    }
  };

  return (
    <div className="containerCadastro">
      <div id="ss">
        <img src={Foto2} width="150" height="150" />
        <h2>Crie sua conta pessoal.</h2>
      </div>

      <form className="form" onSubmit={handleSubmit}>
        <div id="ss">
          <input
            required
            className="inputCadastro"
            type="text"
            placeholder="Seu Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>
        <div id="ss">
          <input
            required
            className="inputCadastro"
            type="text"
            placeholder="Sobrenome"
            value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)}
          />
        </div>
        <div id="ss">
          <input
            className="inputCadastro"
            type="text"
            placeholder="CPF"
            value={cpf}
            onChange={handleCpfChange}
            maxLength="14"
          />
        </div>
        <div id="ss">
          <input
            required
            className="inputCadastro"
            type="email"
            placeholder="E-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div id="ss">
          <input
            required
            className="inputCadastro"
            type={type}
            placeholder="Data de nascimento"
            value={nascimento}
            onChange={(e) => setNascimento(e.target.value)}
            onFocus={() => setType("date")}
            onBlur={(e) => {
              if (!e.target.value) setType("text");
            }}
            maxLength="10"
          />
        </div>
        <div id="ss">
          <input
            required
            className="inputCadastro"
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <input className="buttonLogin" type="submit" value="Sign In" />
      </form>
    </div>
  );
};

export default Cadastro;
