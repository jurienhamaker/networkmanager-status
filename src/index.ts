export default {
	async fetch(request): Promise<Response> {
		const response = new Response("NetworkManager is online");
		response.headers.set("X-NetworkManager-Status", "online");

		return response;
	},
} satisfies ExportedHandler;
