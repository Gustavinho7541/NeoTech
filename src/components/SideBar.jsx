import  { useState } from "react";
import { useNavigate } from "react-router-dom";
import Fotosidebar from '../assets/img/21.png';

const SideBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
/*  */
  return (
    <div>
      <button className="menu-button" onClick={() => setIsOpen(!isOpen)}>
      ☰
      
      </button>
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
      <img id="img2" src={Fotosidebar} width="150"  />
      
        <h2 className="title">Menu</h2>
        <ul>
          <li><a onClick={() => navigate("/")}>Início</a></li>
          <li><a onClick={() => navigate("/Login")}>Minha Conta</a></li>
          <li><a onClick={() => navigate("/Informacoes")}>Sobre Nós</a></li>
        </ul>

        <button className="butonNav" onClick={() => setIsOpen(false)}>
          Fechar
        </button>
      </div>
    </div>
  );
};

export default SideBar;
