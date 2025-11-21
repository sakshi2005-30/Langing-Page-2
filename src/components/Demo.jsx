import demo from "../images/demo.png"

const Demo = () => {
  return (
    <div className="bg-gray-800/50 py-50  flex justify-between items-center px-15">
      <div className="bg-orange-600/20 w-full flex  justify-between p-10 rounded-2xl">
        <div className="flex justify-center flex-col">
          <p className="text-3xl font-bold tracking-wide text-white mb-4">Ready to transform your business?</p>
          <p className="text-gray-400 w-xl mb-8">
            Join thousands of companies that are already streamlining their
            operations and growing their business with Sassland. Start your free
            trial today.
          </p>

          <div className="flex space-x-4">
            <button className="px-6 py-3 hover:bg-orange-600 cursor-pointer bg-orange-500 rounded-xl font-medium text-sm">Start Free Trial</button>
            <button className="px-6 py-3 bg-black text-white font-medium rounded-xl hover:bg-white hover:text-black text-sm ">Schedule Demo</button>
          </div>
        </div>
        <div className="h-90 w-90  flex flex-col justify-center"> 
            <img src={demo} alt="Demo" className="rounded-xl "  />
        </div>

      </div>
    </div>
  );
}

export default Demo