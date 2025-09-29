import React, { useState, useRef, useEffect } from 'react';
import '../styles/App.css';

// --- Enhanced SVG Icon Components (No change here) ---
const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus-circle">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="16" />
        <line x1="8" y1="12" x2="16" y2="12" />
    </svg>
);

const SendIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-send-horizontal">
        <path d="m3 3 3 9-3 9 19-9Z" />
        <path d="M6 12h16" />
    </svg>
);

const BotIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bot">
        <rect width="18" height="10" x="3" y="11" rx="2" />
        <circle cx="12" cy="5" r="2" />
        <path d="M12 7v4" />
        <line x1="8" x2="8" y1="16" y2="16" />
        <line x1="16" x2="16" y1="16" y2="16" />
    </svg>
);

const UserIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-user-circle">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="10" r="3" />
        <path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" />
    </svg>
);

const RestartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-refresh-cw">
        <path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/>
        <path d="M21 3v5h-5"/>
        <path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/>
        <path d="M3 21v-5h5"/>
    </svg>
);

const DashboardIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layout-dashboard">
        <rect width="7" height="9" x="3" y="3" rx="1"/>
        <rect width="7" height="5" x="14" y="3" rx="1"/>
        <rect width="7" height="9" x="14" y="12" rx="1"/>
        <rect width="7" height="5" x="3" y="16" rx="1"/>
    </svg>
);

const UploadIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-upload">
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
        <polyline points="17,8 12,3 7,8"/>
        <line x1="12" y1="3" x2="12" y2="15"/>
    </svg>
);

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock">
        <circle cx="12" cy="12" r="10"/>
        <polyline points="12,6 12,12 16,14"/>
    </svg>
);

const TrophyIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trophy">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/>
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/>
        <path d="M4 22h16"/>
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21l-1 .42c-.52.22-1.03.37-1.53.37-.5 0-1.01-.15-1.53-.37l-1-.42C4.47 17.98 4 17.55 4 17v-2.34"/>
        <path d="M20 14.66V17c0 .55.47.98.97 1.21l1 .42c.52.22 1.03.37 1.53.37.5 0 1.01-.15 1.53-.37l1-.42C23.53 17.98 24 17.55 24 17v-2.34"/>
        <path d="M12 2v8"/>
        <path d="M8 10l4-4 4 4"/>
    </svg>
);

