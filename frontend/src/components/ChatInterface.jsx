// import React, { useState, useRef, useEffect } from 'react';
// import { askQuestion } from '../services/api';
// import { useFileContext } from '../context/FileContext';
// import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
// import Button from './ui/Button';
// import Alert from './ui/Alert';
// import * as Icons from './ui/Icons';

// const ChatInterface = () => {
//   const { uploadedFilename } = useFileContext();
//   const [question, setQuestion] = useState('');
//   const [chatHistory, setChatHistory] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const chatContainerRef = useRef(null);
//   const inputRef = useRef(null);

//   useEffect(() => {
//     if (chatContainerRef.current) {
//       chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
//     }
//   }, [chatHistory]);

//   const handleAsk = async () => {
//     if (!uploadedFilename) {
//       setError('Please upload a file first.');
//       return;
//     }
//     if (!question.trim()) {
//       setError('Please enter a question.');
//       return;
//     }

//     const currentQuestion = question.trim();
//     setLoading(true);
//     setError('');
//     setQuestion('');

//     // Add user message immediately
//     setChatHistory(prev => [...prev, {
//       type: 'user',
//       content: currentQuestion,
//       timestamp: new Date()
//     }]);

//     try {
//       const result = await askQuestion(uploadedFilename, currentQuestion);

//       // Add AI response
//       setChatHistory(prev => [...prev, {
//         type: 'ai',
//         content: result.answer,
//         timestamp: new Date()
//       }]);
//     } catch (error) {
//       setError('Failed to get answer: ' + error.message);
//       // Remove the user message if there was an error
//       setChatHistory(prev => prev.slice(0, -1));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === 'Enter' && !e.shiftKey) {
//       e.preventDefault();
//       handleAsk();
//     }
//   };

//   return (
//     <Card variant="elevated" className="max-w-4xl mx-auto h-[600px] flex flex-col">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2 text-lg">
//           <Icons.MessageCircle className="w-5 h-5 text-purple-600 dark:text-purple-400" />
//           <span>Chat</span>
//         </CardTitle>
//         <CardDescription>
//           Ask questions about your COBOL code
//         </CardDescription>
//       </CardHeader>

//       <CardContent className="flex-1 flex flex-col gap-4">
//         {!uploadedFilename && (
//           <Alert type="warning" title="Upload File" message="Upload a file first to start chatting" />
//         )}

//         {/* Chat Messages */}
//         <div
//           ref={chatContainerRef}
//           className="flex-1 overflow-y-auto space-y-4 p-4 bg-slate-50 dark:bg-slate-800 rounded-lg"
//         >
//           {chatHistory.length === 0 && uploadedFilename && (
//             <div className="text-center text-slate-500 dark:text-slate-400 py-8">
//               <div className="flex justify-center mb-3">
//                 <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
//                   <Icons.MessageCircle className="w-4 h-4 text-purple-600 dark:text-purple-400" />
//                 </div>
//               </div>
//               <p className="text-sm">Ask your first question about the uploaded code</p>
//             </div>
//           )}

//           {chatHistory.map((message, index) => (
//             <div
//               key={index}
//               className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
//             >
//               <div
//                 className={`max-w-xs px-4 py-2 rounded-lg text-sm ${
//                   message.type === 'user'
//                     ? 'bg-purple-600 text-white'
//                     : 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-600'
//                 }`}
//               >
//                 <p className="break-words">{message.content}</p>
//               </div>
//             </div>
//           ))}

//           {loading && (
//             <div className="flex justify-start">
//               <div className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg px-4 py-2">
//                 <div className="flex items-center gap-2">
//                   <Icons.Spinner className="w-4 h-4 text-slate-600 dark:text-slate-400 animate-spin" />
//                   <span className="text-slate-600 dark:text-slate-400 text-sm">Processing...</span>
//                 </div>
//               </div>
//             </div>
//           )}
//         </div>

//         {error && (
//           <Alert type="error" title="Error" message={error} />
//         )}

