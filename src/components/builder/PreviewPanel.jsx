import { useEffect, useRef, useState } from 'react';
import { useResumeBuilder } from '../../hooks/useResumeBuilder.js';
import Icon from '../ui/Icon.jsx';
import A4ResumePreview from '../resume/A4ResumePreview.jsx';

export default function PreviewPanel() {
  const { tab, resume } = useResumeBuilder();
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
    <section className={`preview-panel flex min-h-0 flex-1 flex-col bg-[#e9ece8] max-[760px]:h-[calc(100dvh-120px)] ${tab === 'edit' ? 'mobile-hide' : ''}`}>
      <div className="preview-toolbar flex h-14 shrink-0 items-center justify-between border-b border-[#dce1dd] bg-[#f8f8f5] px-4 sm:px-6">
        <div className="preview-title flex items-center gap-3">
          <span className="preview-title-icon"><Icon name="eye" size={16} /></span>
          <div>
            <strong>Live preview</strong>
            <span className="live-indicator"><i /> Updates as you edit</span>
          </div>
        </div>
        <span className="preview-status">A4 document</span>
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
      <div className="preview-bottom flex min-h-12 shrink-0 items-center justify-between border-t border-[#dce1dd] bg-[#f8f8f5] px-4 text-[10px] text-[#819097] sm:px-6">
        <span className="preview-page-count"><Icon name="file" size={14} /> A4 · {pageCount} {pageCount === 1 ? 'page' : 'pages'}</span>
        <span className="preview-hint">Your edits are saved automatically</span>
      </div>
    </section>
  );
}
