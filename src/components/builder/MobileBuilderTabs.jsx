import { useResumeBuilder } from '../../hooks/useResumeBuilder.js';
export default function MobileBuilderTabs() {
const { tab, setTab } = useResumeBuilder();
return <div className="mobile-tabs hidden border-b border-[#e2e6e2] bg-[#fbfaf7] px-4 py-2 max-[760px]:flex">
          <button
            className={`flex-1 border-b-2 py-2 text-xs font-semibold transition ${tab === "edit" ? "active border-[#254c60] text-[#254c60]" : "border-transparent text-[#77838b]"}`}
            onClick={() => setTab("edit")}
          >
            Edit
          </button>
          <button
            className={`flex-1 border-b-2 py-2 text-xs font-semibold transition ${tab === "preview" ? "active border-[#254c60] text-[#254c60]" : "border-transparent text-[#77838b]"}`}
            onClick={() => setTab("preview")}
          >
            Preview
          </button>
        </div>;
}
