// import React from 'react';
// import { useFileContext } from '../../context/FileContext';
// import * as Icons from '../ui/Icons';

// const Sidebar = ({ activeSection, setActiveSection }) => {
//   const { uploadedFilename } = useFileContext();

//   const menuItems = [
//     {
//       id: 'upload',
//       label: 'Upload',
//       description: 'Add Files',
//       icon: Icons.FileText,
//       color: 'from-blue-500 to-cyan-500',
//       bgColor: 'bg-blue-50 dark:bg-blue-950',
//       textColor: 'text-blue-600 dark:text-blue-400',
//       borderColor: 'border-blue-200 dark:border-blue-800',
//     },
//     {
//       id: 'summary',
//       label: 'Summary',
//       description: 'Documentation',
//       icon: Icons.FileText,
//       color: 'from-green-500 to-emerald-500',
//       bgColor: 'bg-green-50 dark:bg-green-950',
//       textColor: 'text-green-600 dark:text-green-400',
//       borderColor: 'border-green-200 dark:border-green-800',
//       disabled: !uploadedFilename,
//     },
//     {
//       id: 'chat',
//       label: 'Chat',
//       description: 'AI Assistant',
//       icon: Icons.MessageCircle,
//       color: 'from-purple-500 to-pink-500',
//       bgColor: 'bg-purple-50 dark:bg-purple-950',
//       textColor: 'text-purple-600 dark:text-purple-400',
//       borderColor: 'border-purple-200 dark:border-purple-800',
//       disabled: !uploadedFilename,
//     },
//     {
//       id: 'graph',
//       label: 'Graph',
//       description: 'Dependencies',
//       icon: Icons.Network,
//       color: 'from-orange-500 to-red-500',
//       bgColor: 'bg-orange-50 dark:bg-orange-950',
//       textColor: 'text-orange-600 dark:text-orange-400',
//       borderColor: 'border-orange-200 dark:border-orange-800',
//       disabled: !uploadedFilename,
//     },
//   ];

//   return (
//     <div className="w-72 h-screen bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col shadow-lg overflow-hidden">
//       {/* File Status Header */}
//       <div className="p-6 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
//         <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">
//           Current File
//         </h3>
//         {uploadedFilename ? (
//           <div className="p-3 bg-white dark:bg-slate-700 rounded-lg border border-blue-200 dark:border-blue-800">
//             <div className="flex items-center space-x-2">
//               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//               <div className="flex-1 min-w-0">
//                 <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
//                   {uploadedFilename}
//                 </p>
//                 <p className="text-xs text-slate-500 dark:text-slate-400">Ready to analyze</p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <p className="text-xs text-slate-500 dark:text-slate-400">No file uploaded</p>
//         )}
//       </div>

//       {/* Navigation Menu */}
//       <nav className="flex-1 overflow-y-auto p-4">
//         <div className="space-y-2">
//           {menuItems.map((item) => {
//             const Icon = item.icon;
//             const isActive = activeSection === item.id;
//             const isDisabled = item.disabled;

//             return (
//               <button
//                 key={item.id}
//                 onClick={() => !isDisabled && setActiveSection(item.id)}
//                 disabled={isDisabled}
//                 className={`w-full p-4 rounded-lg border-2 transition-all duration-300 text-left ${
//                   isActive
//                     ? `border-current ${item.borderColor} ${item.bgColor} shadow-lg`
//                     : isDisabled
//                     ? `border-slate-300 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 opacity-50 cursor-not-allowed`
//                     : `border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:${item.borderColor} hover:shadow-md`
//                 }`}
//               >
//                 <div className="flex items-start space-x-3">
//                   <div className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
//                     isActive
//                       ? `bg-gradient-to-br ${item.color} text-white shadow-md`
//                       : isDisabled
//                       ? 'bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400'
//                       : `bg-gradient-to-br ${item.color} text-white opacity-20 group-hover:opacity-30`
//                   }`}>
//                     <Icon className="w-4 h-4" strokeWidth={2} />
//                   </div>

