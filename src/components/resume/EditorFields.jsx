import Icon from '../ui/Icon.jsx';
import FormField from '../ui/FormField.jsx';
import { emptyForSection } from '../../data/resume.js';
export function DynamicSectionEditor({ section, items, onChange }) {
  return (
    <>
      {items.map((item, index) => (
        <div className="entry-card mb-4 border border-[#e1e6e1] bg-[#fffefa] p-4" key={`${section.id}-${index}`}>
          <div className="entry-title mb-4 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2">
              <span className="entry-index">{String(index + 1).padStart(2, '0')}</span>
              <b className="truncate text-xs font-semibold text-[#364e5a]">
                {item.role || item.degree || item.name || `${section.label} ${index + 1}`}
              </b>
            </div>
            <button
              className="grid h-8 w-8 place-items-center text-[#929c9e] transition hover:bg-[#f5ece9] hover:text-[#9a6258]"
              aria-label={`Remove ${section.label} entry`}
              onClick={() => onChange(items.filter((_, i) => i !== index))}
            >
              <Icon name="trash" size={15} />
            </button>
          </div>
          <div className="form-grid grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            {section.fields.map(([label, key]) => (
              <FormField
                key={key}
                label={label}
                value={item[key]}
                placeholder={getFieldPlaceholder(section, key)}
                onChange={(value) =>
                  onChange(
                    items.map((entry, i) =>
                      i === index ? { ...entry, [key]: value } : entry
                    )
                  )
                }
              />
            ))}
          </div>
          {section.descriptionLabel && (
            <div className="field full mt-4 flex flex-col gap-2">
              <label className="text-xs font-semibold text-[#566774]">{section.descriptionLabel}</label>
              <textarea
                rows="4"
                value={item.description || item.detail || ""}
                placeholder={getDescriptionPlaceholder(section.descriptionLabel)}
                className="min-h-24 border border-[#dfe4e0] bg-[#fffefa] px-3 py-2.5 text-sm leading-6 text-[#263a49] outline-none transition placeholder:text-[#a0a9a9] focus:border-[#66838a] focus:ring-2 focus:ring-[#315f9e]/15"
                onChange={(e) =>
                  onChange(
                    items.map((entry, i) =>
                      i === index
                        ? {
                            ...entry,
                            [item.description !== undefined
                              ? "description"
                              : "detail"]: e.target.value,
                          }
                        : entry
                    )
                  )
                }
              />
            </div>
          )}
        </div>
      ))}
      <button
        className="add-entry mt-2 flex w-full items-center justify-center gap-2 border border-dashed border-[#cbd5d1] bg-[#f8f9f5] px-3 py-3 text-xs font-medium text-[#536a73] transition hover:border-[#8ca7a1] hover:bg-[#edf2ee]"
        onClick={() => onChange([...items, emptyForSection(section)])}
      >
        <Icon name="plus" /> Add {section.label.toLowerCase().replace(/s$/, "")}
      </button>
    </>
  );
}
export function CustomSectionEditor({ section, customSections, onChange }) {
  if (!section) return null;
  const patch = (changes) =>
    onChange(
      customSections.map((item) =>
        item.id === section.id ? { ...item, ...changes } : item
      )
    );
  return (
    <section className="editor-content-card custom-section-card">
      <FormField
        label="Section title"
        value={section.title}
        placeholder="e.g. Leadership"
        onChange={(title) => patch({ title })}
      />
      <div className="field full mt-4 flex flex-col gap-2">
        <label className="text-xs font-semibold text-[#566774]">Items</label>
        <textarea
          rows="7"
          value={section.items.join("\n")}
          placeholder="Add one item per line"
          className="min-h-32 border border-[#dfe4e0] bg-[#fffefa] px-3 py-2.5 text-sm leading-6 text-[#263a49] outline-none transition placeholder:text-[#a0a9a9] focus:border-[#66838a] focus:ring-2 focus:ring-[#315f9e]/15"
          onChange={(e) => patch({ items: e.target.value.split("\n") })}
        />
        <small className="field-hint text-[11px] text-[#8c979a]">
          Each line appears as a separate bullet in your resume.
        </small>
      </div>
    </section>
  );
}

function getFieldPlaceholder(section, key) {
  if (key === 'name') {
    const examples = {
      PROJECTS: 'e.g. Portfolio redesign',
      CERTIFICATIONS: 'e.g. AWS Certified Developer',
      ACHIEVEMENTS: 'e.g. Employee of the Year',
      LANGUAGES: 'e.g. Spanish',
      PUBLICATIONS: 'e.g. Article or paper title',
      AWARDS: 'e.g. Design Excellence Award',
    };
    return examples[section.id] || `Enter ${section.label.toLowerCase()}`;
  }

  const examples = {
    role: 'e.g. Product Designer',
    degree: 'e.g. BSc Computer Science',
    company: 'Company or organization',
    school: 'School or university',
    location: 'City, Country',
    dates: 'e.g. 2022 – Present',
    technologies: 'e.g. React, TypeScript',
    organization: 'Organization name',
    date: 'e.g. 2024',
    credentialId: 'Credential ID',
    url: 'https://example.com',
    proficiency: 'e.g. Fluent',
    publisher: 'Publisher name',
  };
  return examples[key] || `Enter ${section.fields.find((field) => field[1] === key)?.[0]?.toLowerCase() || 'details'}`;
}

function getDescriptionPlaceholder(label) {
  if (label === 'Highlights') return 'Add accomplishments or responsibilities, one per line.';
  if (label === 'Details') return 'Add relevant details or results.';
  return 'Describe the work, outcome, or impact.';
}
