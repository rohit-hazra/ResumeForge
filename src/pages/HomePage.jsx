import { useResumeBuilder } from '../hooks/useResumeBuilder.js'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import Icon from '../components/ui/Icon.jsx'
import ResumeDocument from '../components/resume/ResumeDocument.jsx'
import { templates } from '../data/resume.js'

const benefits = [
  ['01', 'Find the right words', 'Shape your experience into clear, confident writing with a little help when you need it.', 'type'],
  ['02', 'Look the part', 'Choose from considered templates that keep your experience easy to read.', 'file'],
  ['03', 'See it take shape', 'Your resume updates as you write, so you can focus on what matters most.', 'arrowUpRight'],
]

export default function HomePage() {
  const { start, setMode, resume } = useResumeBuilder()
  const preview = <ResumeDocument resume={resume} templateClass={resume.template.toLowerCase()} />

  return (
    <div className="mx-auto min-h-screen max-w-[1440px] overflow-hidden bg-[#f8f7f3] text-[#1b2b3c]">
      <SiteHeader start={start} />
      <main>
        <section className="relative grid min-h-[640px] grid-cols-1 items-center gap-12 px-6 py-16 sm:px-10 lg:grid-cols-[1fr_0.9fr] lg:gap-16 lg:px-[9%] lg:py-14">
          <div className="relative z-10 max-w-[570px]">
            <div className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#758293]"><span className="h-px w-8 bg-[#bc7557]" /> A calmer way to get hired</div>
            <h1 className="font-editorial text-[clamp(3.2rem,7vw,6.1rem)] leading-[.94] tracking-[-.055em] text-[#1c3044]">Build a resume<br />worth <i className="font-normal text-[#ad6d52]">sending.</i></h1>
            <p className="mt-7 max-w-[450px] text-[16px] leading-8 text-[#687687]">Thoughtful templates, helpful writing tools, and a live preview. Everything you need to make your next move feel a little easier.</p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <button className="inline-flex min-h-14 items-center gap-4 bg-[#254c60] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#193b4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315f9e]" onClick={start}>Create my resume <Icon name="arrow" /></button>
              <button className="inline-flex min-h-12 items-center gap-3 px-1 text-sm font-semibold text-[#34546a] transition hover:text-[#ad6d52]" onClick={() => setMode('templates')}>Explore templates <Icon name="arrow" /></button>
            </div>
            <div className="mt-7 flex items-center gap-2 text-xs text-[#758293]"><span className="grid h-5 w-5 place-items-center rounded-full bg-[#e6eee8] text-[#55735e]"><Icon name="check" size={12} /></span>Free to start <span className="text-[#b5b9be]">·</span> No account needed</div>
          </div>
          <div className="relative mx-auto flex h-[440px] w-full max-w-[540px] items-center justify-center lg:h-[510px]">
            <div className="absolute inset-x-8 inset-y-6 rotate-[-4deg] border border-[#e5dfd5] bg-[#efece5]" />
            <div className="art-paper relative h-[390px] w-[295px] rotate-[2deg] overflow-hidden border border-[#e8e5df] bg-white shadow-[0_28px_70px_-32px_rgba(31,47,58,.42)] sm:h-[430px] sm:w-[325px]">{preview}</div>
            <div className="absolute bottom-10 left-0 flex items-center gap-3 border border-[#e8e3db] bg-[#fffefa] px-4 py-3 shadow-[0_12px_36px_-20px_rgba(31,47,58,.4)] sm:left-2"><span className="grid h-9 w-9 place-items-center bg-[#eaf0e9] text-[#55735e]"><Icon name="spark" /></span><span><b className="block text-xs text-[#283b4b]">A little more clarity</b><small className="text-[11px] text-[#85909a]">Summary reads beautifully.</small></span><Icon name="check" /></div>
            <span className="absolute right-0 top-8 text-[10px] font-semibold tracking-[.18em] text-[#86919b]">01 <span className="mx-2 inline-block w-10 align-middle border-t border-[#c8c9c4]" /> 03</span>
          </div>
        </section>
        <section className="flex flex-col gap-4 border-y border-[#e8e5dd] px-6 py-6 text-center text-xs text-[#77828d] sm:flex-row sm:items-center sm:justify-between sm:px-[9%]"><span className="text-[10px] font-semibold tracking-[.17em] text-[#929a9f]">MADE FOR THE MOMENT THAT MATTERS</span><span>Less formatting <b className="px-2 font-normal text-[#c4b6a9]">·</b> More confidence <b className="px-2 font-normal text-[#c4b6a9]">·</b> Your story, clearly told</span></section>
        <section className="px-6 py-20 sm:px-10 sm:py-28 lg:px-[10%]">
          <div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#758293]">A better way to begin</div>
          <h2 className="mt-5 font-editorial text-4xl leading-tight tracking-[-.04em] text-[#1c3044] sm:text-5xl">All the right things.<br /><i className="font-normal text-[#ad6d52]">None of the busywork.</i></h2>
          <div className="mt-14 grid gap-9 md:grid-cols-3 md:gap-12">{benefits.map(([n, title, copy, icon]) => <article key={n} className="relative border-t border-[#dcded8] pt-5"><span className="text-[11px] tracking-[.12em] text-[#9aa1a4]">{n}</span><span className="absolute right-1 top-5 text-[#a4b1b5]"><Icon name={icon} size={21} /></span><h3 className="mt-6 text-base font-semibold text-[#2a4051]">{title}</h3><p className="mt-2 max-w-[300px] text-sm leading-7 text-[#73808b]">{copy}</p></article>)}</div>
        </section>
        <section className="grid items-center gap-12 bg-[#e9ede8] px-6 py-16 sm:px-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 lg:px-[10%] lg:py-20">
          <div><div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#758293]">Seven ways to show up</div><h2 className="mt-5 font-editorial text-4xl leading-tight tracking-[-.04em] text-[#1c3044] sm:text-[42px]">There’s a layout<br />for <i className="font-normal text-[#ad6d52]">your kind of work.</i></h2><p className="mt-4 max-w-[370px] text-sm leading-7 text-[#6f7c85]">From a first role to your next big step, start with a layout that lets your experience speak for itself.</p><button className="mt-6 inline-flex items-center gap-4 bg-[#254c60] px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-[#193b4d]" onClick={() => setMode('templates')}>Meet the templates <Icon name="arrow" /></button></div>
          <div className="flex items-end justify-center gap-4 sm:justify-end sm:gap-6">{templates.slice(0, 3).map(([name]) => <button key={name} className="group text-left text-xs font-medium text-[#314657]" onClick={() => setMode('templates')}><div className="flex h-[195px] w-[112px] flex-col gap-2 border border-[#e0e2dc] bg-white p-4 shadow-[0_8px_20px_-14px_rgba(31,47,58,.45)] transition group-hover:-translate-y-1 sm:h-[230px] sm:w-[145px]"><span className="mb-2 h-2 w-3/5 bg-[#385a70]"/><span className="h-[3px] w-5/6 bg-[#b6c3c3]"/><span className="h-[3px] w-2/3 bg-[#cbd2d0]"/><i className="mt-3 h-px w-full bg-[#e1e4e0]"/><i className="h-[3px] w-full bg-[#d6ddda]"/><i className="h-[3px] w-4/5 bg-[#d6ddda]"/><i className="h-px w-full bg-[#e1e4e0]"/></div><b className="mt-3 block">{name}</b></button>)}</div>
        </section>
        <section className="flex flex-col gap-8 px-6 py-16 sm:px-10 md:flex-row md:items-center md:justify-between lg:px-[10%] lg:py-20"><div><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#758293]">One good page can change a lot</span><h2 className="mt-4 font-editorial text-4xl leading-tight tracking-[-.04em] text-[#1c3044]">Your experience deserves<br />to be <i className="font-normal text-[#ad6d52]">seen.</i></h2></div><button className="inline-flex min-h-14 items-center justify-center gap-4 self-start bg-[#254c60] px-6 text-sm font-semibold text-white transition hover:bg-[#193b4d] md:self-auto" onClick={start}>Start your resume <Icon name="arrow" /></button></section>
      </main>
      <footer className="flex flex-col gap-4 border-t border-[#e8e5dd] px-6 py-6 text-xs text-[#8b959d] sm:flex-row sm:items-center sm:justify-between sm:px-[7%]"><span className="flex items-center gap-2 font-semibold text-[#1b2b3c]"><span className="grid h-7 w-7 place-items-center bg-[#254c60] font-editorial text-base font-normal text-white">R</span>ResumeForge</span><span>Build a resume worth sending.</span><span>© 2026 ResumeForge</span></footer>
    </div>
  )
}
