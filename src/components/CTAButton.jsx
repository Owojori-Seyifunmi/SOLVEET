
const CTAButton = ({onOpenForm}) => {
  return (
    <div className="mt-10 ">
      <button
        type="button"
        onClick={onOpenForm}
        className="group cursor-pointer rounded-2xl bg-[#FFB902] px-8 py-5 text-navy font-extrabold text-xl shadow-lg hover:translate-y-[-2px] duration-500 hover:shadow-xl transition duration-500 hover:bg-amber-500"
      >
        30 DAY FREE TRIAL
      </button>
      {/* <div className="mt-3 text-[#103058]/70">
        No obligations, no contracts, cancel at any time
      </div> */}
    </div>
  )
}

export default CTAButton
