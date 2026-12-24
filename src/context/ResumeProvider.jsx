import { useEffect, useRef, useState } from 'react'
import { initialResume, defaultSectionOrder, sectionDefinitions } from '../data/resume.js'
import { ResumeContext } from './ResumeContext.js'

const modeStorageKey = 'resumeforge-mode'

function pinPersonalFirst(order) {
  return ['PERSONAL', ...order.filter((id) => id !== 'PERSONAL')]
}

function removeStarterContent(resume) {
  if (!resume || typeof resume !== 'object') return resume
  const personal = { ...resume.personal }
  const starterPersonal = {
    name: 'Jordan Lee',
    role: 'Product Designer',
    email: 'jordan.lee@email.com',
    phone: '+1 (415) 555-0142',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/jordanlee',
    website: 'jordanlee.design',
  }
  Object.entries(starterPersonal).forEach(([key, value]) => {
    if (personal[key] === value) personal[key] = ''
  })

  const cleanEntries = (key, isStarterEntry) =>
    Array.isArray(resume[key]) ? resume[key].filter((entry) => !isStarterEntry(entry)) : resume[key]
  const starterSummary = 'Product designer with 6 years of experience creating clear, thoughtful digital products. I partner closely with engineering and research to turn complex problems into simple experiences that work for people.'
  const starterSkills = 'Product strategy, UX research, Interaction design, Figma, Prototyping, Design systems'

  return {
    ...resume,
    title: resume.title === 'My Resume' ? '' : resume.title,
    personal,
    summary: resume.summary === starterSummary ? '' : resume.summary,
    skills: resume.skills === starterSkills ? '' : resume.skills,
    experience: cleanEntries('experience', (entry) =>
      (entry.role === 'Senior Product Designer' && entry.company === 'Northstar') ||
      (entry.role === 'Product Designer' && entry.company === 'Fieldwork')
    ),
    education: cleanEntries('education', (entry) =>
      entry.degree === 'BFA, Interaction Design' && entry.school === 'California College of the Arts'
    ),
    projects: cleanEntries('projects', (entry) => entry.name === 'Common Ground'),
  }
}

