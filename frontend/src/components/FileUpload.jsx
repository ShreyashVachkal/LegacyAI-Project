// import React, { useState, useRef } from 'react';
// import { uploadFile } from '../services/api';
// import { useFileContext } from '../context/FileContext';
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
// import Button from './ui/Button';
// import Alert from './ui/Alert';

// const FileUpload = () => {
//   const { handleFileUploaded, uploadedFilename } = useFileContext();
//   const [file, setFile] = useState(null);
//   const [uploading, setUploading] = useState(false);
//   const [message, setMessage] = useState('');
//   const [messageType, setMessageType] = useState('info');
//   const [isDragOver, setIsDragOver] = useState(false);
//   const fileInputRef = useRef(null);

//   const handleFileChange = (e) => {
//     try {
//       const selectedFile = e.target.files[0];
//       if (selectedFile) {
//         // Validate file size (max 10MB)
//         const maxSize = 10 * 1024 * 1024; // 10MB
//         if (selectedFile.size > maxSize) {
//           setMessage('File size too large. Maximum size is 10MB.');
//           setMessageType('error');
//           return;
//         }

//         // Validate file type
//         const allowedTypes = ['.cbl', '.cob', '.jcl', '.txt', '.json'];
//         const fileExtension = selectedFile.name.toLowerCase().substring(selectedFile.name.lastIndexOf('.'));
//         if (!allowedTypes.includes(fileExtension)) {
//           setMessage('Unsupported file type. Please upload .cbl, .cob, .jcl, .txt, or .json files.');
//           setMessageType('error');
//           return;
//         }

//         setFile(selectedFile);
//         setMessage('');
//       }
//     } catch (error) {
//       console.error('Error handling file change:', error);
//       setMessage('Error selecting file. Please try again.');
//       setMessageType('error');
//     }
//   };

//   const handleDragOver = (e) => {
//     e.preventDefault();
//     setIsDragOver(true);
//   };

//   const handleDragLeave = (e) => {
//     e.preventDefault();
//     setIsDragOver(false);
//   };

//   const handleDrop = (e) => {
//     e.preventDefault();
//     setIsDragOver(false);

//     try {
//       const droppedFile = e.dataTransfer.files[0];
//       if (droppedFile) {
//         // Validate file size (max 10MB)
//         const maxSize = 10 * 1024 * 1024; // 10MB
//         if (droppedFile.size > maxSize) {
//           setMessage('File size too large. Maximum size is 10MB.');
//           setMessageType('error');
//           return;
//         }

//         // Validate file type
//         const allowedTypes = ['.cbl', '.cob', '.jcl', '.txt', '.json'];
//         const fileExtension = droppedFile.name.toLowerCase().substring(droppedFile.name.lastIndexOf('.'));
//         if (!allowedTypes.includes(fileExtension)) {
//           setMessage('Unsupported file type. Please upload .cbl, .cob, .jcl, .txt, or .json files.');
//           setMessageType('error');
//           return;
//         }

//         setFile(droppedFile);
//         setMessage('');
//       }
//     } catch (error) {
//       console.error('Error handling file drop:', error);
//       setMessage('Error dropping file. Please try again.');
//       setMessageType('error');
//     }
//   };

//   const handleUpload = async () => {
//     if (!file) {
//       setMessage('Please select a file first.');
//       setMessageType('error');
//       return;
//     }

//     setUploading(true);
//     setMessage('');

//     try {
//       const result = await uploadFile(file);
//       setMessage('File uploaded successfully!');
//       setMessageType('success');
//       handleFileUploaded(result.filename, file);
//       setFile(null);
//       // Clear the file input
//       if (fileInputRef.current) {
//         fileInputRef.current.value = '';
//       }
//     } catch (error) {
//       console.error('Upload error:', error);
//       const errorMessage = error.message || 'An unexpected error occurred during upload.';
//       setMessage('Upload failed: ' + errorMessage);
//       setMessageType('error');
//     } finally {
//       setUploading(false);
//     }
//   };

//   const openFileDialog = () => {
//     try {
//       if (fileInputRef.current) {
//         fileInputRef.current.click();
//       }
//     } catch (error) {
//       console.error('Error opening file dialog:', error);
//       setMessage('Error opening file dialog. Please try again.');
//       setMessageType('error');
//     }
//   };

//   return (
//     <Card variant="elevated" className="max-w-4xl mx-auto">
//       <CardHeader>
//         <CardTitle className="text-lg">
//           Upload File
//         </CardTitle>
//         <CardDescription>
//           Upload COBOL or JCL files for analysis
//         </CardDescription>
//       </CardHeader>

//       <CardContent className="space-y-6">
//         {uploadedFilename && (
//           <Alert type="success" title="File Uploaded" message={`Successfully loaded: ${uploadedFilename}`} />
//         )}

//         <div
//           onDragOver={handleDragOver}
//           onDragLeave={handleDragLeave}
//           onDrop={handleDrop}
//           onClick={openFileDialog}
//           className={`relative border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
//             isDragOver
//               ? 'border-blue-400 bg-blue-50 dark:bg-blue-950'
//               : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 dark:hover:border-blue-500 hover:bg-slate-50/50 dark:hover:bg-slate-800/50'
//           }`}
//         >
//           <input
//             ref={fileInputRef}
//             type="file"
//             accept=".cbl,.cob,.jcl,.txt,.json"
//             onChange={handleFileChange}
//             className="hidden"
//           />

