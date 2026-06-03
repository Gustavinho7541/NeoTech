import React from "react";
import { useNavigate } from "react-router-dom";
import foto1 from "../assets/img/NEO.jpg";
import banner from '../assets/img/NeoTech.png';

const Home = () => {
  const navigate = useNavigate();

  const produtos = Array.from({ length: 12 }, (_, index) => ({
    id: index + 1,
    nome: `Computador ${index + 1}`,
    descricao: `Computador ideal para diversas tarefas, incluindo games e trabalho.`,
    preco: 3000 + index * 100,
    imagem: foto1,
    hashtag: index % 2 === 0 ? "#gamer" : "#streamer",
  }));

  const handleComprar = (produto) => {
    console.log("Produto adicionado ao carrinho:", produto);
    navigate("/Carrinho");
  };

  return (
    <>
      {/* Banner em tela cheia abaixo da navbar */}
      <div style={{ width: "100vw", margin: "0", padding: "0px" }}>
        <img
          src={banner}
          alt="Banner NeoTech"
          style={{
            width: "100%",
            height: "auto",
            maxHeight: "400px",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>

      <div className="home-container" style={{ padding: "20px" }}>
        <h1 style={{ textAlign: "center" }}>Catálogo de PCs NeoTech 💻</h1>

        <div
          className="produtos-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
            marginTop: "30px",
          }}
        >
          {produtos.map((produto) => (
            <div
              key={produto.id}
              className="card-produto"
              style={{
                background: "#fff",
                padding: "15px",
                borderRadius: "10px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                textAlign: "center",
              }}
            >
              <img
                src={produto.imagem}
                alt={produto.nome}
                style={{ width: "100%", borderRadius: "8px" }}
              />
              <h3>{produto.nome}</h3>
              <p>{produto.descricao}</p>
              <p><strong>Preço:</strong> R$ {produto.preco.toFixed(2)}</p>
              <p style={{ color: "#0077ff" }}>{produto.hashtag}</p>
              <button
                className="btn-comprar"
                onClick={() => handleComprar(produto)}
                style={{
                  backgroundColor: "#007bff",
                  color: "#fff",
                  padding: "8px 15px",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Comprar
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Home;
