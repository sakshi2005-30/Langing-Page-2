import profile1 from "../images/profile1.png"
import profile2 from "../images/profile2.png";
import profile3 from "../images/profile3.png";
import heroImage from "../images/heroImage.png";

import {ArrowRight} from "lucide-react"
const Hero = () => {
  return (
    <div className="text-white mt-40 flex justify-center items-center w-full min-h-screen   ">
      <div className="flex flex-col items-center">
        <div className="border px-4 py-2 rounded-3xl bg-orange-500/15 border-orange-500/20">
          <p className="text-sm font-medium bg-gradient-to-br from-orange-500 to-orange-400 bg-clip-text text-transparent">
            Introducing Sassland 2.0
          </p>
        </div>

        <div className="mt-8">
          <span className="block text-7xl tracking-tight font-bold mb-2">
            Transform Your Business
          </span>

          <div className="text-center">
            <span className="text-7xl tracking-tight font-bold">With Our </span>
            <span className=" text-7xl tracking-tight font-bold bg-gradient-to-br from-orange-500 to bg-orange-400 bg-clip-text text-transparent">
              SaaS Solution
            </span>
          </div>
        </div>

        <div className="max-w-xl text-center tracking-wide mt-10">
          <p className="text-white text-xl ">
            Streamline your operations, boost productivity, and enhance customer
            satisfaction with our cutting-edge SaaS platform. Experience
            seamless integration and unparalleled support.
          </p>
        </div>

        <div className="mt-10 mb-10 flex space-x-4">
          <button className="flex items-center px-6 py-2 rounded-lg bg-gradient-to-br from-orange-500 to-orange-400  text-sm font-medium cursor-pointer hover:bg-orange-500 hover:to-orange-600">
            Get Started Free
            <ArrowRight className="h-4 w-4 ml-6" />
          </button>
          <button className="border border-orange-500 py-2 px-4 rounded-lg text-sm font-medium text-orange-500 hover:bg-orange-500 hover:text-white">
            Book Demo
          </button>
        </div>

        <div className="flex gap-6 items-center mb-20">
          <div className="flex -space-x-3">
            <img
              src={profile1}
              alt="profile"
              className="w-10 rounded-full ring-2 ring-gray-800 h-10 "
            />
            <img
              src={profile2}
              alt="profile"
              className="w-10 rounded-full ring-2 ring-gray-800 h-10 "
            />
            <img
              src={profile3}
              alt="profile"
              className="w-10 rounded-full ring-2 ring-gray-800 h-10 "
            />
          </div>

          <div className="flex items-center">
            <span className="flex bg-gradient-to-br from-orange-500 to-orange-400  text-transparent bg-clip-text font-medium mr-1">
              500+{" "}
            </span>
            <p className=" text-sm">businesses already using our platform</p>
          </div>
        </div>

        <div className=" relative mb-40 hover:scale-102 transition-transform duration-700">
          <div className="mx-50 bg-gray-800 rounded-lg border border-orange-500/30">
            <div>
              <img src={heroImage} alt="heroImage" className="px-2 py-2 rounded-2xl" />
            </div>
          </div>

          <div className=" top-95 left-55 absolute px-4 py-2 bg-orange-400 inline-block rounded-lg font-medium">
            <p>Modern Dashboard Interface</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero