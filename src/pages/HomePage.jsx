import { useResumeBuilder } from '../hooks/useResumeBuilder.js'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import Icon from '../components/ui/Icon.jsx'
import ResumeDocument from '../components/resume/ResumeDocument.jsx'
import { templatePreviewResume, templates } from '../data/resume.js'

const benefits = [
  ['01', 'Find the right words', 'Shape your experience into clear, confident writing with a little help when you need it.', 'type'],
  ['02', 'Look the part', 'Choose from considered templates that keep your experience easy to read.', 'file'],
  ['03', 'See it take shape', 'Your resume updates as you write, so you can focus on what matters most.', 'arrow'],
]

export default function HomePage() {
  const { start } = useResumeBuilder()
  const preview = <ResumeDocument resume={templatePreviewResume} templateClass="centered-classic" />

  return (
    <div className="marketing-page mx-auto min-h-screen max-w-[1440px] overflow-hidden bg-[#f8f7f3] text-[#1b2b3c]">
      <SiteHeader start={start} />
      <main>
        <section className="landing-hero relative grid min-h-[640px] grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-[9%] lg:py-14">
          <div className="landing-hero-copy relative z-10 max-w-[570px]">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#758293]"><span className="h-px w-8 bg-[#bc7557]" /> A calmer way to get hired</div>
            <h1 className="font-editorial text-[clamp(3.2rem,7vw,6.1rem)] leading-[.94] tracking-[-.055em] text-[#1c3044]">Build a resume<br />worth <i className="font-normal text-[#ad6d52]">sending.</i></h1>
            <p className="mt-7 max-w-[450px] text-[16px] leading-8 text-[#687687]">Thoughtful templates, helpful writing tools, and a live preview. Everything you need to make your next move feel a little easier.</p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button className="premium-primary inline-flex min-h-14 items-center gap-4 bg-[#254c60] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#193b4d]" onClick={start}>Create my resume <Icon name="resume" /></button>

            </div>
            <div className="mt-7 flex items-center gap-2 text-xs text-[#758293]"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#e6eee8] text-[#55735e]"><Icon name="check" size={12} /></span>Free to start <span className="text-[#b5b9be]">·</span> No account needed</div>
          </div>
          <div className="landing-hero-preview relative mx-auto flex h-[440px] w-full max-w-[540px] items-center justify-center lg:h-[510px]">
            <div className="absolute inset-x-8 inset-y-6 rotate-[-4deg] border border-[#e5dfd5] bg-[#efece5]" />
            <div className="landing-hero-paper art-paper relative h-[390px] w-[295px] rotate-[2deg] overflow-hidden border border-[#e8e5df] bg-white shadow-[0_28px_70px_-32px_rgba(31,47,58,.42)] sm:h-[430px] sm:w-[325px]">{preview}</div>
            <div className="landing-hero-insight absolute bottom-10 left-0 flex items-center gap-3 border border-[#e8e3db] bg-[#fffefa] px-4 py-3 shadow-[0_12px_36px_-20px_rgba(31,47,58,.4)] sm:left-2"><span className="grid h-9 w-9 place-items-center bg-[#eaf0e9] text-[#55735e]"><Icon name="spark" /></span><span><b className="block text-xs text-[#283b4b]">A little more clarity</b><small className="text-[11px] text-[#85909a]">Summary reads beautifully.</small></span><Icon name="check" /></div>
          </div>
        </section>

        <section className="flex flex-col gap-4 border-y border-[#e8e5dd] px-6 py-6 text-center text-xs text-[#77828d] sm:flex-row sm:items-center sm:justify-between sm:px-[9%]"><span className="text-[10px] font-semibold tracking-[.17em] text-[#929a9f]">MADE FOR THE MOMENT THAT MATTERS</span><span>Less formatting <b className="px-2 font-normal text-[#c4b6a9]">·</b> More confidence <b className="px-2 font-normal text-[#c4b6a9]">·</b> Your story, clearly told</span></section>

        <section className="px-6 py-20 sm:px-10 sm:py-28 lg:px-[10%]">
          <div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#758293]">A better way to begin</div>
          <h2 className="mt-5 font-editorial text-4xl leading-tight tracking-[-.04em] text-[#1c3044] sm:text-5xl">All the right things.<br /><i className="font-normal text-[#ad6d52]">None of the busywork.</i></h2>
          <div className="mt-14 grid gap-9 md:grid-cols-3 md:gap-12">{benefits.map(([n, title, copy, icon]) => <article key={n} className="relative border-t border-[#dcded8] pt-5"><span className="text-[11px] tracking-[.12em] text-[#9aa1a4]">{n}</span><span className="absolute right-1 top-5 text-[#a4b1b5]"><Icon name={icon} size={21} /></span><h3 className="mt-6 text-base font-semibold text-[#2a4051]">{title}</h3><p className="mt-2 max-w-[300px] text-sm leading-7 text-[#73808b]">{copy}</p></article>)}</div>
        </section>

        <section className="premium-feature-band grid items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:px-[10%] lg:py-20">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#758293]">Seven ways to show up</div>
            <h2 className="mt-5 font-editorial text-4xl leading-tight tracking-[-.04em] text-[#1c3044] sm:text-[42px]">There&apos;s a layout<br />for <i className="font-normal text-[#ad6d52]">your kind of work.</i></h2>
            <p className="mt-4 max-w-[370px] text-sm leading-7 text-[#6f7c85]">Choose a layout directly from the builder whenever you are ready to make it yours.</p>
          </div>
          <div className="template-name-list grid w-full max-w-[430px] gap-2 sm:grid-cols-2">
            {templates.map(([name]) => <button key={name} className="template-name-option flex items-center justify-between px-4 py-3 text-left text-xs font-semibold text-[#314657]" onClick={start}><span>{name}</span><Icon name="arrow" size={15} /></button>)}
          </div>
        </section>

        <section className="flex flex-col gap-8 px-6 py-16 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-[10%] lg:py-20"><div><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#758293]">One good page can change a lot</span><h2 className="mt-4 font-editorial text-4xl leading-tight tracking-[-.04em] text-[#1c3044]">Your experience deserves<br />to be <i className="font-normal text-[#ad6d52]">seen.</i></h2></div><button className="premium-primary inline-flex min-h-14 items-center justify-center gap-4 self-start bg-[#254c60] px-6 text-sm font-semibold text-white transition hover:bg-[#193b4d] md:self-auto" onClick={start}>Start your resume <Icon name="resume" /></button></section>
      </main>
      <footer className="relative overflow-hidden bg-[#183b4d] px-6 py-6 text-[#edf5f1] sm:px-10 sm:py-7 lg:px-[9%]">
        <div className="pointer-events-none absolute -right-20 -top-28 h-56 w-56 rounded-full border border-[#9fc6bd]/15" />
        <div className="pointer-events-none absolute -bottom-28 left-[32%] h-44 w-44 rounded-full bg-[#2b6170]/25 blur-3xl" />
        <div className="relative mx-auto max-w-[1180px]">
          <div className="grid gap-6 lg:grid-cols-[1.2fr_.65fr_.95fr] lg:gap-10">
            <div>
              <button className="flex items-center gap-2.5 text-[17px] font-bold tracking-[-.03em] text-white" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="ResumeForge home">
                <span className="grid h-9 w-9 place-items-center rounded-[10px] bg-[#7eb3a8] font-editorial text-xl font-normal text-[#17394b] shadow-[0_8px_20px_-12px_rgba(0,0,0,.8)]">R</span>
                ResumeForge
              </button>
              <p className="mt-3 max-w-[330px] text-sm leading-6 text-[#c2d4d1]">A thoughtful space to turn your experience into a resume you feel good about sending.</p>
              <div className="mt-4 flex items-center gap-2 text-[11px] font-medium text-[#b3cbc5]"><Icon name="check" size={15} /> Free to start <span className="text-[#67908a]">•</span> No account needed</div>
            </div>

            <div>
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#82afa6]">Explore</p>
              <div className="mt-4 grid gap-2.5 text-sm">
                <button className="group flex w-fit items-center gap-2 text-left text-[#dce9e5] transition hover:text-white" onClick={start}>Create a resume <Icon name="resume" size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></button>
                <button className="group flex w-fit items-center gap-2 text-left text-[#dce9e5] transition hover:text-white" onClick={start}>Browse templates <Icon name="template" size={16} className="transition-transform group-hover:translate-x-0.5" /></button>
              </div>
            </div>

            <div className="self-start">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#9bc4ba]">Developed by</p>
              <p className="mt-2 font-editorial text-[26px] leading-none tracking-[-.03em] text-white">Rohit Hazra</p>
              <div className="mt-3 grid w-fit gap-2">
                <a className="group inline-flex items-center gap-2.5 text-xs font-medium text-[#c8ddd8] transition hover:text-white" href="https://github.com/rohit-hazra" target="_blank" rel="noreferrer"><Icon name="github" size={20} /><span className="border-b border-transparent pb-0.5 transition group-hover:border-[#9dc5bc]">GitHub</span></a>
                <a className="group inline-flex items-center gap-2.5 text-xs font-medium text-[#c8ddd8] transition hover:text-white" href="https://www.linkedin.com/in/rohit-hazra-3b9615317/" target="_blank" rel="noreferrer"><Icon name="linkedin" size={20} /><span className="border-b border-transparent pb-0.5 transition group-hover:border-[#9dc5bc]">LinkedIn</span></a>
                <a className="group inline-flex items-center gap-2.5 text-xs font-medium text-[#c8ddd8] transition hover:text-white" href="mailto:l.rohit.hazra@gmail.com"><Icon name="mail" size={20} /><span className="border-b border-transparent pb-0.5 transition group-hover:border-[#9dc5bc]">l.rohit.hazra@gmail.com</span></a>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2 border-t border-[#83aaa3]/25 pt-3 text-[11px] text-[#a9c0bb] sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 ResumeForge. Build a resume worth sending.</span>
            <span className="flex items-center gap-2"><Icon name="file" size={14} /> Your resume stays on this device.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