//                   <div className="flex-1 min-w-0">
//                     <h3 className={`font-semibold text-sm transition-colors duration-300 ${
//                       isActive
//                         ? item.textColor
//                         : isDisabled
//                         ? 'text-slate-500 dark:text-slate-400'
//                         : 'text-slate-900 dark:text-white'
//                     }`}>
//                       {item.label}
//                     </h3>
//                     <p className={`text-xs transition-colors duration-300 ${
//                       isActive
//                         ? item.textColor
//                         : isDisabled
//                         ? 'text-slate-400 dark:text-slate-600'
//                         : 'text-slate-600 dark:text-slate-400'
//                     }`}>
//                       {item.description}
//                     </p>
//                   </div>

//                   {isActive && (
//                     <div className="flex-shrink-0">
//                       <div className={`w-2 h-6 bg-gradient-to-b ${item.color} rounded-full shadow-md`}></div>
//                     </div>
//                   )}
//                 </div>
//               </button>
//             );
//           })}
//         </div>
//       </nav>

//       {/* Footer Info */}
//       <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
//         <div className="flex items-center justify-between text-xs">
//           <div className="flex items-center space-x-2">
//             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
//             <span className="text-slate-600 dark:text-slate-400 font-medium">Online</span>
//           </div>
//           <span className="text-slate-500 dark:text-slate-500">v2.0</span>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;


import React from 'react';
import { useFileContext } from '../../context/FileContext';
import * as Icons from '../ui/Icons';

const Sidebar = ({ activeSection, setActiveSection }) => {
  const { uploadedFilename } = useFileContext();

  const menuItems = [
    {
      id: 'upload',
      label: 'Upload',
      description: 'Add Files',
      icon: Icons.FileText,
      color: 'from-blue-500 to-cyan-500',
      disabled: false,
    },
    {
      id: 'summary',
      label: 'Summary',
      description: 'Documentation',
      icon: Icons.FileText,
      color: 'from-green-500 to-emerald-500',
      disabled: !uploadedFilename,
    },
    {
      id: 'chat',
      label: 'Chat',
      description: 'AI Assistant',
      icon: Icons.MessageCircle,
      color: 'from-purple-500 to-pink-500',
      disabled: !uploadedFilename,
    },
    {
      id: 'graph',
      label: 'Graph',
      description: 'Dependencies',
      icon: Icons.Network,
      color: 'from-orange-500 to-red-500',
      disabled: !uploadedFilename,
    },
  ];

  return (
    <div className="w-72 h-screen flex flex-col 
      backdrop-blur-xl bg-white/70 dark:bg-slate-900/70 
      border-r border-slate-200/50 dark:border-slate-800/50 
      shadow-xl">

      {/* File Status */}
      <div className="p-5 border-b border-slate-200/50 dark:border-slate-800/50">
        <h3 className="text-xs font-semibold text-slate-500 dark:text-slate-400 mb-3 uppercase tracking-wider">
          Current File
        </h3>

        {uploadedFilename ? (
          <div className="p-3 rounded-xl bg-white/60 dark:bg-slate-800/60 backdrop-blur border border-slate-200/50 dark:border-slate-700/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>

              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                  {uploadedFilename}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Ready to analyze
                </p>
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-slate-400">No file uploaded</p>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          const isDisabled = item.disabled;

          return (
            <button
              key={item.id}
              onClick={() => !isDisabled && setActiveSection(item.id)}
              disabled={isDisabled}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-300 group
                ${
                  isActive
                    ? 'bg-gradient-to-r ' + item.color + ' text-white shadow-lg'
                    : isDisabled
                    ? 'opacity-40 cursor-not-allowed'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
            >
              {/* Icon */}
              <div
                className={`w-9 h-9 flex items-center justify-center rounded-lg transition-all
                  ${
                    isActive
                      ? 'bg-white/20'
                      : 'bg-slate-200 dark:bg-slate-700 group-hover:scale-105'
                  }`}
              >
                <Icon
                  className={`w-4 h-4 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                  strokeWidth={2}
                />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-900 dark:text-white'
                  }`}
                >
                  {item.label}
                </p>
                <p
                  className={`text-xs ${
                    isActive
                      ? 'text-white/80'
                      : 'text-slate-500 dark:text-slate-400'
                  }`}
                >
                  {item.description}
                </p>
              </div>

              {/* Active Indicator */}
              {isActive && (
                <div className="w-2 h-2 bg-white rounded-full shadow"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-slate-200/50 dark:border-slate-800/50">
        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Online</span>
          </div>
          <span className="opacity-70">v2.0</span>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;