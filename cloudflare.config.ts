import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "warzone-website",
		compatibilityDate: "2026-12-10",
		compatibilityFlags: [
			"nodejs_compat",
		]
	}
});
