import Icon from '../ui/Icon.jsx'

export default function SiteHeader({ start }) {
  return (
    <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-[#e8e5dd] bg-[#f8f7f3]/95 px-5 backdrop-blur sm:px-10 lg:px-[7%]">
      <button className="flex items-center gap-2.5 text-[15px] font-bold tracking-[-.03em] text-[#1b2b3c]" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
        <span className="grid h-8 w-8 place-items-center bg-[#254c60] font-editorial text-lg font-normal text-white">R</span>ResumeForge
      </button>
      <nav className="ml-auto mr-8 hidden items-center gap-8 text-[13px] text-[#52616d] md:flex">
        <button className="transition hover:text-[#ad6d52]" onClick={start}>Create resume</button>
        <a className="transition hover:text-[#ad6d52]" href="#templates" onClick={(e) => { e.preventDefault(); document.querySelector('.template-feature')?.scrollIntoView({ behavior: 'smooth' }) }}>Templates</a>
        <button className="transition hover:text-[#ad6d52]" onClick={start}>Sign in</button>
      </nav>
      <button className="inline-flex min-h-10 items-center gap-3 bg-[#254c60] px-4 text-xs font-semibold text-white transition hover:bg-[#193b4d]" onClick={start}>Create my resume <Icon name="arrow" /></button>
    </header>
  )
}
