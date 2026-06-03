import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Insta from "../assets/img/4.png";
import Neo from '../assets/img/4.png';
import SideBar from "./SideBar";
import Foto1 from '../assets/img/33.svg';


const NavBar = () => {
  const navigate = useNavigate();

  const navToLogin = () => navigate('/Login');
  const navToInfo = () => navigate('/Informacoes');
  const navToPromos = () => navigate('/Promocao');
  const navToCarrinho = () => navigate('/Carrinho');
  const navToCadastroProd = () => navigate('/CadastroProd');
  const navToHome = () => navigate('/Home');

  useEffect(() => {
    const dark = localStorage.getItem("dark") === "true";
    if (dark) {
      document.body.classList.add("dark");
    }
  }, []);

  return (
    <nav className="navbar">
      <div className="navbar-container" id="kkk">
        <SideBar />
        
        <img className="imgNavBar" src={Neo} alt="Logo" />
        
        {/* ✅ ESTE É O BOTÃO QUE LEVA PARA HOME */}
        <button className="butonNav" onClick={navToHome}>
          Compre aqui
        </button>

        <button className="butonNav" onClick={navToInfo}>
          Sobre Nós
        </button>

        <button className="butonNav" onClick={navToCadastroProd}>
          Cadastro De Produto
        </button>

        <input
         
          name="search"
          placeholder="Digite o que você procura"
          type="search"
        />
  <input
    type="text"
   className="inputNav"
    placeholder="O que você está procurando? Digite aqui..."
  />
  <button class="search-button">
    🔍
  </button>
        <div className="toggle-switch">
          <label className="switch-label">
            <input
              type="checkbox"
              className="checkbox"
              onChange={() => document.body.classList.toggle("dark")}
            />
            <span className="slider"></span>
          </label>
        </div>

        <button onClick={navToCarrinho} className="icon">
          <img src={Insta} className="icon" alt="Carrinho" />
        </button>

        <button onClick={navToLogin} className="icon">
          <img src={Foto1} width="40" height="50" alt="Login" />
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
