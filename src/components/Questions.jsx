import data from "../data/data.json"
import {useState} from 'react';
import { ChevronDown,ChevronUp } from "lucide-react";
const Questions = () => {
    const [openId,setOpenId]=useState(null);
    const handleQuestionClick=(id)=>{
        setOpenId((prev)=>prev==id?null:id)
    }
    

   
  return (
    <div className="my-60">
      <div className="flex flex-col justify-center items-center">
        <div>
          <p className="text-4xl font-bold tracking-wide text-center mb-4">
            Frequently Asked{" "}
            <span className="bg-gradient-to-br from-orange-500 to-orange-400 bg-clip-text text-transparent">
              {" "}
              Questions
            </span>
          </p>
          <p className="text-center text-gray-400 w-2xl mb-15">
            Find answers to common questions about Sassland. If you can't find
            what you're looking for, feel free to contact our support team.
          </p>
        </div>

        <div>
          <div className="py-8 px-8 border bg-gray-800/70 rounded-xl border-gray-800/70 w-3xl cursor-pointer divide-y divide-gray-800/70 ">
            {data.map((d) => (
              <div
                key={d.id}
                className=" "
                onClick={() => handleQuestionClick(d.id)}
              >
                <div className="flex justify-between py-6  items-center hover:text-orange-500 hover:underline">
                  <p className="font-medium ">{d.question}</p>
                  {openId === d.id ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </div>

                {openId===d.id &&(
                    <p className="text-sm text-gray-400 ">{d.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Questions