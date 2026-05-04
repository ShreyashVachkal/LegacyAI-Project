import React, { createContext, useContext, useState } from 'react';

const FileContext = createContext();

export const useFileContext = () => {
  const context = useContext(FileContext);
  if (!context) {
    throw new Error('useFileContext must be used within a FileProvider');
  }
  return context;
};

export const FileProvider = ({ children }) => {
  const [uploadedFilename, setUploadedFilename] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);

  const handleFileUploaded = (filename, fileObj) => {
    try {
      if (!filename || !fileObj) {
        console.error('Invalid file upload data:', { filename, fileObj });
        return;
      }
      setUploadedFilename(filename);
      setUploadedFile(fileObj);
    } catch (error) {
      console.error('Error handling file upload:', error);
    }
  };

  const clearFile = () => {
    setUploadedFilename(null);
    setUploadedFile(null);
  };

  return (
    <FileContext.Provider
      value={{
        uploadedFilename,
        uploadedFile,
        handleFileUploaded,
        clearFile,
      }}
    >
      {children}
    </FileContext.Provider>
  );
};