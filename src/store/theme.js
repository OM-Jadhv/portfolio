import { create } from "zustand";

const getStoredTheme = () => {
	try {
		const stored = localStorage.getItem("theme");
		return stored === "light" || stored === "dark" ? stored : "dark";
	} catch {
		return "dark";
	}
};

const setStoredTheme = (theme) => {
	try {
		localStorage.setItem("theme", theme);
	} catch {
		/* noop */
	}
};

export const useThemeStore = create((set) => ({
	theme: getStoredTheme(),

	toggle: () =>
		set((s) => {
			const next = s.theme === "dark" ? "light" : "dark";
			document.documentElement.setAttribute("data-theme", next);
			setStoredTheme(next);
			return { theme: next };
		}),
}));
