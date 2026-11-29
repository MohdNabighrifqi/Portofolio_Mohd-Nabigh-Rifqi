import React from 'react'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const menuItems = [
    { name: { en: 'Experience', id: 'Pengalaman' }, href: '#the-drive' },
    { name: { en: 'About Me', id: 'Tentang Saya' }, href: '#about' },
    { name: { en: 'Certifications', id: 'Sertifikasi' }, href: '#certifications-section' },
]

// Bilingual label; CSS in Layout.astro hides the inactive language.
function Bi({ en, id }: { en: string; id: string }) {
    return (
        <>
            <span data-lang="en">{en}</span>
            <span data-lang="id">{id}</span>
        </>
    )
}

type SiteHeaderProps = {
    logoSrc: string
}

export function SiteHeader({ logoSrc }: SiteHeaderProps) {
    const [menuState, setMenuState] = React.useState(false)
    const [isScrolled, setIsScrolled] = React.useState(false)

    React.useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50)
        handleScroll()
        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <header>
            <nav
                data-state={menuState ? 'active' : undefined}
                className="fixed z-[100] w-full group">
                <div
                    className={cn(
                        'transition-all duration-300',
                        isScrolled
                            ? 'mx-auto mt-2 max-w-4xl px-6 rounded-2xl border border-white/10 bg-background/70 backdrop-blur-lg lg:px-5'
                            : 'px-margin-mobile md:px-margin-desktop',
                    )}>
                    <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
                        <div className="flex w-full justify-between lg:w-auto">
                            <a
                                href="/"
                                aria-label="home"
                                className="flex items-center gap-3 font-display text-2xl font-black tracking-tighter text-white">
                                <span className="w-9 h-9 rounded-full overflow-hidden ring-1 ring-white/10">
                                    <img src={logoSrc} alt="MR Logo" className="w-full h-full object-cover" />
                                </span>
                                NABIGH.
                            </a>

                            <button
                                onClick={() => setMenuState(!menuState)}
                                aria-label={menuState ? 'Close Menu' : 'Open Menu'}
                                className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden text-white">
                                <Menu className="in-data-[state=active]:rotate-180 group-data-[state=active]:scale-0 group-data-[state=active]:opacity-0 m-auto size-6 duration-200" />
                                <X className="group-data-[state=active]:rotate-0 group-data-[state=active]:scale-100 group-data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 duration-200" />
                            </button>
                        </div>

                        <div className="absolute inset-0 m-auto hidden size-fit lg:block">
                            <ul className="flex gap-8 text-sm">
                                {menuItems.map((item, index) => (
                                    <li key={index}>
                                        <a
                                            href={item.href}
                                            className="font-label-caps text-[11px] tracking-[0.3em] uppercase opacity-50 hover:opacity-100 transition-opacity text-white block duration-150">
                                            <Bi {...item.name} />
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-background group-data-[state=active]:flex mb-6 hidden w-full flex-wrap items-center justify-end gap-6 rounded-3xl border border-white/10 p-6 lg:m-0 lg:flex lg:w-fit lg:border-transparent lg:bg-transparent lg:p-0">
                            <div className="lg:hidden">
                                <ul className="space-y-6 text-base">
                                    {menuItems.map((item, index) => (
                                        <li key={index}>
                                            <a href={item.href} onClick={() => setMenuState(false)} className="text-white/60 hover:text-white block duration-150">
                                                <Bi {...item.name} />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            {/* The centered menu collides with this label below 2xl, so on desktop it only shows on very wide screens. */}
                            <div className={cn('flex items-center gap-3 lg:hidden', !isScrolled && '2xl:flex')}>
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shrink-0"></div>
                                <span className="font-label-caps text-[10px] tracking-[0.3em] uppercase text-white/70 whitespace-nowrap"><Bi en="Status: Open to Opportunities" id="Status: Terbuka untuk Peluang" /></span>
                            </div>
                            <Button
                                asChild
                                size="sm"
                                className="bg-white text-black hover:bg-white/90 rounded-full px-8 py-3 h-auto font-label-caps text-[11px] font-bold tracking-widest">
                                <a href="#contact" onClick={() => setMenuState(false)}><Bi en="CONTACT" id="KONTAK" /></a>
                            </Button>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}
