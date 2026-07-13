import FadeIn from "../UI/FadeIn";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";

export default function Hero() {
    return (
        <FadeIn>
            <section
                id="home"
                className="relative flex min-h-screen items-center overflow-hidden pt-28"
            >
                <div className="absolute left-20 top-40 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

                <div className="absolute right-20 bottom-20 h-96 w-96 rounded-full bg-blue-500/10 blur-[150px]" />

                <div className="mx-auto grid w-full max-w-7xl items-center gap-20 px-8 lg:grid-cols-2">

                    <HeroContent />

                    <HeroImage />

                </div>

                <ScrollIndicator />
            </section>
        </FadeIn>
    );
}