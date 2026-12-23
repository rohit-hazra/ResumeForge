import { useResumeBuilder } from '../../hooks/useResumeBuilder.js';
import Icon from '../ui/Icon.jsx';
import { sectionDefinitions } from '../../data/resume.js';
export default function SectionSidebar() {
const { tab, orderedSections, active, setActive, setTab, moveSection, removeSection, showAddSection, setShowAddSection, resume, addSection } = useResumeBuilder();
return <aside
            className={`editor-nav relative flex flex-col border-r border-[#e3e7e3] bg-[#f4f5f1] px-3 py-5 max-[760px]:max-h-[137px] max-[760px]:overflow-auto max-[760px]:border-b max-[760px]:border-r-0 max-[760px]:px-2 max-[760px]:py-2 ${tab === "preview" ? "mobile-hide" : ""}`}
          >
            <div className="nav-label mb-3 flex items-center gap-2 px-2 text-[10px] font-bold tracking-[.16em] text-[#88949a] max-[760px]:hidden"><span><Icon name="file" size={13} /></span>YOUR RESUME</div>
            {orderedSections.map((section, i) => (
              <div
                key={section.id}
                className={`section-link-wrap group relative mb-1 flex items-center rounded-sm transition ${
                  active === section.id ? "selected bg-[#e5ebe7]" : "hover:bg-[#ebefec]"
                }`}
              >
                <button
                  className={`section-link flex h-10 min-w-0 flex-1 items-center gap-3 rounded-sm px-2 text-left text-[12px] font-medium transition ${active === section.id ? 'bg-transparent text-[#254c60]' : 'text-[#64717a] hover:bg-transparent hover:text-[#254c60]'}`}
                  title={section.id === 'PERSONAL' ? 'Personal Information stays at the top' : undefined}
                  onClick={() => {
                    setActive(section.id);
                    setTab("edit");
                  }}
                >
                  <span className="section-num w-5 text-[10px] tabular-nums text-[#99a2a4]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="truncate">{section.label}</span>
                  {active === section.id && <span className="nav-dot ml-auto mr-1 h-1.5 w-1.5 rounded-full bg-[#ad6d52]" />}
                </button>
                <span className="reorder-controls gap-0.5 pr-1 opacity-0 transition group-hover:opacity-100 group-focus-within:opacity-100 max-[760px]:opacity-100">
                  <button
                    aria-label={`Move ${section.label} up`}
                    disabled={section.id === 'PERSONAL' || i === 0}
                    onClick={() => moveSection(section.id, -1)}
                  >
                    <Icon name="arrowUp" size={12} />
                  </button>
                  <button
                    aria-label={`Move ${section.label} down`}
                    disabled={section.id === 'PERSONAL' || i === orderedSections.length - 1}
                    onClick={() => moveSection(section.id, 1)}
                  >
                    <Icon name="arrowDown" size={12} />
                  </button>
                  {section.id !== 'PERSONAL' && (
                    <button
                      className="remove-section"
                      aria-label={`Remove ${section.label} section`}
                      title={`Remove ${section.label}`}
                      onClick={() => removeSection(section.id)}
                    >
                      <Icon name="trash" size={13} />
                    </button>
                  )}
                </span>
              </div>
            ))}
            <div className="nav-rule my-4 border-t border-[#e1e5e1] max-[760px]:hidden" />
            <button
              className="add-section inline-flex items-center gap-2 px-2 py-2 text-xs font-medium text-[#60727a] transition hover:text-[#254c60]"
              onClick={() => setShowAddSection(!showAddSection)}
            >
              <Icon name="plus" /> Add a section
            </button>
            {showAddSection && (
              <div className="section-picker">
                {[
                  ...sectionDefinitions.filter(
                    (section) => section.id === "CUSTOM" || !resume.sectionOrder.includes(section.id)
                  ),
                  ...resume.customSections
                    .filter((section) => !resume.sectionOrder.includes(section.id))
                    .map((section) => ({ id: section.id, label: section.title })),
                ]
                  .map((section) => (
                    <button
                      key={section.id}
                      onClick={() => addSection(section.id)}
                    >
                      {section.label}
                      <Icon name="plus" size={13} />
                    </button>
                  ))}
              </div>
            )}
            <div className="nav-bottom mt-auto flex items-center gap-2 border-t border-[#e1e5e1] px-1 pt-4 max-[760px]:hidden">
              <span className="nav-avatar grid h-8 w-8 place-items-center rounded-full bg-[#dce6e3] text-xs font-semibold text-[#345565]">J</span>
              <span className="min-w-0">
                <b className="block text-xs font-semibold text-[#455762]">Guest workspace</b>
                <small className="mt-1 block text-[10px] text-[#87929a]">Your resume stays on this device</small>
              </span>
            </div>
          </aside>;
}
