// import React, { useState } from 'react';
// import { FileProvider } from '../context/FileContext';
// import Navbar from '../components/layout/Navbar';
// import Sidebar from '../components/layout/Sidebar';
// import FileUpload from '../components/FileUpload';
// import SummaryViewer from '../components/SummaryViewer';
// import ChatInterface from '../components/ChatInterface';
// import DependencyGraph from '../components/DependencyGraph';

// const Dashboard = () => {
//   const [activeSection, setActiveSection] = useState('upload');

//   const renderActiveSection = () => {
//     switch (activeSection) {
//       case 'upload':
//         return <FileUpload />;
//       case 'summary':
//         return <SummaryViewer />;
//       case 'chat':
//         return <ChatInterface />;
//       case 'graph':
//         return <DependencyGraph />;
//       default:
//         return <FileUpload />;
//     }
//   };

//   return (
//     <FileProvider>
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
//         <Navbar />
//         <div className="flex h-[calc(100vh-64px)]">
//           <Sidebar activeSection={activeSection} setActiveSection={setActiveSection} />
//           <main className="flex-1 overflow-auto">
//             <div className="p-6">
//               <div className="max-w-5xl mx-auto">
//                 {renderActiveSection()}
//               </div>
//             </div>
//           </main>
//         </div>
//       </div>
//     </FileProvider>
//   );
// };

// export default Dashboard;


import React, { useState } from 'react';
import { FileProvider } from '../context/FileContext';
import Navbar from '../components/layout/Navbar';
import Sidebar from '../components/layout/Sidebar';
import FileUpload from '../components/FileUpload';
import SummaryViewer from '../components/SummaryViewer';
import ChatInterface from '../components/ChatInterface';
import DependencyGraph from '../components/DependencyGraph';
<div className="bg-red-500 text-white p-10 rounded-2xl">
  Tailwind Working 🚀
</div>

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('upload');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'upload':
        return <FileUpload />;
      case 'summary':
        return <SummaryViewer />;
      case 'chat':
        return <ChatInterface />;
      case 'graph':
        return <DependencyGraph />;
      default:
        return <FileUpload />;
    }
  };

  return (
    <FileProvider>
      <div className="min-h-screen 
        bg-gradient-to-br from-slate-50 via-white to-slate-100 
        dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">

        {/* Navbar */}
        <Navbar />

        {/* Main Layout */}
        <div className="flex h-[calc(100vh-64px)] overflow-hidden">

          {/* Sidebar */}
          <Sidebar 
            activeSection={activeSection} 
            setActiveSection={setActiveSection} 
          />

          {/* Content Area */}
          <main className="flex-1 overflow-y-auto">

            <div className="p-6 md:p-8">

              {/* Content Wrapper */}
              <div className="w-full max-w-[1400px] mx-auto">

                {/* Glass Card Container */}
                <div className="
                  min-h-[calc(100vh-140px)] 
                  rounded-2xl 
                  bg-white/70 dark:bg-slate-900/70 
                  backdrop-blur-xl 
                  border border-slate-200/50 dark:border-slate-800/50 
                  shadow-xl 
                  p-6 md:p-8
                ">

                  {/* Dynamic Section */}
                  {renderActiveSection()}

                </div>

              </div>

            </div>

          </main>
        </div>
      </div>
    </FileProvider>
  );
};

export default Dashboard;