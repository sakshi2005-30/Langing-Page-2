import { Search ,Settings,User,House,Calendar, Check} from "lucide-react";
const Features = () => {
  return (
    <div className="flex flex-col justify-center items-center mt-20 mb-40">
      <div className="flex flex-col justify-center items-center">
        <div className="mb-10">
          <p className="text-4xl font-bold tracking-wide text-center mb-2">
            Powerful
            <span className="bg-gradient-to-br from-orange-500 to-orange-400 bg-clip-text text-transparent">
              {" "}
              Features{" "}
            </span>
            to Boost Your Business
          </p>

          <p className="text-gray-400 w-3xl text-center">
            Our comprehensive suite of tools will help you streamline operations
            and achieve your business goals more efficiently.
          </p>
        </div>

        <div className="mx-8 ">
          <div className="grid grid-cols-3 gap-6">
            <div className="px-4 py-6  bg-gray-800/50 rounded-xl border border-gray-800/50 hover:border hover:border-orange-500/70 duration-700 transition-all ">
              <div className="p-3 bg-orange-500/20 inline-block rounded-xl mb-2">
                <Search className="text-orange-500 stroke-2" />
              </div>
              <p className="text-xl font-medium mb-4">Smart Analytics</p>
              <p className="text-gray-400">
                Gain valuable insights with our advanced analytics, helping you
                make data-driven decisions.
              </p>
            </div>

            <div className="px-4 py-6   bg-gray-800/50 rounded-xl border border-gray-800/50 hover:border hover:border-orange-500/70 duration-700 transition-all ">
              <div className="p-3 bg-orange-500/20 inline-block rounded-xl mb-2">
                <Settings className="text-orange-500 stroke-2" />
              </div>
              <p className="text-xl font-medium mb-4">Easy Integration</p>
              <p className="text-gray-400">
                Seamlessly integrate with your existing tools and workflows. No
                disruption to your business.
              </p>
            </div>

            <div className="px-4 py-6   bg-gray-800/50 rounded-xl border border-gray-800/50 hover:border hover:border-orange-500/70 duration-700 transition-all ">
              <div className="p-3 bg-orange-500/20 inline-block rounded-xl mb-2">
                <User className="text-orange-500 stroke-2" />
              </div>
              <p className="text-xl font-medium mb-4">User Management</p>
              <p className="text-gray-400">
                Powerful user management and permission controls to keep your
                data secure and accessible.
              </p>
            </div>

            <div className="px-4 py-6   bg-gray-800/50 rounded-xl border border-gray-800/50 hover:border hover:border-orange-500/70 duration-700 transition-all ">
              <div className="p-3 bg-orange-500/20 inline-block rounded-xl mb-2">
                <House className="text-orange-500 stroke-2" />
              </div>
              <p className="text-xl font-medium mb-4">Customizable Dashboard</p>
              <p className="text-gray-400">
                Create custom dashboards tailored to your specific needs and
                business goals.
              </p>
            </div>
            <div className="px-4 py-6   bg-gray-800/50 rounded-xl border border-gray-800/50 hover:border hover:border-orange-500/70 duration-700 transition-all ">
              <div className="p-3 bg-orange-500/20 inline-block rounded-xl mb-2">
                <Calendar className="text-orange-500 stroke-2" />
              </div>
              <p className="text-xl font-medium mb-4">Task Scheduler</p>
              <p className="text-gray-400">
                Automate your workflows with our powerful task scheduling
                system.
              </p>
            </div>
            <div className="px-4 py-6   bg-gray-800/50 rounded-xl border border-gray-800/50 hover:border hover:border-orange-500/70 duration-700 transition-all ">
              <div className="p-3 bg-orange-500/20 inline-block rounded-xl mb-2">
                <Check className="text-orange-500 stroke-2" />
              </div>
              <p className="text-xl font-medium mb-4">Progress Tracking</p>
              <p className="text-gray-400">
                Monitor your team's progress and achievements with real-time
                reporting.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features