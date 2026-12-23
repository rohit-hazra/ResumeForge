import { useEffect, useRef, useState } from 'react';
import { useResumeBuilder } from '../../hooks/useResumeBuilder.js';
import Icon from '../ui/Icon.jsx';
import A4ResumePreview from '../resume/A4ResumePreview.jsx';

export default function PreviewPanel() {
  const { tab, downloadPdf, isExporting, resume, setMode } = useResumeBuilder();
  const stageRef = useRef(null);
  const [zoom, setZoom] = useState(0.5);
  const [pageCount, setPageCount] = useState(1);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const updateZoom = () => {
      const page = stage.querySelector('.resume-page');
      if (!page) return;
      const pageWidth = parseFloat(getComputedStyle(page).width);
      const stageStyle = getComputedStyle(stage);
      const horizontalPadding = parseFloat(stageStyle.paddingLeft) + parseFloat(stageStyle.paddingRight);
      setZoom(Math.min(1, Math.max(0.25, (stage.clientWidth - horizontalPadding - 16) / pageWidth)));
    };
    const observer = new ResizeObserver(updateZoom);
    observer.observe(stage);
    updateZoom();
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className={`preview-panel flex min-h-0 flex-1 flex-col bg-[#e9ece8] max-[760px]:h-[calc(100dvh-113px)] ${tab === 'edit' ? 'mobile-hide' : ''}`}
    >
      <div className="preview-toolbar flex h-12 shrink-0 items-center justify-between border-b border-[#dce1dd] bg-[#f8f8f5] px-4 sm:px-6">
        <div>
          <strong className="text-xs font-semibold text-[#334a59]">Live preview</strong>
          <span className="live-indicator ml-3 text-[10px] text-[#7b898d]">
            <i /> Up to date
          </span>
        </div>
        <div className="preview-actions">
          <button className="grid h-8 w-8 place-items-center text-[#687781] transition hover:bg-[#edf0ed] hover:text-[#254c60] disabled:opacity-50" aria-label="Download PDF" title="Download PDF" onClick={downloadPdf} disabled={isExporting}>
            <Icon name="download" />
          </button>
        </div>
      </div>
      <div ref={stageRef} className="paper-stage flex min-h-0 flex-1 items-start justify-center overflow-auto p-5 sm:p-8">
        <div className="paper-scale" style={{ zoom }}>
          <A4ResumePreview
            resume={resume}
            templateClass={resume.template.toLowerCase()}
            onPageCount={setPageCount}
          />
        </div>
      </div>
      <div className="preview-bottom flex min-h-11 shrink-0 items-center justify-between border-t border-[#dce1dd] bg-[#f8f8f5] px-4 text-[10px] text-[#819097] sm:px-6">
        <span>
          <Icon name="file" /> A4 · {pageCount} {pageCount === 1 ? 'page' : 'pages'}
        </span>
        <button className="inline-flex items-center gap-2 font-medium text-[#526a76] transition hover:text-[#ad6d52]" onClick={() => setMode('templates')}>
          Change template <Icon name="arrow" />
        </button>
      </div>
    </section>
  );
}
