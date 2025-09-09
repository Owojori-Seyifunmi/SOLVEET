import React from 'react'

const Header = () => {
  return (
    <div>
      
      <header className="flex items-center justify-between py-6">
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        {/* Simple mark mimicking the colored bars */}
        <div className="flex items-end gap-1">
          <span className="h-10 w-2 rounded-sm bg-[#22C55E]" />
          <span className="h-6 w-2 rounded-sm bg-[#3B82F6]" />
          <span className="h-8 w-2 rounded-sm bg-[#F59E0B]" />
        </div>
        <span className=" font-bold text-3xl text-[#103058] tracking-tight">
          SOLVEET
        </span>
      </div>

      {/* Right: Login chip */}
      <button
        className=" cursor-pointer rounded-2xl bg-[#dce4f2] px-6 py-3 text-[#103058] font-semibold shadow-sm hover:bg-[#1030582a] transition"
        type="button"
      >
        Login to App
      </button>
    </header>
    </div>
  )
}

export default Header
