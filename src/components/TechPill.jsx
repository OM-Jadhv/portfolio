import { motion } from "motion/react";
import { ICON_MAP } from "../data/iconMap";

export function TechPill({ name }) {
	const icon = ICON_MAP[name];
	return (
		<motion.span
			className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-(--pill-border) bg-(--pill-bg) text-(--pill-fg) text-xs cursor-default select-none hover:bg-(--pill-hover-bg) hover:border-(--border-strong) hover:-translate-y-0.5 transition-all duration-150"
			initial={{ opacity: 0, scale: 0.9 }}
			whileInView={{ opacity: 1, scale: 1 }}
			viewport={{ once: true }}
			transition={{ duration: 0.25 }}
		>
			{icon && (
				<span className="inline-flex items-center shrink-0">{icon}</span>
			)}
			<span className="text-xs font-medium tracking-[0.01em]">{name}</span>
		</motion.span>
	);
}
