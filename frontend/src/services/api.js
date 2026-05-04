// frontend/src/services/api.js

// Function to upload a file (returns filename)
export const uploadFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append('file', file);

    console.log('Uploading file:', file.name, 'Size:', file.size);

    const response = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    });

    console.log('Upload response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Upload failed with status:', response.status, 'Response:', errorText);
      throw new Error(`Upload failed with status ${response.status}: ${errorText}`);
    }

    const result = await response.json();
    console.log('Upload successful:', result);
    return result; // Returns { filename: ... }
  } catch (error) {
    console.error('Upload error:', error);
    throw error;
  }
};

// Function to generate documentation summary (accepts filename, returns PDF)
export const generateSummary = async (filename) => {
  const formData = new FormData();
  formData.append('filename', filename);

  const response = await fetch('/api/ComprehensiveSummary', {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error('Summary generation failed');
  }

  return response; // Returns the PDF file response
};

// Function to ask a question about an uploaded file (accepts filename and question)
export const askQuestion = async (filename, question) => {
  const formData = new FormData();
  formData.append('filename', filename);
  formData.append('question', question);

  const response = await fetch('/api/ask', {
    method: 'POST',
    body: formData
  });

  if (!response.ok) {
    throw new Error('Question failed');
  }

  return response.json(); // Returns { question, answer }
};

// Function to fetch the dependency graph (accepts a file object)
export const fetchDependencyGraph = async (filename) => {
  const response = await fetch("/api/dependencies", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ filename })
  });

  if (!response.ok) {
    throw new Error("Failed to fetch dependency graph");
  }

  return response.json();
};

