import { Link } from "@tanstack/react-router";
import { Button, Textarea, TextInput } from "@mantine/core";
import { listRoute } from "../list/router";
import { usePage } from "./composables/usePage";

export function ThePage() {
	const page = usePage();

	return (
		<main>
			<Link to={listRoute.to}>← Retour aux articles</Link>
			<h1>Créer un article</h1>
			<form noValidate onSubmit={page.submit}>
				<TextInput
					label="Titre"
					value={page.form.title.value}
					onChange={(event) => {
						page.form.title.value = event.currentTarget.value;
					}}
					error={page.form.errors.value.title}
				/>
				<Textarea
					label="Contenu"
					value={page.form.content.value}
					onChange={(event) => {
						page.form.content.value = event.currentTarget.value;
					}}
					error={page.form.errors.value.content}
					minRows={6}
				/>
				<Button type="submit">Créer</Button>
			</form>
		</main>
	);
}
