import { Star } from "lucide-react";
import review1 from "../images/review1.png"
import review2 from "../images/review2.png";
import review3 from "../images/review3.png";


const Testimonials = () => {
  return (
    <div className="mt-100 pb-50 border-b border-gray-800/70">
      <div className="flex flex-col justify-center items-center  ">
        <div>
          <p className=" tracking-wide text-4xl font-bold text-center mb-2 ">
            Trusted by
            <span className="bg-gradient-to-br from-orange-500 to-orange-400 bg-clip-text text-transparent">
              {" "}
              Innovative{" "}
            </span>
            Companies
          </p>
          <p className="text-gray-400 text-center mb-20">
            Don't just take our word for it. Here's what our customers have to
            say about Sassland.
          </p>
        </div>

        <div className="flex space-x-6 mx-10">
          <div className="flex flex-col  border p-8 rounded-xl bg-gradient-to-b from-gray-800/50 via-gray-800/20 border-gray-800/70 to-black">
            <div className="flex space-x-1 mb-6">
              <Star className="h-4 w-4  text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
            </div>

            <p className="italic">
              "Implementing Sassland has been a game-changer for our team. The
              intuitive interface and powerful features have significantly
              improved our productivity and collaboration."
            </p>

            <div className="flex items-center space-x-6 mt-14">
              <img
                src={review1}
                alt="review1"
                className="h-12 w-12 border border-gray-700 rounded-full"
              />

              <div>
                <p className="font-medium">Sarah Johnson</p>
                <p className="text-gray-400 text-sm">CTO, TechSolutions Inc.</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col  border p-8 rounded-xl bg-gradient-to-b from-gray-800/50 via-gray-800/20 border-gray-800/70 to-black">
            <div className="flex space-x-1 mb-6">
              <Star className="h-4 w-4  text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
            </div>

            <p className="italic">
              "The customer support team at Sassland is exceptional. They've
              been incredibly responsive and helped us optimize our workflow to
              get the most out of the platform."
            </p>

            <div className="flex items-center space-x-6 mt-8">
              <img
                src={review2}
                alt="review1"
                className="h-12 w-12 border border-gray-700 rounded-full"
              />

              <div>
                <p className="font-medium">Michael Chen</p>
                <p className="text-gray-400 text-sm">
                  Operations Director, Nexus Corp
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col  border p-8 rounded-xl bg-gradient-to-b from-gray-800/50 via-gray-800/20 border-gray-800/70 to-black">
            <div className="flex space-x-1 mb-6">
              <Star className="h-4 w-4  text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
              <Star className="h-4 w-4   text-orange-500 fill-orange-500 " />
            </div>

            <p className="italic">
              "We've tried several SaaS platforms before, but Sassland offers
              the perfect balance of functionality and ease of use. It's become
              an essential part of our daily operations."
            </p>

            <div className="flex items-center space-x-6 mt-14">
              <img
                src={review3}
                alt="review1"
                className="h-12 w-12 border border-gray-700 rounded-full"
              />

              <div>
                <p className="font-medium">Emily Rodriguez</p>
                <p className="text-gray-400 text-sm">
                  Product Manager, Innovation Labs .
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials