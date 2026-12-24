import { useResumeBuilder } from '../../hooks/useResumeBuilder.js';
import Icon from '../ui/Icon.jsx';
import { DynamicSectionEditor, CustomSectionEditor } from '../resume/EditorFields.jsx';
import PersonalInformationForm from './PersonalInformationForm.jsx';
export default function ResumeEditorPanel() {
const { tab, orderedSections, active, setActive, resume, update, notify } = useResumeBuilder();
const activeSectionIndex = orderedSections.findIndex((section) => section.id === active);
const isLastSection = activeSectionIndex === orderedSections.length - 1;
return <section
            className={`editor-panel relative min-h-0 overflow-auto bg-[#fbfaf7] px-5 pb-6 pt-6 sm:px-7 max-[760px]:h-[calc(100dvh-284px)] max-[760px]:px-4 ${
              tab === "preview" ? "mobile-hide" : ""
            }`}
          >
            <div className="editor-heading mb-6 flex items-start justify-between gap-4 border-b border-[#e7e5dd] pb-5">
              <div>
                <div className="eyebrow text-[10px] font-bold tracking-[.16em] text-[#8b969b]">
                  SECTION{" "}
                  {String(
                    orderedSections.findIndex((s) => s.id === active) + 1
                  ).padStart(2, "0")}{" "}
                  OF {String(orderedSections.length).padStart(2, "0")}
                </div>
                <h1 className="mt-2 font-editorial text-3xl tracking-[-.04em] text-[#243b4b]">{orderedSections.find((s) => s.id === active)?.label}</h1>
                {/* <p className="mt-2 text-xs leading-5 text-[#7b878c]">
                  Make it yours. Your changes appear in the preview as you type.
                </p> */}
              </div>
              <div className="step-control flex gap-1">
                <button
                  className="grid h-8 w-8 place-items-center border border-[#e1e5e1] text-[#718087] transition hover:border-[#b9c9c6] hover:bg-[#edf1ee] hover:text-[#254c60]"
                  aria-label="Previous section"
                  onClick={() =>
                    setActive(
                      orderedSections[
                        Math.max(
                          0,
                          orderedSections.findIndex((s) => s.id === active) - 1
                        )
                      ]?.id || active
                    )
                  }
                >
                  <Icon name="arrowLeft" size={15} />
                </button>
                <button
                  className="grid h-8 w-8 place-items-center border border-[#e1e5e1] text-[#718087] transition hover:border-[#b9c9c6] hover:bg-[#edf1ee] hover:text-[#254c60]"
                  aria-label="Next section"
                  onClick={() =>
                    setActive(
                      orderedSections[
                        Math.min(
                          orderedSections.length - 1,
                          orderedSections.findIndex((s) => s.id === active) + 1
                        )
                      ]?.id || active
                    )
                  }
                >
                  <Icon name="arrowRight" size={15} />
                </button>
              </div>
            </div>
            {active === "PERSONAL" && <PersonalInformationForm />}
            {active === "SUMMARY" && (
              <>
                <div className="editor-content-card field full flex flex-col gap-2">
                  <label className="text-xs font-semibold text-[#566774]" htmlFor="summary">Professional summary</label>
                  <textarea
                    id="summary"
                    rows="7"
                    value={resume.summary}
                    onChange={(e) => update("summary", e.target.value)}
                    placeholder="A few sentences about your experience and what you do best."
                    className="min-h-32 border border-[#dfe4e0] bg-[#fffefa] px-3 py-2.5 text-sm leading-6 text-[#263a49] outline-none transition placeholder:text-[#a0a9a9] focus:border-[#66838a] focus:ring-2 focus:ring-[#315f9e]/15"
                  />
                  <small className="field-hint text-[11px] text-[#8c979a]">
                    Aim for 2–4 sentences that sound like you.
                  </small>
                </div>
                <button
                  className="ai-button mt-3 inline-flex items-center gap-2 border border-[#dfe6e0] bg-[#f4f6f1] px-3 py-2 text-xs font-medium text-[#536d68] transition hover:bg-[#eaf0e9]"
                  onClick={() =>
                    notify("AI writing needs a Gemini API key on the server")
                  }
                >
                  <Icon name="spark" /> Improve with AI <span>Coming soon</span>
                </button>
              </>
            )}
            {orderedSections.find((section) => section.id === active)
              ?.dataKey && (
              <DynamicSectionEditor
                section={orderedSections.find(
                  (section) => section.id === active
                )}
                items={
                  resume[
                    orderedSections.find((section) => section.id === active)
                      .dataKey
                  ] || []
                }
                onChange={(items) =>
                  update(
                    orderedSections.find((section) => section.id === active)
                      .dataKey,
                    items
                  )
                }
              />
            )}
            {active === "SKILLS" && (
              <div className="editor-content-card field full flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#566774]" htmlFor="skills">Skills</label>
                <textarea
                  id="skills"
                  rows="6"
                  value={resume.skills || ""}
                  onChange={(e) => update("skills", e.target.value)}
                  placeholder="Add skills separated by commas"
                  className="min-h-28 border border-[#dfe4e0] bg-[#fffefa] px-3 py-2.5 text-sm leading-6 text-[#263a49] outline-none transition placeholder:text-[#a0a9a9] focus:border-[#66838a] focus:ring-2 focus:ring-[#315f9e]/15"
                />
                <small className="field-hint text-[11px] text-[#8c979a]">
                  Separate each skill with a comma.
                </small>
                <div className="skill-chips mt-3 flex flex-wrap gap-2">
                  {resume.skills
                    .split(",")
                    .filter(Boolean)
                    .map((s) => (
                      <span className="border border-[#e0e7e2] bg-[#f0f3ef] px-2 py-1 text-[10px] text-[#5b6f75]" key={s}>{s.trim()}</span>
                    ))}
                </div>
              </div>
            )}
            {active === "INTERESTS" && (
              <div className="editor-content-card field full flex flex-col gap-2">
                <label className="text-xs font-semibold text-[#566774]" htmlFor="interests">Interests</label>
                <textarea
                  id="interests"
                  rows="4"
                  value={resume.interests || ""}
                  onChange={(e) => update("interests", e.target.value)}
                  placeholder="Add interests separated by commas"
                  className="min-h-24 border border-[#dfe4e0] bg-[#fffefa] px-3 py-2.5 text-sm leading-6 text-[#263a49] outline-none transition placeholder:text-[#a0a9a9] focus:border-[#66838a] focus:ring-2 focus:ring-[#315f9e]/15"
                />
              </div>
            )}
            {active.startsWith("CUSTOM_") && (
              <CustomSectionEditor
                section={resume.customSections.find(
                  (item) => item.id === active
                )}
                customSections={resume.customSections}
                onChange={(customSections) =>
                  update("customSections", customSections)
                }
              />
            )}
            <div className="editor-footer mt-8 flex items-center justify-between gap-4 border-t border-[#e7e5dd] pt-4 text-[10px] text-[#8a969a]">
              <span>Changes save automatically</span>
              <button
                className="button primary inline-flex items-center gap-3 bg-[#254c60] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#193b4d]"
                disabled={isLastSection}
                title={isLastSection ? 'You are on the last section' : 'Continue to next section'}
                onClick={() => {
                  setActive(
                    orderedSections[
                      Math.min(
                        orderedSections.length - 1,
                        orderedSections.findIndex((s) => s.id === active) + 1
                      )
                    ]?.id || active
                  );
                  window.scrollTo(0, 0);
                }}
              >
                Continue to next section
              </button>
            </div>
          </section>;
}
