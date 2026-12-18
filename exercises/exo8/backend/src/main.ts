import { createHub, routeStore } from "@duplojs/http";
import { corsPlugin } from "@duplojs/http/cors";
import { createHttpServer } from "@duplojs/http/node";

import "./routes";

const hub = createHub({ environment: "DEV" })
	.plug(
		corsPlugin({
			allowOrigin: ["http://localhost:3380"],
			allowHeaders: true,
			allowMethods: true,
			exposeHeaders: ["information", "predicted"],
		}),
	)
	.register(routeStore.getAll());

await createHttpServer(hub, {
	host: "localhost",
	port: 3381,
});