//           <div className="space-y-4">
//             <div>
//               <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
//                 {file ? 'Ready to Upload' : 'Drop your file here'}
//               </h3>
//               <p className="text-sm text-slate-600 dark:text-slate-400">
//                 {file
//                   ? `Selected: ${file.name}`
//                   : 'Or click to browse. Supports .cbl, .cob, .jcl, .txt, .json files.'
//                 }
//               </p>
//             </div>
//           </div>
//         </div>

//         {file && (
//           <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-4 border border-slate-200 dark:border-slate-700">
//             <div className="flex items-center justify-between">
//               <div className="flex items-center gap-3">
//                 <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
//                   <span className="text-white text-lg">📄</span>
//                 </div>
//                 <div>
//                   <h4 className="font-semibold text-slate-900 dark:text-white text-sm">{file.name}</h4>
//                   <p className="text-xs text-slate-600 dark:text-slate-400">
//                     {(file.size / 1024).toFixed(1)} KB
//                   </p>
//                 </div>
//               </div>
//               <Button onClick={handleUpload} loading={uploading} size="md" variant="primary">
//                 Upload
//               </Button>
//             </div>
//           </div>
//         )}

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

// export default FileUpload;


import React, { useState, useRef } from 'react';
import { uploadFile } from '../services/api';
import { useFileContext } from '../context/FileContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import Button from './ui/Button';
import Alert from './ui/Alert';

const FileUpload = () => {
  const { handleFileUploaded, uploadedFilename } = useFileContext();
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('info');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    try {
      const selectedFile = e.target.files[0];
      if (selectedFile) {
        const maxSize = 10 * 1024 * 1024;
        if (selectedFile.size > maxSize) {
          setMessage('File size too large. Maximum size is 10MB.');
          setMessageType('error');
          return;
        }

        const allowedTypes = ['.cbl', '.cob', '.jcl', '.txt', '.json'];
        const fileExtension = selectedFile.name.toLowerCase().substring(selectedFile.name.lastIndexOf('.'));
        if (!allowedTypes.includes(fileExtension)) {
          setMessage('Unsupported file type. Please upload .cbl, .cob, .jcl, .txt, or .json files.');
          setMessageType('error');
          return;
        }

        setFile(selectedFile);
        setMessage('');
      }
    } catch (error) {
      setMessage('Error selecting file. Please try again.');
      setMessageType('error');
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);

    try {
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile) {
        const maxSize = 10 * 1024 * 1024;
        if (droppedFile.size > maxSize) {
          setMessage('File size too large. Maximum size is 10MB.');
          setMessageType('error');
          return;
        }

        const allowedTypes = ['.cbl', '.cob', '.jcl', '.txt', '.json'];
        const fileExtension = droppedFile.name.toLowerCase().substring(droppedFile.name.lastIndexOf('.'));
        if (!allowedTypes.includes(fileExtension)) {
          setMessage('Unsupported file type. Please upload .cbl, .cob, .jcl, .txt, or .json files.');
          setMessageType('error');
          return;
        }

        setFile(droppedFile);
        setMessage('');
      }
    } catch (error) {
      setMessage('Error dropping file. Please try again.');
      setMessageType('error');
    }
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage('Please select a file first.');
      setMessageType('error');
      return;
    }

    setUploading(true);
    setMessage('');

    try {
      const result = await uploadFile(file);
      setMessage('File uploaded successfully!');
      setMessageType('success');
      handleFileUploaded(result.filename, file);
      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    } catch (error) {
      const errorMessage = error.message || 'Upload failed.';
      setMessage('Upload failed: ' + errorMessage);
      setMessageType('error');
    } finally {
      setUploading(false);
    }
  };

  const openFileDialog = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <Card className="w-full bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl rounded-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">
          Upload File
        </CardTitle>
        <CardDescription>
          Upload COBOL or JCL files for AI-based analysis
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">

        {uploadedFilename && (
          <Alert
            type="success"
            title="File Loaded"
            message={`Currently using: ${uploadedFilename}`}
          />
        )}

        {/* Drag & Drop Area */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={openFileDialog}
          className={`relative border-2 border-dashed rounded-2xl p-14 text-center cursor-pointer transition-all duration-300 group
            ${
              isDragOver
                ? 'border-blue-500 bg-blue-50/70 dark:bg-blue-950/40 scale-[1.02]'
                : 'border-slate-300 dark:border-slate-600 hover:border-blue-400 hover:bg-slate-50/50 dark:hover:bg-slate-800/50'
            }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".cbl,.cob,.jcl,.txt,.json"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-col items-center gap-4">
            {/* Icon */}
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center 
              bg-gradient-to-tr from-blue-500 to-indigo-500 text-white shadow-lg">
              📁
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                {file ? 'Ready to Upload' : 'Drag & Drop your file'}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {file
                  ? file.name
                  : 'or click to browse (.cbl, .cob, .jcl, .txt, .json)'
                }
              </p>
            </div>
          </div>
        </div>

        {/* File Preview */}
        {file && (
          <div className="flex items-center justify-between p-4 rounded-xl 
            bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center text-white">
                📄
              </div>

              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-white">
                  {file.name}
                </p>
                <p className="text-xs text-slate-500">
                  {(file.size / 1024).toFixed(1)} KB
                </p>
              </div>
            </div>

            <Button
              onClick={handleUpload}
              loading={uploading}
              variant="primary"
            >
              Upload
            </Button>
          </div>
        )}

        {/* Message */}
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

export default FileUpload;