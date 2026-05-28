export function SectionDivider({ slant = false }) {
	return (
		<div className="w-full relative flex flex-col items-center pointer-events-none">
			<div className="w-full h-px bg-(--border)" />
			{slant && (
				<div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-(--content-max) h-8 overflow-hidden pointer-events-none">
					<div className="absolute top-0 -left-[10%] w-[120%] h-px bg-(--slant-color) -rotate-[0.8deg] origin-left" />
				</div>
			)}
		</div>
	);
}
