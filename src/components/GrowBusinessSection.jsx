import CountUp from "react-countup";
import { FiDownload } from "react-icons/fi";
import DemoImage from "../assets/demoimage.png";

export default function GrowBusinessSection() {
  return (
    <section className="py-16">
      <div className="mx-auto md:max-w-7xl px grid gap-12 lg:grid-cols-2 items-center">
        {/* LEFT: image & watch demo */}
        <div>
          <a href="#" className="mb-4 inline-flex items-center gap-2 text-blue-600 hover:underline"> <FiDownload className="text-lg" /> Watch Demo </a>

          <div className="overflow-hidden rounded-2xl border border-gray-200 shadow max-w-full sm:max-w-md lg:max-w-2xl mx-auto">
            <img src={DemoImage} alt="Solveet Demo" className="w-full h-auto object-cover" />
          </div>
        </div>

        {/* RIGHT: text & counters */}
        <div>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#10243c]">
            We're In The Business Of Helping You Grow Your Business
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            Solveet is an all-in-one platform that will give you
            the tools, support and resources you need to succeed and crush your
            marketing goals. Currently serving:
          </p>

          <div className="mt-8 flex justify-between  gap-4 flex-col">
            {/* Box 1 */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
              <div className="text-3xl font-extrabold text-[#10243c]">
                <CountUp end={2} suffix="M+" duration={2.5} />
              </div>
              <div className="mt-1 text-sm font-medium text-gray-600">
                BUSINESSES <br /> POWERED
              </div>
            </div>

            {/* Box 2 */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
              <div className="text-3xl font-extrabold text-[#10243c]">
                <CountUp end={1.37} decimals={2} suffix="B" duration={2.5} />
              </div>
              <div className="mt-1 text-sm font-medium text-gray-600">
                MONTHLY <br /> MESSAGES
              </div>
            </div>

            {/* Box 3 */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
              <div className="text-3xl font-extrabold text-[#10243c]">
                <CountUp end={194} suffix="M" duration={2.5} />
              </div>
              <div className="mt-1 text-sm font-medium text-gray-600">
                MONTHLY <br /> LEADS
              </div>
            </div>

            {/* Box 4 */}
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
              <div className="text-3xl font-extrabold text-[#10243c]">
                <CountUp end={19} suffix="M" duration={2.5} />
              </div>
              <div className="mt-1 text-sm font-medium text-gray-600">
                MONTHLY <br /> CONVERSATIONS
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
