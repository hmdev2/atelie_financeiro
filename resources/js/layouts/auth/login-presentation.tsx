import { Palette } from 'lucide-react';

export default function LoginPresentation({ children }: { children: React.ReactNode }) {
    return (
        <main className="grid min-h-svh bg-[#f8f7f3] text-[#243b39] lg:grid-cols-2">
            <section className="relative hidden overflow-hidden bg-[#dcebe5] p-12 lg:flex lg:flex-col lg:justify-between xl:p-16">
                <div className="relative z-10 flex items-center gap-3 font-semibold">
                    <span className="flex size-10 items-center justify-center rounded-xl bg-teal-800 text-white"><Palette size={21} /></span>
                    Ateliê Financeiro
                </div>
                <svg className="absolute inset-0 size-full" viewBox="0 0 600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <defs>
                        <linearGradient id="sky" x2="0.8" y2="1"><stop stopColor="#e9f0e5" /><stop offset="1" stopColor="#b5d5cb" /></linearGradient>
                        <linearGradient id="hills" x2="0.9" y2="1"><stop stopColor="#8ab6a5" /><stop offset="1" stopColor="#5b9189" /></linearGradient>
                        <filter id="paper"><feTurbulence type="fractalNoise" baseFrequency="0.55" numOctaves="3" stitchTiles="stitch" /></filter>
                    </defs>
                    <path fill="url(#sky)" d="M0 0h600v800H0z" />
                    <circle cx="428" cy="245" r="73" fill="#f2d9ad" opacity=".8" />
                    <path fill="#a9c5b4" d="M0 380Q90 290 195 369T397 345Q505 255 600 320V800H0Z" />
                    <path fill="url(#hills)" d="M0 445Q95 350 204 429T410 407Q510 333 600 388V800H0Z" />
                    <path fill="#56857e" d="M0 504Q110 434 245 493T462 469Q535 415 600 445V800H0Z" />
                    <path fill="#376f69" d="M0 565Q115 493 254 560T475 537Q552 481 600 508V800H0Z" />
                    <path fill="#255951" d="M0 638Q120 568 263 626T485 610Q553 556 600 577V800H0Z" />
                    <path fill="#fff" opacity=".12" filter="url(#paper)" d="M0 0h600v800H0z" />
                </svg>
                <div className="relative z-10 max-w-md space-y-3 text-white">
                    <p className="text-sm font-medium text-teal-100">Gestão do ateliê</p>
                    <h2 className="text-4xl font-semibold leading-tight">Organize as finanças da sua arte.</h2>
                    <p className="text-sm text-teal-50">Aquarelas, vendas e despesas em um só lugar.</p>
                </div>
            </section>
            <section className="flex items-center justify-center px-6 py-12 sm:px-10">
                <div className="w-full max-w-sm space-y-8">
                    <div className="flex items-center gap-3 font-semibold lg:hidden">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-teal-800 text-white"><Palette size={21} /></span>
                        Ateliê Financeiro
                    </div>
                    {children}
                </div>
            </section>
        </main>
    );
}
