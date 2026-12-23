import BuilderTopBar from '../components/builder/BuilderTopBar.jsx'
import MobileBuilderTabs from '../components/builder/MobileBuilderTabs.jsx'
import BuilderWorkspace from '../components/builder/BuilderWorkspace.jsx'

export default function BuilderPage() {
  return (
    <main className="builder-shell flex h-dvh min-h-[600px] flex-col overflow-hidden bg-[#f0f2ee] text-[#263a49]">
      <BuilderTopBar />
      <MobileBuilderTabs />
      <BuilderWorkspace />
    </main>
  )
}
