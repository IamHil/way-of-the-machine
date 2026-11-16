import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles/global.css";

// No <StrictMode>: the motion engine mounts once and owns the animated DOM.
createRoot(document.getElementById("root")!).render(<App />);
