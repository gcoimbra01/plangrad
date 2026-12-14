import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import posthog from "posthog-js";
import { PostHogProvider } from "@posthog/react";

import App from "./App";
import { rastreio } from "./rastreio";
import { aplicarExemplo } from "./exemploTeste";

// Links de teste: ?exemplo=aulas monta um aluno inventado (src/exemploTeste.js).
// Nunca roda no site oficial.
try {
  aplicarExemplo(window.location, localStorage, window.history);
} catch (e) {
  // localStorage bloqueado: segue sem o exemplo
}

// PostHog (analytics de produto). A chave é injetada por variável de ambiente:
//   - local:  arquivo .env (REACT_APP_PUBLIC_POSTHOG_KEY / _HOST)
//   - Vercel: painel do projeto > Settings > Environment Variables
// O init só roda se a chave existir, então o app segue funcionando sem ela.
const posthogKey = process.env.REACT_APP_PUBLIC_POSTHOG_KEY;
if (posthogKey) {
  posthog.init(posthogKey, {
    api_host:
      process.env.REACT_APP_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com",
    defaults: "2026-01-30",
  });
  // Eventos próprios (src/rastreio.js): todo evento leva o ambiente
  // (producao/teste/local) e, com ?interno=1, a marca de tráfego interno.
  rastreio.conectar(posthog, {
    hostname: window.location.hostname,
    search: window.location.search,
  });
}

// Conferir os eventos sem o PostHog: no console do navegador,
// localStorage.setItem("plangrad_debug_eventos", "1") e recarregar.
try {
  rastreio.ativarDebug(localStorage.getItem("plangrad_debug_eventos") === "1");
} catch (e) {
  // localStorage bloqueado: segue sem debug
}

// Evento agendado ("parou de mexer") sai na hora se a pessoa fechar a página
// ou trocar de aba do navegador, para não se perder.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") rastreio.descarregar();
});

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <PostHogProvider client={posthog}>
      <App />
    </PostHogProvider>
  </StrictMode>
);
