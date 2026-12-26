#!/usr/bin/env bun
import { render } from "ink";
import App from "./ui/app";

const state = globalThis as { closeUi?: () => void };
state.closeUi?.();
let reloading = false;

const app = render(<App />, { alternateScreen: true });
state.closeUi = () => {
	reloading = true;
	app.unmount();
};

app.waitUntilExit().then(() => {
	if (!reloading) process.exit();
});
