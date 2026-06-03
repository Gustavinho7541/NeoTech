import React, { useState } from "react";

const CadastroComputador = () => {
  const [computadores, setComputadores] = useState([]);
  const [form, setForm] = useState({
    nome: "",
    marca: "",
    processador: "",
    ram: "",
    armazenamento: "",
    placaVideo: "",
    valor: "",
    dataCompra: new Date().toISOString().split("T")[0],
    laboratorio: "LABORATÓRIO 01",
    situacao: "Ativo",
    observacoes: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleCadastrar = (e) => {
    e.preventDefault();
    const novoComputador = { ...form, id: Date.now() };
    setComputadores([...computadores, novoComputador]);
    alert("Computador cadastrado com sucesso!");
    setForm({
      nome: "",
      marca: "",
      processador: "",
      ram: "",
      armazenamento: "",
      placaVideo: "",
      valor: "",
      dataCompra: new Date().toISOString().split("T")[0],
      laboratorio: "LABORATÓRIO 01",
      situacao: "Ativo",
      observacoes: ""
    });
  };

  const handleRemover = (id) => {
    setComputadores((prev) => prev.filter((pc) => pc.id !== id));
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.titulo}>Cadastro de Computador 💻</h2>
        <form onSubmit={handleCadastrar} style={styles.form}>
          <input style={styles.input} type="text" name="nome" placeholder="Nome do Computador" value={form.nome} onChange={handleChange} required />
          <input style={styles.input} type="text" name="marca" placeholder="Marca/Modelo" value={form.marca} onChange={handleChange} required />
          <input style={styles.input} type="text" name="processador" placeholder="Processador" value={form.processador} onChange={handleChange} required />
          <input style={styles.input} type="number" name="ram" placeholder="Memória RAM (GB)" value={form.ram} onChange={handleChange} required />
          <input style={styles.input} type="text" name="armazenamento" placeholder="Armazenamento (ex: SSD 512GB)" value={form.armazenamento} onChange={handleChange} required />
          <input style={styles.input} type="text" name="placaVideo" placeholder="Placa de Vídeo" value={form.placaVideo} onChange={handleChange} required />
          <input style={styles.input} type="number" name="valor" placeholder="Valor (R$)" value={form.valor} onChange={handleChange} required />
          <input style={styles.input} type="date" name="dataCompra" value={form.dataCompra} onChange={handleChange} required />
          <select style={styles.input} name="laboratorio" value={form.laboratorio} onChange={handleChange}>
            <option>LABORATÓRIO 01</option>
            <option>LABORATÓRIO 02</option>
            <option>LABORATÓRIO 03</option>
          </select>
          <div style={styles.radioGroup}>
            <label><input type="radio" name="situacao" value="Ativo" checked={form.situacao === "Ativo"} onChange={handleChange} /> Ativo</label>
            <label><input type="radio" name="situacao" value="Inativo" checked={form.situacao === "Inativo"} onChange={handleChange} /> Inativo</label>
          </div>
          <textarea style={styles.input} name="observacoes" placeholder="Observações" value={form.observacoes} onChange={handleChange} />
          <button style={styles.button}>Cadastrar</button>
        </form>
      </div>

      {computadores.length > 0 && (
        <div style={{ marginTop: "40px", color: "white" }}>
          <h3>Computadores Cadastrados</h3>
          {computadores.map((pc) => (
            <div key={pc.id} style={styles.cardCadastrado}>
              <p><strong>Nome:</strong> {pc.nome}</p>
              <p><strong>Marca:</strong> {pc.marca}</p>
              <p><strong>Processador:</strong> {pc.processador}</p>
              <p><strong>RAM:</strong> {pc.ram} GB</p>
              <p><strong>Armazenamento:</strong> {pc.armazenamento}</p>
              <p><strong>Placa de Vídeo:</strong> {pc.placaVideo}</p>
              <p><strong>Valor:</strong> R$ {Number(pc.valor).toFixed(2)}</p>
              <p><strong>Data de Compra:</strong> {pc.dataCompra}</p>
              <p><strong>Laboratório:</strong> {pc.laboratorio}</p>
              <p><strong>Situação:</strong> {pc.situacao}</p>
              <p><strong>Observações:</strong> {pc.observacoes}</p>
              <button onClick={() => handleRemover(pc.id)} style={styles.btnRemover}>Remover</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
   
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "100px"
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "15px",
    padding: "30px",
    maxWidth: "500px",
    width: "100%",
    border: "3px solid #0094ff",
    textAlign: "center"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px"
  },
  titulo: {
    marginBottom: "20px"
  },
  input: {
    padding: "10px",
    borderRadius: "20px",
    border: "3px solid #0094ff",
    outline: "none",
    fontSize: "16px"
  },
  radioGroup: {
    display: "flex",
    justifyContent: "space-around",
    margin: "10px 0",
    fontSize: "15px"
  },
  button: {
    padding: "10px",
    borderRadius: "20px",
    backgroundColor: "#0094ff",
    color: "#fff",
    border: "none",
    fontSize: "16px",
    cursor: "pointer"
  },
  cardCadastrado: {
    backgroundColor: "#fff",
    color: "#000",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "15px",
    border: "2px solid #0094ff"
  },
  btnRemover: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    marginTop: "10px",
    cursor: "pointer"
  }
};

export default CadastroComputador;
