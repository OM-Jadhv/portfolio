import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Sun01Icon, Moon02Icon } from "@hugeicons/core-free-icons";
import { useThemeStore } from "../store/theme";

export function Navbar() {
	const { theme, toggle } = useThemeStore();

	return (
		<header className="fixed top-0 left-0 right-0 z-100 flex items-center gap-6 px-(--content-pad) h-[52px] bg-(--navbar-bg) border-b border-(--navbar-border) backdrop-blur-[12px] backdrop-saturate-[1.4] max-w-full">
			<span className="font-(--font-mono) text-xs sm:text-sm font-semibold text-(--fg) tracking-[-0.01em] mr-auto">
				omjadhav.xyz
			</span>
			<nav className="hidden sm:flex gap-5">
				{["about", "experience", "tech"].map((id) => (
					<a
						key={id}
						href={`#${id}`}
						className="text-sm text-(--fg-muted) no-underline tracking-[0.01em] hover:text-(--fg) transition-colors duration-150"
					>
						{id.charAt(0).toUpperCase() + id.slice(1)}
					</a>
				))}
			</nav>
			<button
				className="flex items-center justify-center w-8 h-8 rounded-md border border-(--border) bg-transparent text-(--fg-muted) cursor-pointer hover:text-(--fg) hover:bg-(--bg-muted) hover:border-(--border-strong) transition-all duration-150"
				onClick={toggle}
				aria-label="Toggle theme"
			>
				<motion.span
					key={theme}
					initial={{ rotate: -30, opacity: 0 }}
					animate={{ rotate: 0, opacity: 1 }}
					transition={{ duration: 0.25 }}
				>
					{theme === "dark" ? (
						<HugeiconsIcon icon={Sun01Icon} size={17} />
					) : (
						<HugeiconsIcon icon={Moon02Icon} size={17} />
					)}
				</motion.span>
			</button>
		</header>
	);
}
