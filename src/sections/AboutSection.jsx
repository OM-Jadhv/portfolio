import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { fadeUp } from "../animations/fadeUp";

export default function AboutSection() {
	return (
		<section
			id="about"
			className="w-full max-w-(--content-max) py-10 px-5 sm:py-12 sm:px-6 flex flex-col gap-6 scroll-mt-[68px]"
		>
			<motion.h2
				className="font-(--font-mono) text-xs font-semibold tracking-[0.12em] uppercase text-(--fg-subtle) pb-3 border-b border-(--border)"
				variants={fadeUp}
				initial="hidden"
				whileInView="show"
				viewport={{ once: true }}
			>
				About
			</motion.h2>
			<div className="flex flex-col gap-4">
				{[
					"Full-Stack Backend Developer with 1+ years of experience, known for handling high-complexity system architecture and deep performance optimization.",
					"Passionate about mastering new engineering stacks on the fly and translating dense, data-heavy domain challenges into highly efficient software.",
					"Worked extensively with React, FastAPI, D3.js, AWS, Go, Node.js, and more — always drawn to the intersection of raw performance and developer ergonomics.",
				].map((text, i) => (
					<motion.p
						key={i}
						className="flex gap-3 items-start text-base text-(--fg-2) leading-normal"
						variants={fadeUp}
						initial="hidden"
						whileInView="show"
						custom={i}
						viewport={{ once: true }}
					>
						<HugeiconsIcon
							icon={ArrowRight01Icon}
							size={14}
							className="shrink-0 mt-1 text-(--fg-subtle)"
						/>
						{text}
					</motion.p>
				))}
			</div>
		</section>
	);
}