//         {/* Input Area */}
//         <div className="flex gap-3">
//           <textarea
//             ref={inputRef}
//             value={question}
//             onChange={(e) => setQuestion(e.target.value)}
//             onKeyPress={handleKeyPress}
//             placeholder="Ask about your code..."
//             disabled={!uploadedFilename || loading}
//             className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none disabled:opacity-50 disabled:cursor-not-allowed bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
//             rows="2"
//           />
//           <Button
//             onClick={handleAsk}
//             disabled={!uploadedFilename || loading || !question.trim()}
//             variant="primary"
//             size="md"
//           >
//             Send
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// export default ChatInterface;

import React, { useState, useRef, useEffect } from 'react';
import { askQuestion } from '../services/api';
import { useFileContext } from '../context/FileContext';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from './ui/Card';
import Button from './ui/Button';
import Alert from './ui/Alert';
import * as Icons from './ui/Icons';

const ChatInterface = () => {
  const { uploadedFilename } = useFileContext();
  const [question, setQuestion] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const chatContainerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory]);

  const handleAsk = async () => {
    if (!uploadedFilename) {
      setError('Please upload a file first.');
      return;
    }
    if (!question.trim()) {
      setError('Please enter a question.');
      return;
    }

    const currentQuestion = question.trim();
    setLoading(true);
    setError('');
    setQuestion('');

    setChatHistory(prev => [
      ...prev,
      { type: 'user', content: currentQuestion, timestamp: new Date() }
    ]);

    try {
      const result = await askQuestion(uploadedFilename, currentQuestion);

      setChatHistory(prev => [
        ...prev,
        { type: 'ai', content: result.answer, timestamp: new Date() }
      ]);
    } catch (error) {
      setError('Failed to get answer: ' + error.message);
      setChatHistory(prev => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleAsk();
    }
  };

  return (
    <Card className="w-full h-[75vh] flex flex-col bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800/50 shadow-xl rounded-2xl">

      {/* Header */}
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-xl font-semibold">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-500 to-pink-500 flex items-center justify-center text-white shadow-md">
            <Icons.MessageCircle className="w-5 h-5" />
          </div>
          AI Chat Assistant
        </CardTitle>

        <CardDescription>
          Ask questions about your uploaded COBOL code
        </CardDescription>
      </CardHeader>

      {/* Chat Area */}
      <CardContent className="flex-1 flex flex-col gap-4 overflow-hidden">

        {!uploadedFilename && (
          <Alert type="warning" title="Upload Required" message="Upload a file first to start chatting." />
        )}

        {/* Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto px-2 md:px-4 py-4 space-y-4"
        >
          {chatHistory.length === 0 && uploadedFilename && (
            <div className="flex flex-col items-center justify-center text-center py-16 text-slate-400">
              <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-900 flex items-center justify-center mb-4">
                <Icons.MessageCircle className="w-6 h-6 text-purple-500" />
              </div>
              <p className="text-sm">Start by asking a question about your code</p>
            </div>
          )}

          {chatHistory.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-md px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm
                  ${
                    message.type === 'user'
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                      : 'bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-700'
                  }`}
              >
                {message.content}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Icons.Spinner className="w-4 h-4 animate-spin" />
                  Thinking...
                </div>
              </div>
            </div>
          )}
        </div>

        {error && (
          <Alert type="error" title="Error" message={error} />
        )}

        {/* Input */}
        <div className="flex items-end gap-3 border-t border-slate-200 dark:border-slate-700 pt-4">
          <textarea
            ref={inputRef}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask something about your code..."
            disabled={!uploadedFilename || loading}
            rows="2"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 
            bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm 
            focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none
            disabled:opacity-50"
          />

          <Button
            onClick={handleAsk}
            disabled={!uploadedFilename || loading || !question.trim()}
            variant="primary"
            className="h-[44px] px-5"
          >
            Send
          </Button>
        </div>

      </CardContent>
    </Card>
  );
};

export default ChatInterface;