// --- Enhanced Dashboard Component (No change here) ---
const Dashboard = ({ results, switchToChat }) => (
    <div className="dashboard-container">
        <div className="dashboard-content">
            {/* Header Section */}
            <div className="dashboard-header">
                <div className="dashboard-title-section">
                    <div className="dashboard-title-group">
                        <div className="dashboard-icon">
                            <TrophyIcon />
                        </div>
                        <div>
                            <h2 className="dashboard-title">
                                Interview Dashboard
                            </h2>
                            <p className="dashboard-subtitle">Track candidate performance and results</p>
                        </div>
                    </div>
                    <button 
                        onClick={switchToChat} 
                        className="dashboard-back-btn"
                    >
                        <DashboardIcon />
                        Back to Interview
                    </button>
                </div>
                
                {/* Stats Cards */}
                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-content">
                            <div className="stat-info">
                                <h3>Total Interviews</h3>
                                <p className="stat-value">{results.length}</p>
                            </div>
                            <div className="stat-icon blue">
                                <TrophyIcon />
                            </div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-content">
                            <div className="stat-info">
                                <h3>Average Score</h3>
                                <p className="stat-value cyan">
                                    {results.length > 0 ? Math.round(results.reduce((acc, r) => acc + r.percentage, 0) / results.length) : 0}%
                                </p>
                            </div>
                            <div className="stat-icon cyan">
                                <ClockIcon />
                            </div>
                        </div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-content">
                            <div className="stat-info">
                                <h3>Top Performer</h3>
                                <p className="stat-value green">
                                    {results.length > 0 ? Math.max(...results.map(r => r.percentage)) : 0}%
                                </p>
                            </div>
                            <div className="stat-icon green">
                                <TrophyIcon />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Results Table */}
            <div className="results-table-container">
                <div className="table-header">
                    <h3 className="table-title">Interview Results</h3>
                </div>
                <div className="table-wrapper">
                    <table className="results-table">
                        <thead className="table-head">
                            <tr>
                                <th scope="col">Candidate</th>
                                <th scope="col">Contact</th>
                                <th scope="col">Performance</th>
                                <th scope="col">Score</th>
                            </tr>
                        </thead>
                        <tbody className="table-body">
                            {results.length > 0 ? (
                                results.map((result, index) => {
                                    const performanceLevel = result.percentage >= 80 ? 'excellent' : 
                                                            result.percentage >= 60 ? 'good' : 'needs-improvement';
                                    return (
                                        <tr key={result.id} className="table-row">
                                            <td className="table-cell">
                                                <div className="candidate-info">
                                                    <div className="candidate-avatar">
                                                        {result.name?.charAt(0) || '?'}
                                                    </div>
                                                    <div className="candidate-details">
                                                        <h4>{result.name || 'Unknown'}</h4>
                                                        <p>#{result.id}</p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="table-cell">
                                                <p>{result.email || 'N/A'}</p>
                                            </td>
                                            <td className="table-cell">
                                                <div className="performance-bar">
                                                    <div className="bar-container">
                                                        <div 
                                                            className={`bar-fill ${performanceLevel}`}
                                                            style={{ width: `${result.percentage}%` }}
                                                        ></div>
                                                    </div>
                                                    <span className={`performance-label ${performanceLevel}`}>
                                                        {result.percentage >= 80 ? 'Excellent' :
                                                        result.percentage >= 60 ? 'Good' : 'Needs Improvement'}
                                                    </span>
                                                </div>
                                            </td>
                                            <td className="table-cell">
                                                <span className={`score-badge ${performanceLevel}`}>
                                                    {result.percentage}%
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="4" className="table-cell">
                                        <div className="empty-state">
                                            <div className="empty-state-icon">
                                                <TrophyIcon />
                                            </div>
                                            <h3>No interview results yet</h3>
                                            <p>Start conducting interviews to see results here</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>
);


// --- Main App Component ---
const App = () => {
    const initialState = {
        chatMessages: [{ sender: 'bot', text: "Hello! I am your AI interviewer. Please upload your resume in PDF format to begin." }],
        userInput: '',
        isLoading: false,
        error: '',
        interviewState: 'start', // 'start', 'generating_questions', 'in_progress', 'evaluating', 'finished'
        questions: [],
        currentQuestionIndex: 0,
        timer: null,
        userAnswers: [],
        resumeContext: null,
        currentUser: { name: null, email: null },
        view: 'chatbot', // 'chatbot', 'dashboard'
        dashboardResults: [],
    };

    const [chatMessages, setChatMessages] = useState(initialState.chatMessages);
    const [userInput, setUserInput] = useState(initialState.userInput);
    const [isLoading, setIsLoading] = useState(initialState.isLoading);
    const [error, setError] = useState(initialState.error);
    const [interviewState, setInterviewState] = useState(initialState.interviewState);
    const [questions, setQuestions] = useState(initialState.questions);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(initialState.currentQuestionIndex);
    const [timer, setTimer] = useState(initialState.timer);
    const [userAnswers, setUserAnswers] = useState(initialState.userAnswers);
    const [resumeContext, setResumeContext] = useState(initialState.resumeContext);
    const [currentUser, setCurrentUser] = useState(initialState.currentUser);
    const [view, setView] = useState(initialState.view);
    const [dashboardResults, setDashboardResults] = useState(initialState.dashboardResults);

    const fileInputRef = useRef(null);
    const chatEndRef = useRef(null);
    const timerIntervalRef = useRef(null);

    const API_KEY = "AIzaSyCPC95UvyNGJHy1SoP5g-pHP3ujTXhP6Fo"; // Leave this as is, the execution environment provides it.

    useEffect(() => {
        // Load dashboard data from localStorage on initial render
        try {
            const savedResults = localStorage.getItem('interviewDashboardResults');
            if (savedResults) {
                setDashboardResults(JSON.parse(savedResults));
            }
        } catch (e) {
            console.error("Failed to load dashboard results:", e);
        }
    }, []);

    useEffect(() => {
        if (view === 'chatbot') {
            chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [chatMessages, view]);

    // **MODIFICATION FOR CHAT-LIKE Q&A FLOW**
    useEffect(() => {
        clearInterval(timerIntervalRef.current);

        if (interviewState === 'in_progress' && currentQuestionIndex < questions.length) {
            const currentQ = questions[currentQuestionIndex];
            
            // **New:** Add the question to the chat history as a bot message
            const botQuestionMessage = { 
                sender: 'bot', 
                text: `**Question ${currentQuestionIndex + 1}/${questions.length}:**\nDifficulty: _${currentQ.difficulty.toUpperCase()}_\nTime Limit: _${currentQ.timeLimit}s_\n\n${currentQ.question}` 
            };
            
            // Check if the message is already the last one (prevents duplication on component re-render)
            if (chatMessages[chatMessages.length - 1]?.text !== botQuestionMessage.text) {
                setChatMessages(prev => [...prev, botQuestionMessage]);
            }
            
            const timeLimit = currentQ.timeLimit;
            setTimer(timeLimit);
            
            timerIntervalRef.current = setInterval(() => {
                setTimer(prev => {
                    if (prev <= 1) {
                        clearInterval(timerIntervalRef.current);
                        handleNextQuestion(true); // Auto-submit when timer runs out
                        return 0;
                    }
                    return prev - 1;
                });
            }, 1000);
        }
        return () => clearInterval(timerIntervalRef.current);
    }, [interviewState, currentQuestionIndex, questions]);


    const handleFileChange = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        if (file.type !== 'application/pdf') {
            setError('Please upload a valid PDF file.');
            return;
        }

        setError('');
        setIsLoading(true);
        setInterviewState('generating_questions');
        setChatMessages(prev => [...prev, { sender: 'user', text: `Uploading resume: **${file.name}**` }]);

        try {
            const base64Data = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.readAsDataURL(file);
                reader.onload = () => resolve(reader.result.split(',')[1]);
                reader.onerror = (error) => reject(error);
            });
            
            const resumeContentForAPI = { inlineData: { mimeType: "application/pdf", data: base64Data } };
            setResumeContext(resumeContentForAPI);

            const prompt = `You are an AI hiring assistant. Your first task is to analyze the provided resume.
            1. Validate if it contains a name, an email, and a phone number.
            2. If any are missing, respond ONLY with a JSON object like: {"validation": {"success": false, "missing": ["field1", "field2"]}}.
            3. If all information is present, proceed to the next step. Extract the candidate's name and email.
            4. Generate exactly 6 interview questions based on the resume's skills and projects.
            5. The questions must include 2 'easy' (20 seconds), 2 'medium' (60 seconds), and 2 'hard' (120 seconds).
            6. Respond ONLY with a JSON object like: {"validation": {"success": true, "name": "John Doe", "email": "john.doe@example.com"}, "questions": [{"question": "...", "difficulty": "easy", "timeLimit": 20}, ...]}. Do not include any other text, explanation or markdown formatting.`;

            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;
            const payload = {
                contents: [{ role: "user", parts: [{ text: prompt }, resumeContentForAPI] }],
                  generationConfig: { responseMimeType: "application/json" },
            };

            const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });

            if (!response.ok) throw new Error(`API call failed with status: ${response.status}`);
            
            const result = await response.json();
            const parsedResult = JSON.parse(result.candidates[0].content.parts[0].text);

            if (!parsedResult.validation.success) {
                const missingFields = parsedResult.validation.missing.join(', ');
                const errorMessage = `Resume validation failed. Missing required fields: **${missingFields}**. Please upload a revised resume.`;
                setError(errorMessage);
                setChatMessages(prev => [...prev, { sender: 'bot', text: errorMessage }]);
                setInterviewState('start');
            } else {
                setCurrentUser({ name: parsedResult.validation.name, email: parsedResult.validation.email });
                const welcomeMessage = `Hello **${parsedResult.validation.name}**! I've reviewed your resume and generated **6 questions** for our interview. We'll start with the first question now. Good luck!`;
                
                setQuestions(parsedResult.questions);
                setInterviewState('in_progress');
                // Use a functional update to ensure welcome message is added BEFORE the question message in the useEffect
                setChatMessages(prev => [...prev, { sender: 'bot', text: welcomeMessage }]);
            }

        } catch (err) {
            console.error(err);
            const errorMessage = "Sorry, I couldn't process the resume or generate questions. Please try again.";
            setError(errorMessage);
            setChatMessages(prev => [...prev, { sender: 'bot', text: errorMessage }]);
            setInterviewState('start');
        } finally {
            setIsLoading(false);
            event.target.value = null;
        }
    };
    
    // **MODIFIED:** Now immediately displays user answer, updates answer list, and moves to next Q/evaluation
    const handleNextQuestion = (isTimeout = false) => {
        const answer = isTimeout ? "No answer provided within the time limit." : userInput;
        
        // 1. Add user message to chat history
        if (!isTimeout) {
            setChatMessages(prev => [...prev, { sender: 'user', text: userInput }]);
        } else {
            setChatMessages(prev => [...prev, { sender: 'user', text: `**(Timeout)** ${answer}` }]);
        }

        // 2. Save the answer
        const updatedUserAnswers = [...userAnswers, { question: questions[currentQuestionIndex].question, answer }];
        setUserAnswers(updatedUserAnswers);
        
        clearInterval(timerIntervalRef.current);
        setUserInput('');
    
        // 3. Move to the next state
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            setInterviewState('evaluating');
            evaluatePerformance(updatedUserAnswers);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (!userInput.trim() || isLoading || interviewState !== 'in_progress') return;
        // The user message is now added in handleNextQuestion to ensure it comes immediately before the bot's next message
        handleNextQuestion();
    };

    const evaluatePerformance = async (finalAnswers) => {
        setIsLoading(true);
        setChatMessages(prev => [...prev, { sender: 'bot', text: "Thank you for your answers. I am now evaluating your performance..." }]);
        
        try {
            const answersText = finalAnswers
                .map((item, index) => `Question ${index + 1}: ${item.question}\nAnswer: ${item.answer}`)
                .join('\n\n');
            const prompt = `You are an expert technical interviewer. The candidate's resume is provided. Below are the questions asked and the candidate's answers. Provide a brief, constructive performance summary in 2-3 paragraphs. Analyze the answers for technical accuracy, clarity, and problem-solving skills. Conclude with an overall assessment and a final score as a percentage.
            Respond ONLY with a JSON object like: {"evaluation": "...", "percentage": 85}. Do not include any other text, explanation or markdown formatting.
            
            ${answersText}`;
            
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${API_KEY}`;
            const payload = {
                contents: [{ role: "user", parts: [{ text: prompt }, resumeContext] }],
                generationConfig: { responseMimeType: "application/json" },
            };
            
            const response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
            if (!response.ok) throw new Error(`API call failed with status: ${response.status}`);
            
            const result = await response.json();
            const parsedResult = JSON.parse(result.candidates[0].content.parts[0].text);
            const { evaluation, percentage } = parsedResult;

            const finalMessage = `**Interview Complete! Your score is ${percentage}%.**\n\nHere is your feedback:\n\n${evaluation}`;
            setChatMessages(prev => [...prev, { sender: 'bot', text: finalMessage }]);

            // Save result to dashboard data and localStorage
            const newResult = { id: Date.now(), ...currentUser, percentage };
            const updatedResults = [...dashboardResults, newResult];
            setDashboardResults(updatedResults);
            localStorage.setItem('interviewDashboardResults', JSON.stringify(updatedResults));

        } catch (err) {
            console.error(err);
            const errorMessage = `Sorry, I couldn't generate your performance review. The interview is complete.`;
            setChatMessages(prev => [...prev, { sender: 'bot', text: errorMessage }]);
        } finally {
            setIsLoading(false);
            setInterviewState('finished');
        }
    };

    const handleRestart = () => {
        setChatMessages(initialState.chatMessages);
        setUserInput(initialState.userInput);
        setIsLoading(initialState.isLoading);
        setError(initialState.error);
        setInterviewState(initialState.interviewState);
        setQuestions(initialState.questions);
        setCurrentQuestionIndex(initialState.currentQuestionIndex);
        setTimer(initialState.timer);
        setUserAnswers(initialState.userAnswers);
        setResumeContext(initialState.resumeContext);
        setCurrentUser(initialState.currentUser);
        clearInterval(timerIntervalRef.current);
        setView('chatbot');
    };

    const currentQuestion = questions[currentQuestionIndex];
    // Removed difficultyColors as question-card is no longer used in footer

    return (
        <div className="app-container">
            <header className="app-header">
                <div className="header-spacer"></div>
                <div className="header-title">
                    <h1>AI Interview Assistant</h1>
                    <p className="header-subtitle">Powered by Advanced AI</p>
                </div>
                <div className="header-actions">
                    {view === 'chatbot' && (
                        <button 
                            onClick={() => setView('dashboard')} 
                            className="dashboard-btn" 
                            title="View Dashboard"
                        >
                            <DashboardIcon />
                            <span className="dashboard-btn-text">Dashboard</span>
                        </button>
                    )}
                </div>
            </header>
            
            {view === 'dashboard' ? (
                <Dashboard results={dashboardResults} switchToChat={() => setView('chatbot')} />
            ) : (
                <>
                    <main className="main-content">
                        <div className="chat-container">
                            {chatMessages.map((msg, index) => (
                                // **MODIFIED:** Added 'bot-question' class for styling when the message contains a question
                                <div key={index} className={`chat-message ${msg.sender === 'user' ? 'user' : ''}`}>
                                    {msg.sender === 'bot' && (
                                        <div className="message-avatar bot">
                                            <BotIcon />
                                        </div>
                                    )}
                                    <div className={`message-bubble ${msg.sender === 'user' ? 'user' : 'bot'} ${msg.text.includes('**Question') ? 'bot-question' : ''}`}>
                                        <p className="message-text" dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>').replace(/_(.*?)_/g, '<em>$1</em>') }}></p>
                                    </div>
                                    {msg.sender === 'user' && (
                                        <div className="message-avatar user">
                                            <UserIcon />
                                        </div>
                                    )}
                                </div>
                            ))}
                            {/* **NEW**: Timer displayed inline at the bottom of the chat area */}
                            {interviewState === 'in_progress' && currentQuestion && (
                                <div className="timer-footer-indicator">
                                    <div className="timer-display">
                                        <ClockIcon />
                                        <span>Time Remaining: **{timer}s**</span>
                                    </div>
                                    <div className="timer-progress">
                                        <div 
                                            className={`timer-bar ${
                                                timer > currentQuestion.timeLimit * 0.5 ? 'good' :
                                                timer > currentQuestion.timeLimit * 0.25 ? 'warning' :
                                                'danger'
                                            }`}
                                            style={{ width: `${(timer / currentQuestion.timeLimit) * 100}%` }}
                                        ></div>
                                    </div>
                                </div>
                            )}

                            {isLoading && interviewState !== 'in_progress' && (
                                <div className="loading-message">
                                    <div className="message-avatar bot">
                                        <BotIcon />
                                    </div>
                                    <div className="message-bubble bot">
                                        <div className="loading-dots">
                                            <span className="loading-dot"></span>
                                            <span className="loading-dot"></span>
                                            <span className="loading-dot"></span>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={chatEndRef} />
                        </div>
                    </main>

                    <footer className="app-footer">
                        <div className="footer-container">
                            {interviewState === 'finished' && (
                                <div className="completion-state">
                                    <div className="completion-badge">
                                        <TrophyIcon />
                                        <span className="completion-text">Interview Complete!</span>
                                    </div>
                                    <button 
                                        onClick={handleRestart} 
                                        className="restart-btn"
                                    >
                                        <RestartIcon /> 
                                        Start New Interview
                                    </button>
                                </div>
                            )}
                            {/* Removed question card here - it is now inside the main chat area */}
                            {error && (
                                <div className="error-message">
                                    <p className="error-text">{error}</p>
                                </div>
                            )}
                            <form onSubmit={handleSendMessage} className={`input-form ${interviewState === 'finished' ? 'hidden' : ''}`}>
                                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="application/pdf" className="hidden" disabled={interviewState !== 'start'} />
                                <button 
                                    type="button" 
                                    onClick={() => fileInputRef.current.click()} 
                                    className={`upload-btn ${interviewState === 'start' ? 'active' : 'disabled'}`}
                                    disabled={interviewState !== 'start'} 
                                    aria-label="Upload Resume"
                                >
                                    <UploadIcon />
                                </button>
                                <input
                                    type="text"
                                    value={userInput}
                                    onChange={(e) => setUserInput(e.target.value)}
                                    placeholder={
                                        interviewState === 'start' ? "Upload a PDF resume to start..." :
                                        interviewState === 'in_progress' ? `Type your answer for Question ${currentQuestionIndex + 1}...` :
                                        "Please wait for the evaluation..."
                                    }
                                    disabled={isLoading || interviewState !== 'in_progress'}
                                    className="text-input"
                                />
                                <button
                                    type="submit"
                                    className={`send-btn ${userInput.trim() && interviewState === 'in_progress' ? 'active' : ''}`}
                                    disabled={!userInput.trim() || isLoading || interviewState !== 'in_progress'}
                                    aria-label="Send Message"
                                >
                                    <SendIcon />
                                </button>
                            </form>
                        </div>
                    </footer>
                </>
            )}
        </div>
    );
};

export default App;