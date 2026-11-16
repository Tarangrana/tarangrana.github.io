import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import { InkProvider } from "@/lib/ink/react"
import "./index.css"
import App from "./App.tsx"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <InkProvider>
      <App />
    </InkProvider>
  </StrictMode>,
)
