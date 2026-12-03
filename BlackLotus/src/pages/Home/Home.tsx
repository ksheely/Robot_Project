import "./Home.css"
import Button from "../../components/shared/Button/Button"


const Home = () => {
  return (
    <div className="min-h-screen bg-violet-300 flex flex-col items-center px-6 py-10">
      
      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-800 mb-2">
          Welcome to Messaging Service 
        </h1>
        <p className="text-gray-600 text-lg">
          Classroom & Office Messaging Platform
        </p>
      </div>

      {/* Main Card */}
      <div className="bg-violet-400 shadow-xl rounded-2xl p-8 max-w-3xl w-full space-y-8">
        
        {/* About Section */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            What is Messaging Service?
          </h2>
          <p className="text-gray-600">
            Messaging Service is an automated platform designed to facilitate 
            communication between classrooms and offices. 
            This portal allows users to submit messaging requests, 
            monitor activity, and manage system settings.
          </p>
        </section>

        {/* Features */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-800 mb-3">
            Features
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-700">
            <li className="bg-violet-500 p-3 rounded-lg shadow-sm">
              📨 Send Messaging Requests
            </li>
            <li className="bg-violet-500 p-3 rounded-lg shadow-sm">
              📍 Track Message Status
            </li>
            <li className="bg-violet-500 p-3 rounded-lg shadow-sm">
              📋 View Messaging History
            </li>
            <li className="bg-violet-500 p-3 rounded-lg shadow-sm">
              ⚙️ Manage Settings (Admin)
            </li>
          </ul>
        </section>

        {/* CTA Buttons */}
         <section className="flex justify-center pt-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <Button background="bg-violet-500" text="Send Message" />
            <Button background="bg-violet-500" text="Check Status" />
          </div>
        </section>
      </div>

      {/* Footer */}
      <div className="mt-10 text-gray-500 text-sm">
        © {new Date().getFullYear()} Messaging System
      </div>
    </div>
  );
};

export default Home;
