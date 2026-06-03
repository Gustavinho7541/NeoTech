import React, { useState } from "react";

const Carrinho = () => {
  const [itens, setItens] = useState([]);
  const [cupom, setCupom] = useState("");
  const [cep, setCep] = useState("");

  const adicionarItem = () => {
    const novoItem = {
      id: Date.now(),
      nome: "Computador Gamer",
      preco: 3500,
    };
    setItens((prev) => [...prev, novoItem]);
  };

  const removerItem = (id) => {
    setItens((prev) => prev.filter((item) => item.id !== id));
  };

  const total = itens.reduce((soma, item) => soma + item.preco, 0);
  const desconto = cupom.toLowerCase() === "neotech10" ? total * 0.1 : 0;
  const totalComDesconto = total - desconto;

  return (
    <div style={styles.container}>
      <h1 style={styles.titulo}>MEU CARRINHO</h1>

      <div style={styles.carrinhoBox}>
        <div style={styles.colunaItens}>
          <h3 style={styles.subtitulo}>Produto</h3>

          {itens.length === 0 ? (
            <p style={{ color: "#fff" }}>Seu carrinho está vazio.</p>
          ) : (
            itens.map((item) => (
              <div key={item.id} style={styles.item}>
                <div style={styles.itemInfo}>
                  <span>{item.nome}</span>
                  <strong>R$ {item.preco.toFixed(2)}</strong>
                </div>
                <button
                  onClick={() => removerItem(item.id)}
                  style={styles.remover}
                >
                  Remover
                </button>
              </div>
            ))
          )}

          <button onClick={adicionarItem} style={styles.btnAdicionar}>
            Adicionar Computador
          </button>
        </div>

        <div style={styles.colunaResumo}>
          <h3 style={styles.subtitulo}>Resumo</h3>

          <p style={styles.resumoText}>
            Subtotal: R$ {total.toFixed(2)}
          </p>

          {desconto > 0 && (
            <p style={styles.resumoText}>
              Desconto aplicado: -R$ {desconto.toFixed(2)}
            </p>
          )}

          <p style={{ ...styles.resumoText, fontWeight: "bold", fontSize: "20px" }}>
            Total: R$ {totalComDesconto.toFixed(2)}
          </p>

          <input
            type="text"
            placeholder="Cupom de desconto"
            value={cupom}
            onChange={(e) => setCupom(e.target.value)}
            style={styles.inputEstilo}
          />

          <input
            type="text"
            placeholder="CEP"
            value={cep}
            onChange={(e) => setCep(e.target.value)}
            style={styles.inputEstilo}
          />

          <button
            onClick={() => alert("Compra finalizada!")}
            style={styles.btnFinalizar}
          >
            Finalizar Pedido
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px 20px",
    color: "#fff",
    fontFamily: "sans-serif",
  },
  titulo: {
    fontSize: "30px",
    textAlign: "center",
    color: "#ffffff",
    marginBottom: "40px",
  },
  carrinhoBox: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    maxWidth: "1000px",
    margin: "0 auto",
    gap: "20px",
  },
  colunaItens: {
    flex: "1",
    minWidth: "300px",
    background: "#3a3a3a",
    padding: "20px",
    borderRadius: "10px",
  },
  colunaResumo: {
    flex: "1",
    minWidth: "300px",
    background: "#3a3a3a",
    padding: "20px",
    borderRadius: "10px",
  },
  subtitulo: {
    fontSize: "20px",
    marginBottom: "15px",
    color: "#00aeff",
  },
  item: {
    backgroundColor: "#444",
    padding: "10px",
    borderRadius: "10px",
    marginBottom: "10px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  itemInfo: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  remover: {
    backgroundColor: "#ff4d4f",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  btnAdicionar: {
    backgroundColor: "#007bff",
    color: "#fff",
    border: "2px solid #007bff",
    padding: "12px",
    borderRadius: "15px",
    width: "100%",
    marginTop: "20px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "15px",
  },
  btnFinalizar: {
    backgroundColor: "#00c851",
    border: "2px solid #00c851",
    color: "white",
    padding: "15px",
    width: "100%",
    marginTop: "15px",
    borderRadius: "15px",
    fontWeight: "bold",
    fontSize: "16px",
    cursor: "pointer",
    transition: "0.3s",
  },
  inputEstilo: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "15px",
    border: "2px solid #00aeff",
    outline: "none",
    fontSize: "14px",
  },
  resumoText: {
    marginBottom: "10px",
    fontSize: "16px",
  },
};

export default Carrinho;
