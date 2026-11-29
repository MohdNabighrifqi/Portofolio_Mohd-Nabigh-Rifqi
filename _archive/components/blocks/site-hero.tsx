import type { Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { AnimatedGroup } from '@/components/ui/animated-group'
import { LogoOrb } from '@/components/blocks/logo-orb'

const transitionVariants: { item: Variants } = {
    item: {
        hidden: {
            opacity: 0,
            filter: 'blur(12px)',
            y: 12,
        },
        visible: {
            opacity: 1,
            filter: 'blur(0px)',
            y: 0,
            transition: {
                type: 'spring',
                bounce: 0.3,
                duration: 1.5,
            },
        },
    },
}

type SiteHeroProps = {
    logoSrc: string
}

export function SiteHero({ logoSrc }: SiteHeroProps) {
    return (
        <section className="relative min-h-screen flex items-center overflow-hidden pt-40 pb-24 md:pt-32">
            <div
                aria-hidden
                className="absolute inset-0 pointer-events-none isolate opacity-50 contain-strict hidden lg:block">
                <div className="w-[35rem] h-[80rem] -translate-y-[350px] absolute left-0 top-0 -rotate-45 rounded-full bg-[radial-gradient(68.54%_68.72%_at_55.02%_31.46%,hsla(0,0%,85%,.08)_0,hsla(0,0%,55%,.02)_50%,hsla(0,0%,45%,0)_80%)]" />
                <div className="h-[80rem] absolute left-0 top-0 w-56 -rotate-45 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,hsla(0,0%,85%,.06)_0,hsla(0,0%,45%,.02)_80%,transparent_100%)] [translate:5%_-50%]" />
            </div>
            <div aria-hidden className="absolute inset-0 -z-10 size-full [background:radial-gradient(125%_125%_at_50%_100%,transparent_0%,var(--color-background)_75%)]" />

            <div className="relative z-20 w-full px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row items-center justify-between gap-16 md:gap-20">
                <div className="flex-1 flex flex-col items-start w-full">
                    <AnimatedGroup variants={transitionVariants} className="flex flex-col items-start">
                        <a
                            href="#about"
                            className="hover:bg-white/10 bg-muted group mx-auto flex w-fit items-center gap-4 rounded-full border border-white/10 p-1 pl-4 transition-all duration-300">
                            <span className="text-white text-sm font-label-caps text-[11px] tracking-widest uppercase">UI/UX &bull; Usability &bull; Software Testing</span>
                            <span className="block h-4 w-0.5 border-l border-white/10 bg-zinc-700"></span>
                            <div className="bg-background group-hover:bg-white/10 size-6 overflow-hidden rounded-full duration-500">
                                <div className="flex w-12 -translate-x-1/2 duration-500 ease-in-out group-hover:translate-x-0">
                                    <span className="flex size-6"><ArrowRight className="m-auto size-3 text-white" /></span>
                                    <span className="flex size-6"><ArrowRight className="m-auto size-3 text-white" /></span>
                                </div>
                            </div>
                        </a>

                        <div className="massive-type font-display flex flex-col mt-8">
                            <span className="text-[12vw] md:text-[6vw] font-black uppercase text-white">MOHD</span>
                            <span className="text-[12vw] md:text-[6vw] font-black uppercase text-white">NABIGH</span>
                            <span className="text-[12vw] md:text-[6vw] font-thin uppercase opacity-30 text-white">RIFQI</span>
                        </div>

                        <p className="mt-8 max-w-xl text-lg md:text-xl font-light leading-relaxed text-on-surface-variant">
                            Designing better experiences, testing what works.{' '}
                            <span className="text-white font-medium">Information Technology student</span> focused on UI/UX, usability evaluation, and software testing — with hands-on experience in web-based system development and user research.
                        </p>
                    </AnimatedGroup>

                    <AnimatedGroup
                        variants={{
                            container: { visible: { transition: { staggerChildren: 0.05, delayChildren: 0.75 } } },
                            ...transitionVariants,
                        }}
                        className="mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <Button asChild size="lg" className="rounded-full px-8 bg-white text-black hover:bg-white/90 font-label-caps text-[11px] font-bold tracking-widest">
                            <a href="#the-drive"><span className="text-nowrap">VIEW WORK</span></a>
                        </Button>
                        <Button asChild size="lg" variant="ghost" className="rounded-full px-8 text-white hover:bg-white/10 font-label-caps text-[11px] font-bold tracking-widest">
                            <a href="#contact"><span className="text-nowrap">CONTACT ME</span></a>
                        </Button>
                    </AnimatedGroup>
                </div>

                <AnimatedGroup
                    variants={{
                        container: { visible: { transition: { staggerChildren: 0.05, delayChildren: 0.3 } } },
                        ...transitionVariants,
                    }}
                    className="w-full max-w-[300px] md:max-w-[400px] shrink-0">
                    <div className="relative w-full aspect-square glass-card rounded-full overflow-hidden">
                        <LogoOrb logoSrc={logoSrc} className="absolute inset-0" />
                    </div>
                </AnimatedGroup>
            </div>
        </section>
    )
}
