import { MantineProvider } from "@mantine/core";
import { RouterProvider } from "@tanstack/react-router";
import { createRoot } from "react-dom/client";
import { router } from "@/router";
import "@mantine/core/styles.css";
import "./style.css";

createRoot(document.getElementById("root")!).render(
	<MantineProvider>
		<RouterProvider router={router} />
	</MantineProvider>,
);
