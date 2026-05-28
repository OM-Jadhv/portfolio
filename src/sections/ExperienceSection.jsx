import { motion } from "motion/react";
import { fadeUp } from "../animations/fadeUp";
import { EXPERIENCE } from "../data/experience";
import { Tag } from "../components/Tag";

export default function ExperienceSection() {
	return (
		<section
			id="experience"
			className="w-full max-w-(--content-max) py-10 px-5 sm:py-12 sm:px-6 flex flex-col gap-6 scroll-mt-[68px]"
		>
			<motion.h2
				className="font-(--font-mono) text-xs font-semibold tracking-[0.12em] uppercase text-(--fg-subtle) pb-3 border-b border-(--border)"
				variants={fadeUp}
				initial="hidden"
				whileInView="show"
				viewport={{ once: true }}
			>
				Experience
			</motion.h2>

			{EXPERIENCE.map((company, ci) => (
				<div key={ci} className="flex flex-col gap-1">
					<motion.div
						className="flex items-center gap-2 mb-4"
						variants={fadeUp}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true }}
					>
						<span>
							{company.current ? (
								<span className="relative inline-flex items-center justify-center w-[10px] h-[10px]">
									<motion.span
										className="absolute inset-0 rounded-full bg-green-500"
										initial={{ scale: 1, opacity: 0.6 }}
										animate={{ scale: 2.4, opacity: 0 }}
										transition={{ duration: 1.4, ease: "easeOut", repeat: Infinity }}
									/>
									<span className="w-2 h-2 rounded-full bg-green-500 relative z-1" />
								</span>
							) : (
								company.dot
							)}
						</span>
						<span className="text-sm font-semibold font-(--font-mono) text-(--fg) tracking-[0.02em]">
							{company.company}
						</span>
					</motion.div>

					{company.roles.map((role, ri) => (
						<motion.div
							key={ri}
							className="flex flex-col gap-3 pl-3 sm:pl-4 border-l-2 border-(--border)"
							variants={fadeUp}
							initial="hidden"
							whileInView="show"
							custom={ri}
							viewport={{ once: true }}
						>
							<div className="flex flex-col gap-1">
								<span className="text-base font-semibold text-(--fg) tracking-[-0.01em]">
									{role.title}
								</span>
								<span className="font-(--font-mono) text-xs text-(--fg-subtle) tracking-[0.04em]">
									{role.type} · {role.period} · {role.duration}
								</span>
							</div>
							<ul className="list-none flex flex-col gap-2 p-0">
								{role.bullets.map((b, bi) => (
									<li
										key={bi}
										className="relative pl-5 text-sm text-(--fg-muted) leading-normal"
									>
										<span className="absolute left-0 text-(--fg-subtle) font-(--font-mono)">–</span>
										{b}
									</li>
								))}
							</ul>
							<div className="flex flex-wrap gap-2">
								{role.tags.map((t) => (
									<Tag key={t} label={t} />
								))}
							</div>
							{ri < company.roles.length - 1 && (
								<div className="h-px bg-(--border) my-4" />
							)}
						</motion.div>
					))}
				</div>
			))}
		</section>
	);
}
