import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import posthog from "posthog-js";
import { PostHogProvider } from "@posthog/react";

import App from "./App";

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
}

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <PostHogProvider client={posthog}>
      <App />
    </PostHogProvider>
  </StrictMode>
);
