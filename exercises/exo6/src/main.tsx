import { createRoot } from "react-dom/client";
import { ThePage } from "@/domains/home/pages/home/ThePage";
import "./style.css";

createRoot(document.getElementById("root")!)
	.render(<ThePage />);
