export function ColumnBorders() {
	return (
		<div
			className="fixed top-0 bottom-0 left-1/2 -translate-x-1/2 w-[calc(var(--content-max)+var(--content-pad)*2)] pointer-events-none z-40"
			aria-hidden="true"
		>
			<div className="absolute top-0 bottom-0 left-0 w-[16px]">
				<div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,var(--border)_6px,var(--border)_8px)]" />
				<div className="absolute top-0 bottom-0 left-0 w-px bg-(--border)" />
				<div className="absolute top-0 bottom-0 right-0 w-px bg-(--border)" />
			</div>
			<div className="absolute top-0 bottom-0 right-0 w-[16px]">
				<div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_6px,var(--border)_6px,var(--border)_8px)]" />
				<div className="absolute top-0 bottom-0 right-0 w-px bg-(--border)" />
				<div className="absolute top-0 bottom-0 left-0 w-px bg-(--border)" />
			</div>
		</div>
	);
}
