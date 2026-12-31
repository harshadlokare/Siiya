import {createRoot} from "react-dom/client";import Root from "./Root";import "./index.css";
try{sessionStorage.clear()}catch{}
createRoot(document.getElementById("root")!).render(<Root/>);
