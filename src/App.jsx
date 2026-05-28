import { lazy, Suspense } from "react";
import { ColumnBorders } from "./components/ColumnBorders";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./sections/HeroSection";
import { SectionDivider } from "./components/SectionDivider";
import { Footer } from "./components/Footer";

const AboutSection = lazy(() => import("./sections/AboutSection"));
const ExperienceSection = lazy(() => import("./sections/ExperienceSection"));
const TechSection = lazy(() => import("./sections/TechSection"));

function SectionFallback() {
	return <div className="w-full max-w-(--content-max) py-10 px-5 sm:py-12 sm:px-6" />;
}

export default function App() {
	return (
		<div className="flex min-h-dvh flex-col">
			<ColumnBorders />
			<Navbar />
			<main className="flex-1 flex flex-col items-center w-full">
				<HeroSection />
				<SectionDivider slant />
				<Suspense fallback={<SectionFallback />}>
					<AboutSection />
				</Suspense>
				<SectionDivider slant />
				<Suspense fallback={<SectionFallback />}>
					<ExperienceSection />
				</Suspense>
				<SectionDivider slant />
				<Suspense fallback={<SectionFallback />}>
					<TechSection />
				</Suspense>
				<SectionDivider />
				<Footer />
			</main>
		</div>
	);
}
