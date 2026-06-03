import "react";
import Watss from '../assets/icons/whatsapp.png';
import Insta from "../assets/icons/instagram.svg";
const Informacoes = () => {
  return (
    
    <div  className="Informacoes">
      <h1>Quem Somos</h1>
      <p>
        Fundada no ano de 2024, a <strong>Neo Tech</strong> é um e-commerce especializado na venda de computadores montados e hardware de alto desempenho.
        Nosso objetivo é oferecer produtos de qualidade para gamers, streamers e profissionais de tecnologia, sempre prezando pela excelência e inovação.
      </p>

      <p>
        Além do nosso e-commerce, planejamos expandir para uma loja física onde poderemos oferecer um atendimento ainda mais próximo e personalizado.
        Queremos proporcionar não apenas a comodidade da compra online, mas também um contato direto com nossos clientes, garantindo confiança e satisfação.
      </p>

      <p>
        Nosso compromisso é com você! Trabalhamos com os melhores fornecedores e produtos sempre atualizados, além de oferecer um atendimento diferenciado
        e preços competitivos para que sua experiência de compra seja incrível.
      </p>

      <h2>Dados Cadastrais Neo Tech:</h2>
      <p><strong>Razão Social:</strong> Neo Tech E-Commerce LTDA</p>
      <p><strong>CNPJ:</strong> 00.000.000/0001-00</p>
      <p><strong>Inscrição Estadual:</strong> 123456789</p>

      <h2>Endereço:</h2>
      <p><strong>Matriz - Loja Física </strong></p>
      <p>Avenida Principal, 1234</p>
      <p>Bairro Centro - CEP: 00000-000 - Cidade/Estado</p>
      <p><strong>ATENÇÃO:</strong> Não recebemos clientes neste endereço ainda.</p>

      <h2>Horários de Atendimento:</h2>
      <p>Segunda a Sexta: 8h às 12h e das 13h às 18h</p>
      <p><strong>Email:</strong> contato@neotech.com.br</p>
      <p><strong>Redes Sociais:</strong></p>

      <div className="whatsapp-container">
        <a href="https://wa.me/5517997929996" target="_blank" rel="noopener noreferrer" className="whatsapp-button">
          <img src={Watss} className="whatsapp-icon" />
         
        </a>
       
      </div>

      <a href="https://www.instagram.com/neotech.shopp?igsh=bGptNnBsbnM1cDZp" target="_blank" rel="noopener noreferrer" className="instagram-button">
        <img src={Insta} className="instagram-icon" />
       
      </a>
    </div>
  );
};

export default Informacoes;