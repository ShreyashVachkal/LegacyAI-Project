// import React, { useState } from 'react';
// import { generateSummary } from '../services/api';
// import { useFileContext } from '../context/FileContext';
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
// import Button from './ui/Button';
// import Alert from './ui/Alert';
// import * as Icons from './ui/Icons';

// const SummaryViewer = () => {
//   const { uploadedFilename } = useFileContext();
//   const [generating, setGenerating] = useState(false);
//   const [message, setMessage] = useState('');
//   const [messageType, setMessageType] = useState('info');

//   const handleGenerate = async () => {
//     if (!uploadedFilename) {
//       setMessage('Please upload a file first.');
//       setMessageType('error');
//       return;
//     }

//     setGenerating(true);
//     setMessage('');

//     try {
//       const response = await generateSummary(uploadedFilename);
//       const blob = await response.blob();
//       const url = window.URL.createObjectURL(blob);
//       const a = document.createElement('a');
//       a.href = url;
//       a.download = `${uploadedFilename}_Comprehension_Documentation.pdf`;
//       document.body.appendChild(a);
//       a.click();
//       window.URL.revokeObjectURL(url);
//       document.body.removeChild(a);

//       setMessage('Documentation generated and downloaded successfully!');
//       setMessageType('success');
//     } catch (error) {
//       setMessage('Generation failed: ' + error.message);
//       setMessageType('error');
//     } finally {
//       setGenerating(false);
//     }
//   };

//   return (
//     <Card variant="elevated" className="max-w-2xl mx-auto">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2 text-lg">
//           <Icons.FileText className="w-5 h-5 text-green-600 dark:text-green-400" />
//           <span>Documentation</span>
//         </CardTitle>
//         <CardDescription>
//           Generate a comprehensive PDF summary
//         </CardDescription>
//       </CardHeader>

//       <CardContent className="space-y-6">
//         {!uploadedFilename && (
//           <Alert type="warning" title="Action Required" message="Upload a file first to generate documentation" />
//         )}

//         <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
//           <div className="text-center space-y-4">
//             <div className="flex justify-center">
//               <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
//                 <Icons.FileText className="w-4 h-4 text-green-600 dark:text-green-400" />
//               </div>
//             </div>
//             <div>
//               <h3 className="font-semibold text-slate-900 dark:text-white mb-1">
//                 Ready to Generate
//               </h3>
//               {uploadedFilename && (
//                 <p className="text-sm text-slate-600 dark:text-slate-400">
//                   File: <span className="font-medium text-slate-900 dark:text-white">{uploadedFilename}</span>
//                 </p>
//               )}
//             </div>
//             <Button
//               onClick={handleGenerate}
//               loading={generating}
//               disabled={!uploadedFilename || generating}
//               variant="success"
//               size="md"
//               className="w-full"
//             >
//               {generating ? 'Generating...' : 'Generate Documentation'}
//             </Button>
//           </div>
//         </div>

//         {message && (
//           <Alert 
//             type={messageType}
//             title={messageType === 'success' ? 'Success' : 'Error'}
//             message={message}
//           />
//         )}
//       </CardContent>
//     </Card>
//   );
// };

// export default SummaryViewer;



import React, { useState } from 'react';
import { generateSummary } from '../services/api';
import { useFileContext } from '../context/FileContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import Button from './ui/Button';
import Alert from './ui/Alert';
import * as Icons from './ui/Icons';

const SummaryViewer = () => {
  const { uploadedFilename } = useFileContext();
  const [generating, setGenerating] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');

  const handleGenerate = async () => {
    if (!uploadedFilename) {
      setMessage('Please upload a file first.');
      setMessageType('error');
      return;
    }

    setGenerating(true);
    setMessage('');

    try {
      const response = await generateSummary(uploadedFilename);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${uploadedFilename}_Comprehension_Documentation.pdf`;
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);

      setMessage('Documentation generated and downloaded successfully!');
      setMessageType('success');
    } catch (error) {
      setMessage('Generation failed: ' + error.message);
      setMessageType('error');
    } finally {
      setGenerating(false);
    }
  };

  return (
    <Card className="w-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl rounded-2xl">

      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-xl font-semibold">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-green-500 to-emerald-500 flex items-center justify-center text-white shadow-md">
            <Icons.FileText className="w-5 h-5" />
          </div>
          Documentation Generator
        </CardTitle>

        <CardDescription>
          Generate a structured PDF comprehension document from your uploaded file
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">

        {!uploadedFilename && (
          <Alert
            type="warning"
            title="No File Selected"
            message="Please upload a file first to generate documentation."
          />
        )}

        {/* Main Action Card */}
        <div className="p-8 rounded-2xl text-center 
          bg-slate-50/70 dark:bg-slate-800/60 
          border border-slate-200/50 dark:border-slate-700/50">

          <div className="flex flex-col items-center gap-5">

            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl 
              bg-gradient-to-tr from-green-500 to-emerald-500 
              flex items-center justify-center text-white shadow-lg">
              <Icons.FileText className="w-7 h-7" />
            </div>

            {/* Text */}
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Generate Documentation
              </h3>

              {uploadedFilename ? (
                <p className="text-sm text-slate-500 mt-1">
                  File: <span className="font-medium text-slate-900 dark:text-white">
                    {uploadedFilename}
                  </span>
                </p>
              ) : (
                <p className="text-sm text-slate-400 mt-1">
                  No file selected
                </p>
              )}
            </div>

            {/* Button */}
            <Button
              onClick={handleGenerate}
              loading={generating}
              disabled={!uploadedFilename || generating}
              variant="success"
              className="w-full max-w-xs"
            >
              {generating ? 'Generating...' : 'Generate PDF Documentation'}
            </Button>

          </div>
        </div>

        {/* Status Message */}
        {message && (
          <Alert
            type={messageType}
            title={messageType === 'success' ? 'Success' : 'Error'}
            message={message}
          />
        )}

      </CardContent>
    </Card>
  );
};

export default SummaryViewer;