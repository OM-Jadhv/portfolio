import { motion } from "motion/react";
import { fadeUp } from "../animations/fadeUp";
import { TECH_GROUPS } from "../data/techGroups";
import { TechPill } from "../components/TechPill";

export default function TechSection() {
	return (
		<section
			id="tech"
			className="w-full max-w-(--content-max) py-10 px-5 sm:py-12 sm:px-6 flex flex-col gap-6 scroll-mt-[68px]"
		>
			<motion.h2
				className="font-(--font-mono) text-xs font-semibold tracking-[0.12em] uppercase text-(--fg-subtle) pb-3 border-b border-(--border)"
				variants={fadeUp}
				initial="hidden"
				whileInView="show"
				viewport={{ once: true }}
			>
				Technologies
			</motion.h2>

			{TECH_GROUPS.map((group, gi) => (
				<motion.div
					key={gi}
					className="flex flex-col gap-3"
					variants={fadeUp}
					initial="hidden"
					whileInView="show"
					custom={gi * 0.5}
					viewport={{ once: true }}
				>
					<p className="font-(--font-mono) text-xs text-(--fg-subtle) tracking-[0.06em] uppercase">
						{group.label}
					</p>
					<div className="flex flex-wrap gap-2">
						{group.items.map((item) => (
							<TechPill key={item.name} name={item.name} />
						))}
					</div>
				</motion.div>
			))}
		</section>
	);
}
