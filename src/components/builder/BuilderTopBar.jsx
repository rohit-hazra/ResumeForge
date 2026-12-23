import { useEffect, useRef, useState } from 'react';
import { useResumeBuilder } from '../../hooks/useResumeBuilder.js';
import Icon from '../ui/Icon.jsx';
import { resolveFontFamily } from '../../utils/fontFamilies.js';
import { templates } from '../../data/resume.js';
export default function BuilderTopBar() {
  const { setMode, resume, update, saved, downloadPdf, isExporting, templatePickerOpen, setTemplatePickerOpen } = useResumeBuilder();
  const [templateMenuOpen, setTemplateMenuOpen] = useState(false);
  const [customizeMenuOpen, setCustomizeMenuOpen] = useState(false);
  const templateMenuRef = useRef(null);
  const customizeMenuRef = useRef(null);

  useEffect(() => {
    const closeMenus = (event) => {
      if (templateMenuRef.current?.contains(event.target) || customizeMenuRef.current?.contains(event.target)) return;
      setTemplateMenuOpen(false);
      setCustomizeMenuOpen(false);
      setTemplatePickerOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setTemplateMenuOpen(false);
        setCustomizeMenuOpen(false);
        setTemplatePickerOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeMenus);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeMenus);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [setTemplatePickerOpen]);
  return <header className="builder-top sticky top-0 z-20 flex h-[68px] shrink-0 items-center gap-4 border-b border-[#e1e5e2] bg-[#fbfaf7] px-4 text-[#263a49] shadow-[0_2px_8px_-8px_rgba(23,39,48,.4)] sm:gap-6 sm:px-6">
    <button className="builder-brand flex shrink-0 items-center gap-2 text-sm font-bold tracking-[-.03em] text-[#1b2b3c]" onClick={() => setMode("home")} aria-label="ResumeForge home">
      <span className="grid h-7 w-7 place-items-center bg-[#254c60] font-editorial text-base font-normal text-white">R</span>
      <span className="max-[560px]:hidden">ResumeForge</span>
    </button>
    <div className="doc-name document-identity flex h-10 min-w-0 flex-col justify-center gap-0.5 border-l border-[#e1e5e2] pl-4 max-[560px]:hidden">
      <input
        className="w-32 truncate border-0 bg-transparent p-0 text-xs font-semibold text-[#314753] outline-none placeholder:text-[#9aa4a5] sm:w-44"
        aria-label="Resume name"
        value={resume.title}
        placeholder="Name your resume"
        onChange={(e) => update("title", e.target.value)}
      />
      <span className="save-state flex items-center text-[9px] text-[#8b979b]">
        <i className={`mr-1.5 h-1.5 w-1.5 rounded-full ${saved ? "is-saved bg-[#55936c]" : "bg-[#c39a67]"}`} />
        {saved ? "Saved just now" : "Saving…"}
      </span>
    </div>
    <div className="top-actions flex min-w-0 items-center gap-1.5 sm:gap-3">
      <details
        ref={templateMenuRef}
        className="template-picker relative"
        open={templateMenuOpen || templatePickerOpen}
        onToggle={(event) => {
          const isOpen = event.currentTarget.open;
          setTemplateMenuOpen(isOpen);
          setTemplatePickerOpen(false);
          if (isOpen) setCustomizeMenuOpen(false);
        }}
      >
        <summary aria-label="Change template" title="Change template">
          <Icon name="grid" size={15} /> <span className="max-[560px]:hidden">Template</span><Icon name="chev" size={13} />
        </summary>
        <div className="template-picker-menu" role="menu" aria-label="Resume templates">
          <p>Choose a layout</p>
          {templates.map(([name, description]) => (
            <button
              type="button"
              role="menuitemradio"
              aria-checked={resume.template === name}
              className={resume.template === name ? 'is-selected' : ''}
              key={name}
              onClick={() => {
                update('template', name);
                setTemplateMenuOpen(false);
                setTemplatePickerOpen(false);
              }}
            >
              <span><b>{name}</b><small>{description}</small></span>
              {resume.template === name && <Icon name="check" size={16} />}
            </button>
          ))}
        </div>
      </details>
      <details
        ref={customizeMenuRef}
        className="type-settings relative"
        open={customizeMenuOpen}
        onToggle={(event) => {
          const isOpen = event.currentTarget.open;
          setCustomizeMenuOpen(isOpen);
          if (isOpen) setTemplateMenuOpen(false);
        }}
      >
        <summary aria-label="Customize resume layout and typography" title="Customize resume">
          <b>Aa</b><span>Customize</span>
        </summary>
        <div className="type-settings-popover">
          <label>
            Font family
            <select
              value={resolveFontFamily(resume.customization.font)}
              style={{ fontFamily: resolveFontFamily(resume.customization.font) }}
              onChange={(event) => update('customization', {
                ...resume.customization,
                font: event.target.value,
              })}
            >
              <optgroup label="Sans Serif">
                <option value="DM Sans Variable">DM Sans</option>
                <option value="Inter Variable">Inter</option>
                <option value="Roboto Flex Variable">Roboto Flex</option>
                <option value="Source Sans 3">Source Sans 3</option>
                <option value="IBM Plex Sans Variable">IBM Plex Sans</option>
              </optgroup>

              <optgroup label="Serif">
                <option value="Lora Variable">Lora</option>
                <option value="Merriweather Variable">Merriweather</option>
                <option value="Times New Roman">Times New Roman</option>
              </optgroup>
            </select>
          </label>
          <label>
            Font size
            <select
              value={resume.customization.fontSize}
              onChange={(event) => update('customization', {
                ...resume.customization,
                fontSize: Number(event.target.value),
              })}
            >
              <option value={9}>Compact</option>
              <option value={10}>Standard</option>
              <option value={11}>Comfortable</option>
              <option value={12}>Large</option>
              <option value={13}>Extra Large</option>
            </select>
          </label>
          <label>
            Section heading color
            <select
              value={resume.customization.headingColor || '#30343b'}
              onChange={(event) => update('customization', {
                ...resume.customization,
                headingColor: event.target.value,
              })}
            >
              <option value="#30343b">Graphite</option>
              <option value="#1f3a5f">Deep blue</option>
              <option value="#5a2632">Oxblood</option>
              <option value="#2e4a3f">Forest</option>
              <option value="#6b3d16">Umber</option>
            </select>
          </label>
          <fieldset className="customization-group">
            <legend>Section spacing</legend>
            <div className="customization-options">
              {[
                ['Compact', 12],
                ['Standard', 20],
                ['Open', 28],
              ].map(([label, value]) => (
                <label className="customization-option" key={value}>
                  <input
                    type="radio"
                    name="section-spacing"
                    value={value}
                    checked={Number(resume.customization.sectionSpacing ?? 20) === value}
                    onChange={() => update('customization', {
                      ...resume.customization,
                      sectionSpacing: value,
                    })}
                  />
                  <strong>{label}</strong>
                  <small>{value}px</small>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset className="customization-group">
            <legend>Page margins</legend>
            <div className="customization-options">
              {[
                ['Narrow', 56],
                ['Standard', 76],
                ['Wide', 96],
              ].map(([label, value]) => (
                <label className="customization-option" key={value}>
                  <input
                    type="radio"
                    name="page-margins"
                    value={value}
                    checked={Number(resume.customization.pageMargin ?? 76) === value}
                    onChange={() => update('customization', {
                      ...resume.customization,
                      pageMargin: value,
                    })}
                  />
                  <strong>{label}</strong>
                  <small>{value}px</small>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </details>
      <button
        className="button primary small inline-flex min-h-9 items-center gap-2 bg-[#254c60] px-3 text-xs font-semibold text-white transition hover:bg-[#193b4d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand max-[560px]:px-2"
        onClick={downloadPdf}
        disabled={isExporting}
        aria-label={isExporting ? 'Preparing PDF' : 'Download PDF'}
        title={isExporting ? 'Preparing PDF' : 'Download PDF'}
      >
        <Icon name="download" /> {isExporting ? 'Preparing PDF…' : 'Download PDF'}
      </button>
    </div>
  </header>;
}
