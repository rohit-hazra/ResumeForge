import { defaultSectionOrder, sectionDefinitions } from '../../data/resume.js';
import Icon from '../ui/Icon.jsx';
import { resolveFontFamily } from '../../utils/fontFamilies.js';

const templateAliases = {
  classic: 'centered-classic',
  modern: 'modern-accent',
  minimal: 'minimal',
  fresher: 'ats-standard',
  developer: 'compact-pro',
};

function ResumeDocument({ resume, templateClass, pageSections, showHeader = true, pageIndex = 0, measureRef }) {
  const personal = resume.personal || {};
  const template = resolveTemplate(templateClass || resume.template);
  const customization = {
    font: 'DM Sans Variable',
    fontSize: 10,
    sectionSpacing: 20,
    pageMargin: 76,
    ...resume.customization,
  };
  const typography = createTypographyVariables(customization.fontSize);
  const sections = getOrderedSections(resume);

  return (
    <article
      ref={measureRef}
      className={`resume-page resume-${template}`}
      style={{
        fontFamily: resolveFontFamily(customization.font),
        '--resume-heading-color': customization.headingColor || '#30343b',
        '--resume-section-spacing': `${customization.sectionSpacing}px`,
        '--resume-page-margin-x': `${customization.pageMargin}px`,
        '--resume-page-margin-y': `${Math.round(customization.pageMargin * 0.9)}px`,
        ...typography,
      }}
    >
      {showHeader && <ResumeHeader personal={personal} template={template} />}
      <ResumeLayout sections={sections} pageSections={pageSections} resume={resume} template={template} pageIndex={pageIndex} />
    </article>
  );
}

function resolveTemplate(value = '') {
  const normalized = String(value)
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
  return templateAliases[normalized] || normalized || 'centered-classic';
}

function getOrderedSections(resume) {
  const definitions = [
    ...sectionDefinitions.filter((section) => section.id !== 'CUSTOM'),
    ...(resume.customSections || []).map((section) => ({
      id: section.id,
      label: section.title || 'Custom section',
      kind: 'customItem',
    })),
  ];

  return (resume.sectionOrder || defaultSectionOrder)
    .filter((id) => id !== 'PERSONAL')
    .map((id) => definitions.find((section) => section.id === id))
    .filter(Boolean);
}

function ResumeHeader({ personal, template }) {
  const photo = personal.includePhoto && personal.photo;

  return (
    <header className="resume-head">
      {photo && (
        <img
          className="resume-photo"
          src={personal.photo}
          alt=""
          style={{ objectPosition: `50% ${personal.photoPosition ?? 50}%` }}
        />
      )}
      <div className="resume-identity">
        {personal.name && <h2>{personal.name}</h2>}
        {personal.role && <p className="resume-role">{personal.role}</p>}
      </div>
      {template !== 'sidebar-pro' && <ResumeContact personal={personal} />}
      {template === 'modern-accent' && <span className="resume-accent-rule" />}
    </header>
  );
}

function ResumeContact({ personal }) {
  const contactDetails = [
    { type: 'email', value: personal.email, icon: 'mail' },
    { type: 'phone', value: personal.phone, icon: 'phone' },
    { type: 'github', value: personal.github, icon: 'github' },
    { type: 'linkedin', value: personal.linkedin, icon: 'linkedin' },
    { type: 'location', value: personal.location, icon: 'pin' },
    { type: 'website', value: personal.website, icon: 'globe' },
  ].filter((detail) => detail.value);

  if (contactDetails.length === 0) return null;

  return (
    <div className="resume-contact">
      {contactDetails.map(({ type, value, icon }) => (
        <span className="resume-contact-item" key={type}>
          <Icon name={icon} size={10} className="icon resume-contact-icon" />
          <span>{value}</span>
        </span>
      ))}
    </div>
  );
}

