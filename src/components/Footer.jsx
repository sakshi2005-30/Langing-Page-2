import {Facebook,Twitter,Instagram,Github} from "lucide-react"

const Footer = () => {
  return (
    <div className="pt-20 pb-8">
      <div className=" flex justify-between w-6xl   py-20">
        <div className="flex flex-col pl-10 w-[300px] ">
          <p className="text-2xl font-bold bg-gradient-to-br from-orange-500 to-orange-400 bg-clip-text text-transparent">
            ThePixel
          </p>
          <p className="text-gray-400 tracking-wide mt-6 mb-8 ">
            Transform your business with our cutting-edge SaaS solution designed
            for modern companies.
          </p>
          <div className="flex space-x-4 items-center">
            <Facebook className=" h-5 w-5 text-gray-400 cursor-pointer hover:text-orange-400 " />
            <Twitter className="  h-5 w-5 text-gray-400 cursor-pointer hover:text-orange-400" />
            <Instagram className="  h-5 w-5 text-gray-400 cursor-pointer hover:text-orange-400" />
            <Github className=" h-5 w-5 text-gray-400 cursor-pointer hover:text-orange-400" />
          </div>
        </div>

        <div>
          <p className="font-medium text-lg mb-6">Product</p>
          <ul className="flex flex-col space-y-4">
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Home
              </a>
            </li>

            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Roadmap
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Pricing
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Documentation
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Features
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-lg mb-6">Company</p>
          <ul className="flex flex-col space-y-4">
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Blog
              </a>
            </li>

            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Contact Us
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                About
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Carrers
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-medium text-lg mb-6">Legal</p>
          <ul className="flex flex-col space-y-4">
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Privacy Policy
              </a>
            </li>

            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Terms & Conditions
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                Cookie Policy
              </a>
            </li>
            <li>
              <a href="#" className="text-gray-400 hover:text-orange-500">
                GDPR
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="text-enter border-t border-gray-600/50 flex justify-center mx-6">
        <p className="mt-10 text-sm  text-gray-400">© 2025 ThePixel. All rights reserved. Build by Codescandy</p>
      </div>
    </div>
  );
}

export default Footer