import Icon from './Icon.jsx'

export default function ToastMessage({ message }) {
  if (!message) return null

  return (
    <div className="toast fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 border border-[#dce5dc] bg-[#fbfaf7] px-5 py-3 text-sm text-[#345565] shadow-[0_12px_36px_-16px_rgba(31,47,58,.4)]" role="status" aria-live="polite">
      <Icon name="check" />
      {message}
    </div>
  )
}
