export default {
	scripts: {
		// Vite for VanillaJS with Tailwind
		"tail-watch":
			"npx tailwindcss -i ./src/input.css -o ./dist/output.css --watch",
		build: "vite build",

		// Nodemon
		server: "nodemon server.js",

		// Nodemon with typescript

		// With Nodemon config
		server:
			'nodemon --watch "src/**" --ext "ts,json" --ignore "src/**/*.spec.ts" --exec "ts-node src/index.ts"',

		// with nodemon config
		dev: "nodemon",
		build: "npm install && rimraf ./build && tsc",
		start: "node build/index.ts",
	},

	// Nodemon Config for typescript
	nodemonConfig: {
		crash: "kill-port 3000",
		restart: "kill-port 3000",
		watch: ["src/**"],
		ext: "ts,json",
		exec: "npx ts-node src/index.ts",
		ignore: ["src/**/*.spec.ts"],
		delay: 2500,
	},
};
