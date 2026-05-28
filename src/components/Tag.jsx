export function Tag({ label }) {
	return (
		<span className="font-(--font-mono) text-xs px-2 py-[2px] rounded-sm bg-(--tag-bg) text-(--tag-fg) border border-(--tag-border) tracking-[0.02em]">
			{label}
		</span>
	);
}
