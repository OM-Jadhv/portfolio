import { motion } from "motion/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
	Github01Icon,
	Linkedin01Icon,
	Mail01Icon,
	Call02Icon,
} from "@hugeicons/core-free-icons";
import { fadeUp } from "../animations/fadeUp";

export function HeroSection() {
	return (
		<section className="relative w-full min-h-(--hero-height) flex items-center justify-center mt-[52px] overflow-hidden">
			<div className="relative z-1 w-full max-w-(--content-max) px-(--content-pad) pt-16 pb-12">
				<motion.p
					className="font-(--font-mono) text-xs text-(--fg-subtle) tracking-[0.08em] uppercase mb-3"
					variants={fadeUp}
					initial="hidden"
					animate="show"
					custom={0}
				>
					Kolhapur, Maharashtra, India
				</motion.p>

				<motion.h1
					className="text-3xl sm:text-4xl font-bold tracking-[-0.04em] leading-tight text-(--fg) mb-2"
					variants={fadeUp}
					initial="hidden"
					animate="show"
					custom={1}
				>
					Om Jadhav
				</motion.h1>

				<motion.p
					className="font-(--font-mono) text-sm text-(--fg-muted) tracking-[0.03em] mb-5"
					variants={fadeUp}
					initial="hidden"
					animate="show"
					custom={2}
				>
					Full-Stack Backend Developer
				</motion.p>

				<motion.p
					className="text-base sm:text-lg text-(--fg-2) leading-snug max-w-[480px] mb-8"
					variants={fadeUp}
					initial="hidden"
					animate="show"
					custom={3}
				>
					Building high-complexity systems &amp; turning dense data
					challenges into efficient, elegant software.
				</motion.p>

				<motion.div
					className="flex flex-wrap gap-3"
					variants={fadeUp}
					initial="hidden"
					animate="show"
					custom={4}
				>
					<a
						href="https://github.com/OM-Jadhv"
						target="_blank"
						rel="noreferrer"
						className="inline-flex items-center gap-2 px-4 py-2 border border-(--border-strong) rounded-md text-sm font-medium text-(--link-fg) no-underline bg-transparent hover:bg-(--bg-muted) hover:border-(--border-strong) hover:-translate-y-0.5 transition-all duration-150"
						aria-label="GitHub"
					>
						<HugeiconsIcon icon={Github01Icon} size={24} />
						<span>OM-Jadhv</span>
					</a>

					<a
						href="https://www.linkedin.com/in/om-jadhv/"
						target="_blank"
						rel="noreferrer"
						className="inline-flex items-center gap-2 px-4 py-2 border border-(--border-strong) rounded-md text-sm font-medium text-(--link-fg) no-underline bg-transparent hover:bg-(--bg-muted) hover:border-(--border-strong) hover:-translate-y-0.5 transition-all duration-150"
						aria-label="LinkedIn"
					>
						<HugeiconsIcon icon={Linkedin01Icon} size={24} />
						<span>om-jadhv</span>
					</a>

					<a
						href="mailto:omjadhav.1551@gmail.com"
						className="inline-flex items-center gap-2 px-4 py-2 border border-(--border-strong) rounded-md text-sm font-medium text-(--link-fg) no-underline bg-transparent hover:bg-(--bg-muted) hover:border-(--border-strong) hover:-translate-y-0.5 transition-all duration-150"
						aria-label="Email"
					>
						<HugeiconsIcon icon={Mail01Icon} size={24} />
						<span>omjadhav.1551@gmail.com</span>
					</a>

					<a
						href="tel:+919049886607"
						className="inline-flex items-center gap-2 px-4 py-2 border border-(--border-strong) rounded-md text-sm font-medium text-(--link-fg) no-underline bg-transparent hover:bg-(--bg-muted) hover:border-(--border-strong) hover:-translate-y-0.5 transition-all duration-150"
						aria-label="Phone"
					>
						<HugeiconsIcon icon={Call02Icon} size={24} />
						<span>+91 90498 86607</span>
					</a>
				</motion.div>
			</div>
		</section>
	);
}
