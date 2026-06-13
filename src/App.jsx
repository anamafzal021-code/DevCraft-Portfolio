import { useState } from "react";

function App() {
   const [fullName, setFullName] = useState("Annie Dev");
   const [title, setTitle] = useState("Frontend Developer");
   const [bio, setBio] = useState("Building premium web experiences with React & Tailwind Css");
   const [skills, setSkills] = useState(["React","Tailwind CSS","html"]);
   const [newSkills, setNewSkills] = useState("");

   const addSkills = () => {
    if(newSkills.trim() !== ""){
      setSkills([...skills, newSkills]);
      setNewSkills("");
    }
   }

   return (
    /* 🌟 Master Dabba: Poori screen ko dark layout diya aur responsive flex lagaya */
    <div className="bg-gray-950 min-h-screen text-gray-100 flex flex-col md:flex-row font-sans"> 
      
      {/* 👈 LEFT SIDE: INPUT DASHBOARD (FORM) - Laptop par aadhi screen (md:w-1/2) */}
      <div className="w-full md:w-1/2 p-6 sm:p-10 border-b md:border-b-0 md:border-r border-gray-800 bg-gray-900/40 flex flex-col justify-center">
        <h1 className="text-2xl font-black text-amber-500 mb-6 tracking-wide">🛠️ DevCraft Dashboard</h1> 
        
        {/* 1. Personal Info Section */}
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Full Name</label>
            <input 
              type="text" 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)} 
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2.5 text-white focus:border-amber-500 outline-none transition-all"
            />
          </div>
          
          <div> 
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Title</label>
            <input 
              type="text" 
              value={title} 
              onChange={(e) => setTitle(e.target.value)} 
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2.5 text-white focus:border-amber-500 outline-none transition-all"
            />
          </div>
          
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1">Bio</label>
            <textarea 
              value={bio} 
              onChange={(e) => setBio(e.target.value)} 
              className="w-full bg-gray-800 border border-gray-700 rounded-lg p-2.5 text-white h-20 focus:border-amber-500 outline-none transition-all resize-none"
            />
          </div>
        </div>

        {/* 2. Skills Input Section */}
        <div className="border-t border-gray-800 pt-6">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">Add Technical Skills</h3>
          <div className="flex gap-2">
            <input 
              type="text" 
              placeholder="e.g Node.js" 
              value={newSkills} 
              onChange={(e) => setNewSkills(e.target.value)}
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg p-2.5 text-white focus:border-amber-500 outline-none transition-all"
            />
            <button 
              onClick={addSkills}
              className="bg-amber-500 hover:bg-amber-600 text-gray-950 font-bold px-6 rounded-lg transition-all active:scale-95"
            >
              Add
            </button>
          </div>
        </div>
      </div>

      {/* 👉 RIGHT SIDE: LIVE PREMIUM CANVAS (PREVIEW) */}
      <div className="w-full md:w-1/2 p-6 sm:p-10 flex items-center justify-center bg-gray-950">
        
        {/* The Premium Preview Card */}
        <div className="w-full max-w-md bg-gradient-to-br from-gray-900 to-gray-850 border border-gray-800 p-8 rounded-2xl shadow-2xl relative overflow-hidden group">
          {/* Top Amber Decorative Line */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-amber-500"></div>
          
          <h1 className="text-3xl font-extrabold tracking-tight text-white mb-1 break-words">
            {fullName || "Your Name"}
          </h1>
          <p className="text-amber-400 font-medium text-sm mb-4 tracking-wide uppercase">
            {title || "Your Title"}
          </p>
          <p className="text-gray-400 text-sm leading-relaxed mb-6 break-words">
            {bio || "Your professional bio will appear here..."}
          </p>
          
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-3">Core Expertise</h4>
          
          {/* Skills Badges with flex-wrap for responsiveness */}
          <div className="flex flex-wrap gap-2">
            {skills.map((skill, index) => (
              <span 
                key={index}
                className="bg-gray-800/80 border border-gray-700 text-gray-300 text-xs font-medium px-3 py-1.5 rounded-md shadow-sm backdrop-blur-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>

    </div>  
  );
}

export default App;