import { useRouteBuilder } from "@duplojs/http";
import { reservations } from "../database";

export const findManyReservation = useRouteBuilder("POST", "/find-many-reservation")
	.handler(
		(__, { response }) => response.ok("reservation.findMany", reservations),
	);
