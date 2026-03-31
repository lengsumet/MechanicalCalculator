import ContainerCalForm from './container-cal/components/ContainerCalForm'

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex items-start">
        {/* Left — Yokohama logo */}
        <div className="flex flex-col items-center justify-center px-10 select-none pt-6">
          <span className="text-3xl font-black tracking-widest text-[#e30613] uppercase">
            YOKOHAMA
          </span>
          <span className="text-[9px] tracking-[0.35em] text-gray-400 uppercase mt-1">
            Rubber Company
          </span>
        </div>

        {/* Divider */}
        <div className="w-px bg-gray-200 self-stretch mx-2" />

        {/* Right — Container Calculator */}
        <div className="px-6">
          <ContainerCalForm />
        </div>
      </div>
    </div>
  )
}