export function ResumeProvider({ children }) {
  const [mode, setMode] = useState(() => {
    try {
      return localStorage.getItem(modeStorageKey) === 'builder' ? 'builder' : 'home'
    } catch {
      return 'home'
    }
  })
  const [resume, setResume] = useState(() => {
    try {
      const storageKey = 'resumeforge-resume'
      const migrationKey = 'resumeforge-starter-content-cleaned-v1'
      let stored = JSON.parse(localStorage.getItem(storageKey) || '{}')
      if (localStorage.getItem(migrationKey) !== 'true') {
        stored = removeStarterContent(stored)
        localStorage.setItem(storageKey, JSON.stringify(stored))
        localStorage.setItem(migrationKey, 'true')
      }
      return {
        ...initialResume,
        ...stored,
        personal: { ...initialResume.personal, ...stored.personal },
        customization: { ...initialResume.customization, ...stored.customization },
        sectionOrder: pinPersonalFirst(stored.sectionOrder || defaultSectionOrder),
        customSections: stored.customSections || [],
      }
    } catch {
      return {
        ...initialResume,
        sectionOrder: defaultSectionOrder,
        customSections: [],
      }
    }
  })
  const [active, setActive] = useState('PERSONAL')
  const [saved, setSaved] = useState(true)
  const [tab, setTab] = useState('edit')
  const [toast, setToast] = useState('')
  const [showAddSection, setShowAddSection] = useState(false)
  const [templatePickerOpen, setTemplatePickerOpen] = useState(false)
  const [isExporting, setIsExporting] = useState(false)
  const exportInProgress = useRef(false)

  useEffect(() => {
    try {
      localStorage.setItem(modeStorageKey, mode)
    } catch {
      // Keep navigation working when browser storage is unavailable.
    }
  }, [mode])

  useEffect(() => {
    if (mode !== 'builder') return undefined
    const timeout = setTimeout(() => {
      localStorage.setItem('resumeforge-resume', JSON.stringify(resume))
      setSaved(true)
    }, 450)
    return () => clearTimeout(timeout)
  }, [resume, mode])

  const update = (key, value) => {
    setSaved(false)
    setResume((previous) => ({ ...previous, [key]: value }))
  }

  const allSections = [
    ...sectionDefinitions.filter((section) => section.id !== 'CUSTOM'),
    ...resume.customSections.map((section) => ({
      id: section.id,
      label: section.title || 'Custom section',
      kind: 'customItem',
      customId: section.id,
    })),
    ...(resume.sectionOrder.includes('CUSTOM')
      ? [sectionDefinitions.find((section) => section.id === 'CUSTOM')]
      : []),
  ]
  const orderedSections = resume.sectionOrder
    .map((id) => allSections.find((section) => section.id === id))
    .filter(Boolean)

  const moveSection = (id, direction) => {
    if (id === 'PERSONAL') return
    const order = pinPersonalFirst(resume.sectionOrder).slice(1)
    const index = order.indexOf(id)
    const target = index + direction
    if (target < 0 || target >= order.length) return
    const section = order[index]
    order[index] = order[target]
    order[target] = section
    update('sectionOrder', ['PERSONAL', ...order])
  }

  const removeSection = (id) => {
    if (id === 'PERSONAL') return
    const index = resume.sectionOrder.indexOf(id)
    const order = resume.sectionOrder.filter((sectionId) => sectionId !== id)
    update('sectionOrder', order)
    if (active === id) {
      setActive(order[Math.max(0, index - 1)] || 'PERSONAL')
    }
    const section = allSections.find((item) => item.id === id)
    notify(`${section?.label || 'Resume'} section removed`)
  }

  const addSection = (id) => {
    if (id === 'CUSTOM') {
      const custom = {
        id: `CUSTOM_${resume.customSections.length + 1}`,
        title: '',
        items: [],
      }
      update('customSections', [...resume.customSections, custom])
      update('sectionOrder', [...resume.sectionOrder, custom.id])
      setActive(custom.id)
    } else {
      const section = sectionDefinitions.find((item) => item.id === id)
      const customSection = resume.customSections.find((item) => item.id === id)
      if (customSection && !resume.sectionOrder.includes(id)) {
        update('sectionOrder', [...resume.sectionOrder, id])
        setActive(id)
      } else if (section && !resume.sectionOrder.includes(id)) {
        update('sectionOrder', [...resume.sectionOrder, id])
        if (section.dataKey && !resume[section.dataKey]) update(section.dataKey, [])
        setActive(id)
      }
    }
    setShowAddSection(false)
  }

  const notify = (message) => {
    setToast(message)
    setTimeout(() => setToast(''), 2600)
  }
  const start = () => {
    setMode('builder')
    setActive('PERSONAL')
    window.scrollTo(0, 0)
  }
  const downloadPdf = async () => {
    if (exportInProgress.current) return
    const sourcePages = Array.from(document.querySelectorAll('.paper-scale > .resume-page'))
    if (!sourcePages.length) {
      notify('Could not find the resume preview to export')
      return
    }

    exportInProgress.current = true
    setIsExporting(true)
    notify('Preparing your PDF…')
    const exportRoot = document.createElement('div')
    exportRoot.className = 'paper-scale pdf-capture-root'
    exportRoot.style.zoom = '1'
    const documentCopies = sourcePages.map((page) => page.cloneNode(true))
    documentCopies.forEach((page) => exportRoot.appendChild(page))
    document.body.appendChild(exportRoot)

    const cleanFilename = (value) => Array.from(value)
      .filter((character) => {
        const code = character.charCodeAt(0)
        return code >= 32 && !'<>:"/\\|?*'.includes(character)
      })
      .join('')
      .trim()
      .replace(/[. ]+$/g, '')
      .replace(/\s+/g, '_')

    const title = cleanFilename(String(resume.title || '').trim())
    const fullName = cleanFilename(String(resume.personal?.name || '').trim())
    const filename = title
      ? `${title}.pdf`
      : fullName
        ? `${fullName}_Resume.pdf`
        : 'Resume.pdf'

    try {
      await document.fonts?.ready
      await Promise.all(Array.from(exportRoot.querySelectorAll('img')).map((image) => {
        if (image.complete) return Promise.resolve()
        return new Promise((resolve) => {
          image.onload = resolve
          image.onerror = resolve
        })
      }))

      const [{ default: html2canvas }, { jsPDF }] = await Promise.all([
        import('html2canvas'),
        import('jspdf'),
      ])
      const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait', compress: true })
      for (const [index, page] of documentCopies.entries()) {
        if (index > 0) pdf.addPage('a4', 'portrait')
        const canvas = await html2canvas(page, {
          scale: 2,
          useCORS: true,
          backgroundColor: '#ffffff',
          windowWidth: 794,
          windowHeight: 1123,
          scrollX: 0,
          scrollY: 0,
        })
        pdf.addImage(canvas, 'PNG', 0, 0, 210, 297, undefined, 'FAST')
      }
      pdf.save(filename)
      notify('Your PDF has been downloaded')
    } catch (error) {
      console.error('PDF export failed', error)
      notify('PDF download failed. Please try again.')
    } finally {
      exportRoot.remove()
      exportInProgress.current = false
      setIsExporting(false)
    }
  }

  const value = {
    mode, setMode, resume, setResume, active, setActive, saved, tab, setTab,
    toast, showAddSection, setShowAddSection, templatePickerOpen, setTemplatePickerOpen, update,
    allSections, orderedSections, moveSection, removeSection, addSection, notify, start, downloadPdf, isExporting,
  }

  return <ResumeContext.Provider value={value}>{children}</ResumeContext.Provider>
}
