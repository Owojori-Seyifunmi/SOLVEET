import React from 'react'
import { FiZap, FiPlay, FiVolume2, FiMaximize } from "react-icons/fi";

const HeroBadge = () => {
  return (
    <div className="inline-flex items-center gap-3 rounded-4xl border border-[#103058] bg-[#dce4f2] px-5 py-2 text-sm">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-yellow-200">
        <FiZap className="text-[#CA8A04]" />
        </span>
        <span className="text-[#103058]/90 font-medium">Power Up Your Business:</span>
    </div>
  )
}

export default HeroBadge
