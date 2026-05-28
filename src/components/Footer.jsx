export function Footer() {
	return (
		<footer className="w-full max-w-(--content-max) px-(--content-pad) pt-8 pb-10 flex flex-col gap-1 items-start">
			<p className="text-sm text-(--fg-muted)">
				Om Jadhav · Kolhapur, Maharashtra
			</p>
			<p className="font-(--font-mono) text-xs text-(--fg-subtle)">
				Built with React · Vite · Tailwind · Motion
			</p>
		</footer>
	);
}
