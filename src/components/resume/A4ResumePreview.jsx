import { useLayoutEffect, useRef, useState } from 'react'
import { sectionDefinitions } from '../../data/resume.js'
import ResumeDocument from './ResumeDocument.jsx'

function resolveTemplate(value = '') {
  const aliases = { classic: 'centered-classic', modern: 'modern-accent', fresher: 'ats-standard', developer: 'compact-pro' }
  const normalized = String(value).trim().toLowerCase().replace(/\s+/g, '-')
  return aliases[normalized] || normalized || 'centered-classic'
}

function getSectionRole(template, id) {
  if (template === 'modern-split') return ['SUMMARY', 'SKILLS', 'LANGUAGES'].includes(id) ? 'side' : 'main'
  if (template === 'sidebar-pro') return ['SKILLS', 'LANGUAGES', 'INTERESTS'].includes(id) ? 'side' : 'main'
  if (template === 'compact-pro') {
    if (id === 'SUMMARY') return 'full'
    return ['EXPERIENCE', 'INTERNSHIPS', 'PROJECTS'].includes(id) ? 'main' : 'side'
  }
  return 'main'
}

function emptyPage() {
  return { main: [], side: [], full: [] }
}

export default function A4ResumePreview({ resume, templateClass, onPageCount }) {
  const measureRef = useRef(null)
  const [pages, setPages] = useState(null)
  const template = resolveTemplate(templateClass || resume.template)

  useLayoutEffect(() => {
    let active = true
    let frame
    const paginate = async () => {
      await document.fonts?.ready
      frame = requestAnimationFrame(() => {
        const measure = measureRef.current
        if (!active || !measure) return
        const pageStyle = getComputedStyle(measure)
        const horizontalPadding = parseFloat(pageStyle.paddingTop) + parseFloat(pageStyle.paddingBottom)
        const contentHeight = measure.clientHeight - horizontalPadding
        const header = measure.querySelector('.resume-head')
        const layoutOffset = template === 'modern-split' ? 14 : template === 'sidebar-pro' ? 4 : template === 'compact-pro' ? 8 : 0
        const firstPageCapacity = contentHeight - (header?.offsetHeight || 0)
        const sectionElements = new Map(Array.from(measure.querySelectorAll('[data-section-id]')).map((node) => [node.dataset.sectionId, node]))
        const allSections = sectionDefinitions.filter((section) => section.id !== 'PERSONAL' && section.id !== 'CUSTOM')
        const customSections = (resume.customSections || []).map((section) => ({ id: section.id, label: section.title || 'Custom section', kind: 'customItem' }))
        const definitions = new Map([...allSections, ...customSections].map((section) => [section.id, section]))
        const order = (resume.sectionOrder || []).filter((id) => id !== 'PERSONAL')
        const pageGroups = [emptyPage()]
        const sidebarTopPadding = template === 'sidebar-pro'
          ? parseFloat(getComputedStyle(measure.querySelector('.resume-side-column')).paddingTop || 0)
          : 0
        const used = [{ main: 0, side: sidebarTopPadding, full: 0 }]
        if (template === 'sidebar-pro') {
          const sideContact = measure.querySelector('.resume-contact-heading')?.parentElement
          const contact = sideContact?.querySelector('.resume-contact')
          const contactHeading = measure.querySelector('.resume-contact-heading')
          used[0].side += (contact?.offsetHeight || 0)
            + (contactHeading?.offsetHeight || 0)
            + (contactHeading ? parseFloat(getComputedStyle(contactHeading).marginBottom || 0) : 0)
        }
        let pageIndex = 0
        const ensurePage = (index) => {
          while (pageGroups.length <= index) {
            pageGroups.push(emptyPage())
            used.push({ main: 0, side: sidebarTopPadding, full: 0 })
          }
        }
        const capacity = (index) => Math.max(0, (index === 0 ? firstPageCapacity : contentHeight) - layoutOffset)

        for (const id of order) {
          const section = definitions.get(id)
          const node = sectionElements.get(id)
          if (!section || !node) continue
          const column = getSectionRole(template, id)
          const style = getComputedStyle(node)
          const sectionHeight = node.offsetHeight + parseFloat(style.marginTop || 0)
          const remaining = capacity(pageIndex) - used[pageIndex][column]
          if (sectionHeight <= remaining) {
            pageGroups[pageIndex][column].push({ section })
            used[pageIndex][column] += sectionHeight
            continue
          }

          const entries = Array.from(node.querySelectorAll(':scope > .resume-item, :scope > .custom-resume-items > li'))
          if (!entries.length) {
            pageIndex += 1
            ensurePage(pageIndex)
            pageGroups[pageIndex][column].push({ section })
            used[pageIndex][column] += sectionHeight
            continue
          }

          const heading = node.querySelector('h3')
          const headingStyle = heading ? getComputedStyle(heading) : null
          const headingHeight = (heading?.offsetHeight || 0)
            + parseFloat(headingStyle?.marginBottom || 0)
            + parseFloat(style.marginTop || 0)
          let fragmentIndices = []
          let fragmentHeight = headingHeight
          const flushFragment = () => {
            if (!fragmentIndices.length) return
            pageGroups[pageIndex][column].push({ section, entryIndexes: fragmentIndices })
            used[pageIndex][column] += fragmentHeight
            fragmentIndices = []
            fragmentHeight = headingHeight
          }

          entries.forEach((entry, entryIndex) => {
            const entryHeight = entry.offsetHeight + parseFloat(getComputedStyle(entry).marginBottom || 0)
            if (used[pageIndex][column] + fragmentHeight + entryHeight > capacity(pageIndex)) {
              flushFragment()
              pageIndex += 1
              ensurePage(pageIndex)
            }
            fragmentIndices.push(entryIndex)
            fragmentHeight += entryHeight
          })
          flushFragment()
        }

        const usablePages = pageGroups.filter((page) => page.main.length || page.side.length || page.full.length)
        const nextPages = usablePages.length ? usablePages : [emptyPage()]
        setPages(nextPages)
        onPageCount?.(nextPages.length)
      })
    }
    paginate()
    return () => {
      active = false
      if (frame) cancelAnimationFrame(frame)
    }
  }, [resume, template, onPageCount])

  return (
    <>
      <div className="resume-measure" aria-hidden="true">
        <ResumeDocument resume={resume} templateClass={template} measureRef={measureRef} />
      </div>
      {(pages || [emptyPage()]).map((page, index) => (
        <ResumeDocument
          key={`resume-page-${index}`}
          resume={resume}
          templateClass={template}
          pageSections={page}
          showHeader={index === 0}
          pageIndex={index}
        />
      ))}
    </>
  )
}
