import React from 'react'

const Navbar = () => {
  return (
    <div className="fixed top-0 w-full border-b border-gray-300/20 py-2 px-6 bg-black/70 backdrop-blur-sm z-50">
      <div className="max-w-4xl flex items-center justify-between  py-2">
        <div>
          <h1 className="bg-gradient-to-br from-orange-500 to-orange-300 bg-clip-text text-transparent text-2xl font-bold tracking-wide">
            ThePixel
          </h1>
        </div>

        <div>
          <ul className="flex space-x-12">
            <li>
              <a
                href="#"
                className="font-semibold text-sm hover:text-orange-500"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold text-sm hover:text-orange-500"
              >
                Roadmap
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold text-sm hover:text-orange-500"
              >
                Pricing
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold text-sm hover:text-orange-500"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold text-sm hover:text-orange-500"
              >
                Contact
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-semibold text-sm hover:text-orange-500"
              >
               Blog
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar