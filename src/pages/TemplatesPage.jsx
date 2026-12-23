import { useResumeBuilder } from '../hooks/useResumeBuilder.js'
import SiteHeader from '../components/layout/SiteHeader.jsx'
import Icon from '../components/ui/Icon.jsx'
import ResumeDocument from '../components/resume/ResumeDocument.jsx'
import { templates } from '../data/resume.js'

export default function TemplatesPage() {
  const { start, setMode, update, resume } = useResumeBuilder()
  return (
    <div className="mx-auto min-h-screen max-w-[1440px] bg-[#f8f7f3] text-[#1b2b3c]">
      <SiteHeader start={start} />
      <main className="px-5 pb-20 pt-10 sm:px-10 sm:pt-14 lg:px-[9%]">
        <button className="mb-10 inline-flex items-center gap-2 text-sm font-medium text-[#647381] transition hover:text-[#ad6d52]" onClick={() => setMode('home')}><Icon name="arrowLeft" size={15} />Back to home</button>
        <div className="text-[11px] font-semibold uppercase tracking-[.2em] text-[#758293]">The collection</div>
        <div className="mt-4 flex flex-col justify-between gap-5 border-b border-[#e5e1d8] pb-9 md:flex-row md:items-end">
          <h1 className="font-editorial text-[clamp(2.8rem,6vw,5rem)] leading-[1] tracking-[-.05em] text-[#1c3044]">Good work deserves<br />a good first impression.</h1>
          <p className="max-w-[270px] pb-1 text-sm leading-6 text-[#75818b]">Seven considered layouts. One resume that’s entirely yours.</p>
        </div>
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{templates.map(([name, desc]) => <button key={name} className="group border border-[#e7e3db] bg-[#fcfbf8] p-3 text-left transition hover:-translate-y-1 hover:border-[#b5c2c2] hover:shadow-[0_18px_38px_-26px_rgba(31,47,58,.45)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315f9e]" onClick={() => { update('template', name); start() }}><div className="template-thumb relative flex h-[250px] items-center justify-center overflow-hidden bg-[#eeede8] p-5 sm:h-[285px]"><div className="h-full w-[190px] overflow-hidden bg-white shadow-[0_10px_26px_-16px_rgba(31,47,58,.45)]"><ResumeDocument resume={resume} templateClass={name.toLowerCase()} /></div><span className="absolute bottom-3 right-3 bg-[#254c60] px-3 py-2 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100">Use this template <Icon name="arrow" /></span></div><div className="flex items-baseline justify-between gap-2 pt-4"><b className="text-sm font-semibold text-[#2b4050]">{name}</b><span className="text-[10px] uppercase tracking-[.12em] text-[#929b9e]">Resume</span></div><span className="mt-1 block text-xs leading-5 text-[#77838d]">{desc}</span></button>)}</div>
      </main>
    </div>
  )
}
