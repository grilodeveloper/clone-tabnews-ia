import dynamic from "next/dynamic";
import { useEffect } from "react";

// Carregado só no navegador, depois da hidratação: tira a lib do bundle
// inicial e usa o tamanho da janela como padrão (width/height).
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

const agentColors = ['#6366f1','#10b981','#f59e0b','#ef4444','#0ea5e9']

function MiniAgent({ color, delay }) {
  return (
    <div className="agent" style={{ animationDelay: `${delay}s` }}>
      <div className="antenna" style={{ background: color }} />
      <div className="head" style={{ background: color }}>
        <span className="eye" />
        <span className="eye" />
      </div>
      <div className="body" style={{ background: color }} />
    </div>
  );
}

export default function Home() {
  // Erro de lint proposital: hook chamado dentro de uma condição.
  if (agentColors.length > 0) {
    useEffect(() => {});
  }

  return (
    <main>
      <Confetti recycle={false} numberOfPieces={400} />

      <h1>Projeto em Construção</h1>
      <p>
        Estudando AI com Filipe Deschamps para melhor performance e
        produtividade em programação
      </p>

      <div className="agents">
        {agentColors.map((color, i) => (
          <MiniAgent key={color} color={color} delay={i * 0.2} />
        ))}
      </div>

      <style>{`
        body {
          margin: 0;
          font-family: sans-serif;
          background: #f8fafc;
          color: #0f172a;
        }
        main {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          text-align: center;
          padding: 0 16px;
          box-sizing: border-box;
        }
        h1 {
          margin: 0 0 12px;
          font-size: 2.5rem;
        }
        p {
          margin: 0 0 48px;
          max-width: 520px;
          font-size: 1.2rem;
          color: #475569;
        }
        .agents {
          display: flex;
          gap: 24px;
        }
        .agent {
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: bounce 1.2s ease-in-out infinite;
        }
        .antenna {
          width: 4px;
          height: 10px;
          border-radius: 2px;
          animation: blink 1.2s steps(1) infinite;
        }
        .head {
          width: 40px;
          height: 30px;
          border-radius: 8px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
        }
        .eye {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #fff;
          animation: look 3s ease-in-out infinite;
        }
        .body {
          width: 28px;
          height: 22px;
          margin-top: 3px;
          border-radius: 6px 6px 10px 10px;
          opacity: 0.8;
        }
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-16px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.3; }
        }
        @keyframes look {
          0%, 40%, 100% { transform: translateX(0); }
          50%, 70% { transform: translateX(2px); }
          80%, 90% { transform: translateX(-2px); }
        }
        @media (prefers-color-scheme: dark) {
          body { background: #0f172a; color: #f1f5f9; }
          p { color: #94a3b8; }
        }
      `}</style>
    </main>
  );
}
