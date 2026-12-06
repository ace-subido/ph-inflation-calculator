import { createRoot } from "react-dom/client"

import "sanitize.css"
import "./styles/main.scss"
import App from "./components/App"

createRoot(document.getElementById("root")).render(<App />)
