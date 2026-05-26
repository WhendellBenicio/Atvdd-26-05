import { useState, useEffect } from "react";
import "./App.css"; // Garante que o CSS seja aplicado

// ─── CARD 1 — Contador ───────────────────────────────────────
function CardContador() {
  const [contador, setContador] = useState(0);

  return (
    <div className="div">
      <h2>1. Contador</h2>
      <p className="numero">{contador}</p>
      <div className="botoes">
        <button className="btn-verde" onClick={() => setContador(contador + 1)}>+</button>
        <button className="btn-vermelho" onClick={() => setContador(contador > 0 ? contador - 1 : 0)}>-</button>
      </div>
      {contador === 0 && <p className="aviso"> Não é possível ir abaixo de 0!</p>}
    </div>
  );
}

// ─── CARD 2 — Like do Instagram ──────────────────────────────
function CardLike() {
  const [curtidas, setCurtidas] = useState(0);
  const [curtido, setCurtido] = useState(false);

  function handleCurtir() {
    if (curtido) {
      setCurtidas(curtidas - 1);
      setCurtido(false);
    } else {
      setCurtidas(curtidas + 1);
      setCurtido(true);
    }
  }

  return (
    <div className={`div ${curtido ? "curtido" : ""}`}>
      <h2>2. Like do Instagram</h2>
      <p className="curtidas"> Curtidas: {curtidas}</p>
      <button className="btn-curtir" onClick={handleCurtir}>
        {curtido ? " Descurtir" : " Curtir"}
      </button>
      {curtido && <p className="destaque"> Você curtiu!</p>}
    </div>
  );
}

// ─── CARD 3 — Mostrar/Ocultar Texto ──────────────────────────
function CardTexto() {
  const [visivel, setVisivel] = useState(false);

  return (
    <div className="div">
      <h2>3. Mostrar/Ocultar Texto</h2>
      <button className="btn-expandir" onClick={() => setVisivel(!visivel)}>
        {visivel ? " Ocultar mensagem" : " Mostrar mensagem"}
      </button>
      {visivel && (
        <p className="mensagem"> Olá! Essa mensagem estava escondida!</p>
      )}
    </div>
  );
}

// ─── CARD 4 — Troca de Cor ────────────────────────────────────
function CardCor() {
  const [fundoEscuro, setFundoEscuro] = useState(false);
  const [textoVermelho, setTextoVermelho] = useState(false);

  return (
    <div className="div" style={{ backgroundColor: fundoEscuro ? "#222" : "white" }}>
      <h2 style={{ color: textoVermelho ? "red" : "#111" }}>4. Troca de Cor</h2>
      <p style={{ color: textoVermelho ? "red" : "#333" }}>
        Texto de exemplo para mudar a cor!
      </p>
      <div className="botoes">
        <button className="btn-expandir" onClick={() => setFundoEscuro(!fundoEscuro)}>
          {fundoEscuro ? " Fundo claro" : " Fundo escuro"}
        </button>
        <button className="btn-vermelho" onClick={() => setTextoVermelho(!textoVermelho)}>
          {textoVermelho ? " Texto preto" : " Texto vermelho"}
        </button>
      </div>
    </div>
  );
}

// ─── CARD 5 — Campo de Nome ───────────────────────────────────
function CardNome() {
  const [nome, setNome] = useState("");

  return (
    <div className="div">
      <h2>5. Campo de Nome</h2>
      <input
        className="input-nome"
        type="text"
        placeholder="Digite seu nome..."
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      {nome && <p className="mensagem"> Seja bem-vindo, <strong>{nome}</strong>!</p>}
    </div>
  );
}

// ─── CARD 6 — Atualizar Título da Página ─────────────────────
function CardTitulo() {
  const [contador, setContador] = useState(0);

  useEffect(() => {
    document.title = `Contador: ${contador}`;
  }, [contador]);

  return (
    <div className="div">
      <h2>6. Título da Página</h2>
      <p className="numero">{contador}</p>
      <p className="aviso"> Veja o título da aba mudar!</p>
      <div className="botoes">
        <button className="btn-verde" onClick={() => setContador(contador + 1)}>+</button>
        <button className="btn-vermelho" onClick={() => setContador(contador > 0 ? contador - 1 : 0)}>-</button>
      </div>
    </div>
  );
}

// ─── CARD 7 — Mensagem no Console ────────────────────────────
function CardConsole() {
  const [nome, setNome] = useState("");

  useEffect(() => {
    if (nome !== "") {
      console.log(`Estado mudou! Nome atual: ${nome}`);
    }
  }, [nome]);

  return (
    <div className="div">
      <h2>7. Mensagem no Console</h2>
      <p className="aviso">Abra o console (F12) e veja as mensagens!</p>
      <input
        className="input-nome"
        type="text"
        placeholder="Digite algo..."
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      {nome && <p className="mensagem">Você digitou: <strong>{nome}</strong></p>}
    </div>
  );
}

// ─── CARD 8 — Simular Carregamento ───────────────────────────
function CardCarregamento() {
  const [carregando, setCarregando] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCarregando(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="div">
      <h2>8. Simular Carregamento</h2>
      {carregando ? (
        <p className="carregando"> Carregando...</p>
      ) : (
        <p className="mensagem"> Bem-vindo!</p>
      )}
    </div>
  );
}


export default function Atvdd() {
  return (
    <div className="app">
      <CardContador />
      <CardLike />
      <CardTexto />
      <CardCor />
      <CardNome />
      <CardTitulo />
      <CardConsole />
      <CardCarregamento />
    </div>
  );
}