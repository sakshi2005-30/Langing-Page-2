import {useState} from "react";
import {Check} from "lucide-react"
const Pricing = () => {
    const [color,setColor]=useState(false);
  return (
    <div className="bg-gradient-to-b from-gray-800/50 to-black pt-50 ">
      <div className="flex flex-col items-center justify-center">
        <div className="text-center">
          <p className="text-4xl font-bold tracking-wide mb-4">
            Simple,
            <span className="bg-gradient-to-br from-orange-500 to-orange-400 bg-clip-text text-transparent">
              {" "}
              Transparent
            </span>{" "}
            Pricing
          </p>

          <p className="text-gray-400 mb-12">
            Choose the plan that fits your business needs. No hidden fees, no
            surprises.
          </p>
        </div>
        <div className="flex items-center  mb-20 space-x-4">
          <p
            className={`text-sm font-medium ${
              color ? "text-orange-500" : "text-gray-400"
            }`}
          >
            Annual
            <span className="text-orange-500 ml-1">(Save 2-%) </span>
          </p>
          <button
            className={`bg-gray-500 w-12 h-6 rounded-3xl px-1 flex items-center transition-all duration-700 ${
              color ? "justify-end bg-orange-500" : "justify-start"
            } `}
            onClick={() => setColor(!color)}
          >
            <div className="h-4 w-4 bg-white rounded-full"></div>
          </button>
          <p
            className={` text-sm font-medium ${
              color ? "text-gray-400" : "text-orange-500"
            }`}
          >
            Monthly
          </p>
        </div>

        <div className="flex gap-8 mb-0 border border-gray-800/10">
          <div className="px-10 py-4 bg-gray-800/50 hover:-translate-y-2 transtion-all duration-700 rounded-xl">
            <p className="text-2xl mb-3 font-bold ">Starter</p>
            <p className="text-gray-400">
              Perfect for small businesses and freelancers
            </p>

            <p className="mt-8 inline-block text-3xl font-bold">
              {color ? "$15" : "$19"}
            </p>
            <span className="text-gray-400"> /month</span>

            <ul className="flex flex-col space-y-4 mt-8 text-gray-300 mb-10">
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />2 team members
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                20GB cloud storage
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Basic analytics
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Email support
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />1 project
              </li>
            </ul>

            <button className="text-center w-full py-2  rounded-xl font-medium text-sm hover:bg-orange-500 cursor-pointer border border-orange-500/30 mb-35">
              Start with Starter
            </button>
          </div>
          <div className="px-10 py-4 bg-gray-800/50 hover:-translate-y-2 transtion-all duration-700 rounded-xl bg-gradient-to-b from-orange-500/30 via-orange-400/10 to-orange-300/10 border border-orange-500 ">
            <p className="px-3 bg-orange-500 inline-block rounded-2xl text-sm py-1 text-black font-medium mb-4 mt-6">
              MOST POPULAR
            </p>
            <p className="text-2xl mb-3 font-bold ">Professional</p>
            <p className="text-gray-400">
              Great for growing businesses and teams
            </p>

            <p className="mt-8 inline-block text-3xl font-bold">
              {color ? "$39" : "$49"}
            </p>
            <span className="text-gray-400"> /month</span>

            <ul className="flex flex-col space-y-4 mt-8 text-gray-300 mb-10">
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                10 team members
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                100GB cloud storage
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Advanced analytics
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Priority email support
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Unlimited projects
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                API access
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Custom integration
              </li>
            </ul>

            <button className="text-center w-full py-2  rounded-xl font-medium text-sm bg-orange-500 hover:bg-orange-600 transition-all cursor-pointer border border-orange-500/30 mb-35">
              Start with Pro
            </button>
          </div>
          <div className="px-10 py-4 bg-gray-800/50 hover:-translate-y-2 transtion-all duration-700 rounded-xl border border-gray-600/30">
            <p className="text-2xl mb-3 font-bold ">Enterprise</p>
            <p className="text-gray-400">
              For large organizations with complex needs
            </p>

            <p className="mt-8 inline-block text-3xl font-bold">
              {color ? "$79" : "$99"}
            </p>
            <span className="text-gray-400"> /month</span>

            <ul className="flex flex-col space-y-4 mt-8 text-gray-300 mb-10">
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Unlimited team members
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                500GB cloud storage{" "}
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Advanced analytics & reporting
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                24/7 dedicated support
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Unlimited projects
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Full API access
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Custom integration
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                SSO Authentication
              </li>
              <li className="flex items-center ">
                <Check className="h-5 w-5 text-orange-500 mr-4" />
                Dedicated account manager
              </li>
            </ul>

            <button className="text-center w-full py-2  rounded-xl font-medium text-sm hover:bg-orange-500 cursor-pointer border border-orange-500/30 mb-35">
              Start with Starter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Pricing