function ResumeLayout({ sections, pageSections, resume, template, pageIndex }) {
  const layouts = {
    'centered-classic': CenteredClassicLayout,
    'ats-standard': AtsStandardLayout,
    'modern-split': ModernSplitLayout,
    'sidebar-pro': SidebarProLayout,
    minimal: MinimalLayout,
    'modern-accent': ModernAccentLayout,
    'compact-pro': CompactProLayout,
  };
  const Layout = layouts[template] || CenteredClassicLayout;
  return <Layout sections={sections} pageSections={pageSections} resume={resume} pageIndex={pageIndex} />;
}

function CenteredClassicLayout({ sections, pageSections, resume }) {
  return <ResumeSectionList sections={pageSections?.main || sections} resume={resume} />;
}

function AtsStandardLayout({ sections, pageSections, resume }) {
  return <ResumeSectionList sections={pageSections?.main || sections} resume={resume} />;
}

function MinimalLayout({ sections, pageSections, resume }) {
  return <ResumeSectionList sections={pageSections?.main || sections} resume={resume} />;
}

function ModernAccentLayout({ sections, pageSections, resume }) {
  return <ResumeSectionList sections={pageSections?.main || sections} resume={resume} />;
}

function ModernSplitLayout({ sections, pageSections, resume }) {
  const sideSections = pageSections?.side || takeSections(sections, ['SUMMARY', 'SKILLS', 'LANGUAGES']);
  const mainSections = pageSections?.main || sections.filter((section) => !takeSections(sections, ['SUMMARY', 'SKILLS', 'LANGUAGES']).includes(section));
  return (
    <div className="resume-columns resume-columns-modern-split">
      <aside className="resume-column resume-side-column">
        <ResumeSectionList sections={sideSections} resume={resume} />
      </aside>
      <div className="resume-column resume-main-column">
        <ResumeSectionList sections={mainSections} resume={resume} />
      </div>
    </div>
  );
}

function SidebarProLayout({ sections, pageSections, resume, pageIndex }) {
  const sideSections = pageSections?.side || takeSections(sections, ['SKILLS', 'LANGUAGES', 'INTERESTS']);
  const mainSections = pageSections?.main || sections.filter((section) => !takeSections(sections, ['SKILLS', 'LANGUAGES', 'INTERESTS']).includes(section));
  return (
    <div className="resume-columns resume-columns-sidebar-pro">
      <aside className="resume-column resume-side-column">
        {pageIndex === 0 && <>
          <h3 className="resume-contact-heading">CONTACT</h3>
          <ResumeContact personal={resume.personal || {}} />
        </>}
        <ResumeSectionList sections={sideSections} resume={resume} />
      </aside>
      <div className="resume-column resume-main-column">
        <ResumeSectionList sections={mainSections} resume={resume} />
      </div>
    </div>
  );
}

function CompactProLayout({ sections, pageSections, resume }) {
  const leftSections = pageSections?.main || takeSections(sections, ['EXPERIENCE', 'INTERNSHIPS', 'PROJECTS']);
  const rightSections = pageSections?.side || sections.filter((section) => !takeSections(sections, ['EXPERIENCE', 'INTERNSHIPS', 'PROJECTS']).includes(section));
  return (
    <>
      <ResumeSectionList sections={pageSections?.full || takeSections(sections, ['SUMMARY'])} resume={resume} className="resume-compact-summary" />
      <div className="resume-columns resume-columns-compact-pro">
        <div className="resume-column resume-main-column">
          <ResumeSectionList sections={leftSections} resume={resume} />
        </div>
        <aside className="resume-column resume-side-column">
          <ResumeSectionList sections={rightSections} resume={resume} />
        </aside>
      </div>
    </>
  );
}

function takeSections(sections, ids) {
  return sections.filter((section) => ids.includes(section.id));
}

function ResumeSectionList({ sections, resume, className = '' }) {
  return (
    <div className={className}>
      {sections.map((item) => {
        const section = item.section || item;
        if (!hasSectionContent(section, resume)) return null;
        return <ResumeSection key={`${section.id}-${item.entryIndexes?.join('-') || 'all'}`} section={section} resume={resume} entryIndexes={item.entryIndexes} />;
      })}
    </div>
  );
}

