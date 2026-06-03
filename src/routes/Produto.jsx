import Foto1 from "../assets/img/21.png";

const Produto = () => {
  
  return (
    <div className="page">
      <div className="product-card">
        <div className="color-sidebar">
          {['red', 'orange', 'green', 'blue', 'yellow'].map((color) => (
            <div
              key={color}
              className={`color-box ${color}`}
              title={color}
            ></div>
          ))}
        </div>

        
        <div className="product-image">
          <img  className="fotoproduto" src={Foto1} />
        
        </div>
        <div className="product-info">
          <h1>PC Gamer Pichau Abdero, AMD Ryzen 7 5700X, GeForce RTX 4060 8GB, 16GB DDR4, SSD 480GB</h1>

          <div>
            <span className="label">Capacity:</span> 64 GB
          </div>

          <div>
            <span className="label">Available Colors:</span>
           
          </div>

          <button className="buttonPro">Comprar <br /> <span className="faaz">Adicionar ao carrinho</span></button>

          <div className="description">
            <p><strong>Overview:</strong> The iPhone 12 features a 6.1‑inch Super Retina XDR display, A14 Bionic chip, and dual-camera system.</p>
          </div>

          <div className="description">
            <p><strong>Technical Specs:</strong> OLED display, 5G capable, Ceramic Shield, Night mode on all cameras.</p>
          </div>
        </div>
      </div>
      <div className="footerProduto"> 
          <img src={Foto1}  />
        
      </div>
    </div>
  );
};

export default Produto;
