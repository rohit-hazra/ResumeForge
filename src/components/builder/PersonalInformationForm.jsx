import { useResumeBuilder } from '../../hooks/useResumeBuilder.js'
import Icon from '../ui/Icon.jsx'
import FormField from '../ui/FormField.jsx'

export default function PersonalInformationForm() {
  const { resume, update, notify } = useResumeBuilder()
  const Field = FormField
  return <>
                <section className="editor-content-card personal-details-card" aria-label="Personal details">
                <div className="form-grid grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
                  <Field
                    label="Full name"
                    value={resume.personal.name}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, name: v })
                    }
                    placeholder="Your name"
                  />
                  <Field
                    label="Professional title"
                    value={resume.personal.role}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, role: v })
                    }
                    placeholder="e.g. Product Designer"
                  />
                  <Field
                    label="Email address"
                    value={resume.personal.email}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, email: v })
                    }
                    placeholder="you@example.com"
                  />
                  <Field
                    label="Phone"
                    value={resume.personal.phone}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, phone: v })
                    }
                    placeholder="+1 (555) 000-0000"
                  />
                  <Field
                    label="Location"
                    value={resume.personal.location}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, location: v })
                    }
                    placeholder="City, Country"
                  />
                  <Field
                    label="LinkedIn"
                    value={resume.personal.linkedin}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, linkedin: v })
                    }
                    placeholder="linkedin.com/in/you"
                  />
                  <Field
                    label="GitHub"
                    value={resume.personal.github}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, github: v })
                    }
                    placeholder="github.com/you"
                  />
                  <Field
                    label="Website"
                    value={resume.personal.website}
                    onChange={(v) =>
                      update("personal", { ...resume.personal, website: v })
                    }
                    placeholder="yourwebsite.com"
                  />
                </div>
                </section>
                <section className="profile-photo-card mt-7" aria-labelledby="profile-photo-title">
                  <header className="profile-photo-heading">
                    <span><Icon name="user" size={18} /></span>
                    <div>
                      <p>Optional detail</p>
                      <h2 id="profile-photo-title">Profile photo</h2>
                      <small>Add a professional image for templates that support one.</small>
                    </div>
                  </header>
                <div className="photo-row mt-5 flex flex-wrap items-center gap-3 border-t border-[#e7e5dd] pt-4">
                  <div className="photo-symbol grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full border border-dashed border-[#cbd5d1] bg-[#f3f5f1] text-[#87949a]">
                    {resume.personal.photo ? (
                      <img
                        src={resume.personal.photo}
                        alt="Profile"
                        className="h-full w-full object-cover"
                        style={{
                          objectPosition: `50% ${
                            resume.personal.photoPosition ?? 50
                          }%`,
                        }}
                      />
                    ) : (
                      <Icon name="user" size={24} />
                    )}
                  </div>
                  <div className="photo-copy min-w-0 flex-1">
                    <b className="block text-xs font-semibold text-[#455762]">
                      {resume.personal.photo ? 'Photo uploaded' : 'No photo selected'}
                    </b>
                    <p>JPG or PNG · Up to 2 MB</p>
                  </div>
                  <label className="button outline upload-button relative inline-flex cursor-pointer items-center overflow-hidden border border-[#d9e1dd] bg-[#fffefa] px-3 py-2 text-[11px] font-medium text-[#536a73] transition hover:bg-[#edf2ee]">
                    <Icon name={resume.personal.photo ? "edit" : "plus"} size={14} />
                    {resume.personal.photo ? "Replace photo" : "Add a photo"}
                    <input
                      type="file"
                      accept="image/png,image/jpeg"
                      hidden
                      onChange={(e) => {
                        const f = e.target.files[0];
                        if (!f) return;
                        if (f.size > 2 * 1024 * 1024) {
                          notify("Choose an image smaller than 2 MB");
                          return;
                        }
                        const reader = new FileReader();
                        reader.onload = () =>
                          update("personal", {
                            ...resume.personal,
                            photo: reader.result,
                          });
                        reader.readAsDataURL(f);
                      }}
                    />
                  </label>
                  {resume.personal.photo && (
                    <button
                      className="text-action px-2 py-2 text-[11px] text-[#9a6258] hover:text-[#7e433a]"
                      aria-label="Remove profile photo"
                      onClick={() =>
                        update("personal", { ...resume.personal, photo: "" })
                      }
                    >
                      Remove
                    </button>
                  )}
                </div>
                <label
                  className={`photo-toggle ml-0 mt-4 flex flex-wrap items-center gap-2 text-[11px] text-[#65757d] ${
                    !resume.personal.photo ? "disabled" : ""
                  }`}
                >
                  <input
                    type="checkbox"
                    disabled={!resume.personal.photo}
                    checked={resume.personal.includePhoto}
                    onChange={(e) =>
                      update("personal", {
                        ...resume.personal,
                        includePhoto: e.target.checked,
                      })
                    }
                  />{" "}
                  Include photo in resume{" "}
                  <span className="ml-auto text-[10px] text-[#929da0]">
                    {resume.personal.photo
                      ? "Shown in supported templates"
                      : "Add a photo to enable this option"}
                  </span>
                </label>
                {resume.personal.photo && (
                  <label className="photo-position ml-0 mt-3 flex items-center gap-3 text-[11px] text-[#687982]">
                    Adjust photo crop{" "}
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={resume.personal.photoPosition ?? 50}
                      onChange={(e) =>
                        update("personal", {
                          ...resume.personal,
                          photoPosition: Number(e.target.value),
                        })
                      }
                    />
                    <output>{resume.personal.photoPosition ?? 50}%</output>
                  </label>
                )}
                <div className="tip mt-5 flex items-start gap-3 border border-[#e4e9e3] bg-[#f0f3ed] p-3 text-xs leading-5 text-[#6c7d7d]">
                  <span className="text-[#63816e]">
                    <Icon name="spark" />
                  </span>
                  <p>
                    <b className="font-semibold text-[#50666d]">A quick note on photos</b>
                    <br />
                    Photos are optional. Most ATS-friendly resumes work well
                    without one.
                  </p>
                </div>
                </section>
              </>
}