function hasSectionContent(section, resume) {
  if (section.kind === 'summary') return Boolean(resume.summary?.trim());
  if (section.kind === 'skills') return Boolean(resume.skills?.trim());
  if (section.kind === 'interests') return Boolean(resume.interests?.trim());
  if (section.kind === 'customItem') {
    return Boolean(resume.customSections?.find((item) => item.id === section.id)?.items?.some((item) => item.trim()));
  }
  if (!section.dataKey) return false;

  return (resume[section.dataKey] || []).some((entry) =>
    Object.values(entry || {}).some((value) =>
      Array.isArray(value)
        ? value.some((item) => String(item).trim())
        : String(value ?? '').trim()
    )
  );
}

function ResumeSection({ section, resume, entryIndexes }) {
  return (
    <section className={`resume-section resume-section-${section.id.toLowerCase()}`} data-section-id={section.id}>
      <h3>{section.label}</h3>
      {section.kind === 'summary' && resume.summary && <p>{resume.summary}</p>}
      {section.dataKey && (
        <ResumeEntries section={section} items={resume[section.dataKey] || []} entryIndexes={entryIndexes} />
      )}
      {section.kind === 'skills' && resume.skills && <p>{resume.skills}</p>}
      {section.kind === 'interests' && resume.interests && <p>{resume.interests}</p>}
      {section.kind === 'customItem' && (
        <ResumeEntries
          section={section}
          items={resume.customSections?.find((item) => item.id === section.id)?.items || []}
          entryIndexes={entryIndexes}
        />
      )}
    </section>
  );
}

function ResumeEntries({ section, items, entryIndexes }) {
  const visibleItems = entryIndexes ? entryIndexes.map((index) => items[index]).filter((item) => item !== undefined) : items;
  if (section.kind === 'customItem') {
    return (
      <ul className="custom-resume-items">
        {visibleItems.filter(Boolean).map((item, index) => <li key={`${section.id}-${index}`}>{item}</li>)}
      </ul>
    );
  }

  return visibleItems.map((item, index) => (
    <div className="resume-item" key={`${section.id}-${index}`}>
      <div className="resume-item-top">
        <b>{item.role || item.degree || item.name || item.title || section.label}</b>
        <span>{item.dates || item.date}</span>
      </div>
      <div className="resume-subline">
        {item.company || item.school || item.organization || item.publisher || item.location || item.proficiency || item.technologies || item.url}
      </div>
      {(item.description || item.detail || item.items) && (
        <div className="resume-item-description">
          {Array.isArray(item.items) ? (
            <ul>{item.items.filter(Boolean).map((line, lineIndex) => <li key={lineIndex}>{line}</li>)}</ul>
          ) : item.description ? (
            <ul>{item.description.split('\n').filter(Boolean).map((line, lineIndex) => <li key={lineIndex}>{line}</li>)}</ul>
          ) : (
            <p>{item.detail}</p>
          )}
        </div>
      )}
      {item.technologies && section.id !== 'PROJECTS' && (
        <div className="resume-subline">{item.technologies}</div>
      )}
    </div>
  ));
}

function createTypographyVariables(fontSize) {
  return {
    '--resume-main-size': `${fontSize}pt`,
    '--resume-heading-size': `${fontSize * 2.2}pt`,
    '--resume-role-size': `${fontSize * 1.1}pt`,
    '--resume-contact-size': `${fontSize * 0.8}pt`,
    '--resume-section-size': `${fontSize * 0.9}pt`,
    '--resume-entry-size': `${fontSize * 0.9}pt`,
    '--resume-meta-size': `${fontSize * 0.8}pt`,
    '--resume-subline-size': `${fontSize * 0.8}pt`,
    '--resume-paper-main-size': `${fontSize}pt`,
    '--resume-paper-heading-size': `${fontSize * 2.2}pt`,
    '--resume-paper-role-size': `${fontSize * 1.1}pt`,
    '--resume-paper-contact-size': `${fontSize * 0.8}pt`,
    '--resume-paper-section-size': `${fontSize * 0.9}pt`,
    '--resume-paper-entry-size': `${fontSize * 0.9}pt`,
    '--resume-paper-meta-size': `${fontSize * 0.8}pt`,
  };
}

export default ResumeDocument;
