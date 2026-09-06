import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import type { Chat } from "@google/genai";
import { useAuth } from '../context/AuthContext';
import { ChatMessage } from '../types';

const Icon = ({ name, ...props }: { name: string; [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const Chatbot: React.FC = () => {
  const { user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatInstance = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions = [
    'How do I find events?',
    'Search for alumni in my city',
    'What is the mentoring program?'
  ];

  const initializeChat = () => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const systemInstruction = `You are "AlumniConnect AI", a helpful and friendly AI guide for the AlumniConnect platform. Your goal is to assist users in navigating and utilizing the platform's features. The current user is ${user?.name}, and their role is ${user?.role}. Keep your answers concise and helpful.`;

    chatInstance.current = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: { systemInstruction },
    });
  };

  useEffect(() => {
    if (isOpen && !chatInstance.current) {
      initializeChat();
      setMessages([{ id: Date.now().toString(), text: `Hello ${user?.name}! How can I help you navigate AlumniConnect today?`, sender: 'bot', timestamp: new Date().toISOString() }]);
    }
  }, [isOpen, user]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleRestart = () => {
    initializeChat();
    setMessages([{
      id: Date.now().toString(),
      text: "Ok, let's start over. How can I assist you?",
      sender: 'bot',
      timestamp: new Date().toISOString()
    }]);
    setInput('');
    setIsLoading(false);
  };

  const submitMessage = async (messageText: string) => {
    if (!messageText.trim() || isLoading || !chatInstance.current) return;

    const userMessage: ChatMessage = { id: Date.now().toString(), text: messageText, sender: 'user', timestamp: new Date().toISOString() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chat = chatInstance.current;
      const resultStream = await chat.sendMessageStream({ message: messageText });

      let botResponseText = '';
      const botMessageId = (Date.now() + 1).toString();
      setMessages(prev => [...prev, { id: botMessageId, text: '', sender: 'bot', timestamp: new Date().toISOString() }]);

      for await (const chunk of resultStream) {
        botResponseText += chunk.text;
        setMessages(prev =>
          prev.map(msg =>
            msg.id === botMessageId ? { ...msg, text: botResponseText } : msg
          )
        );
      }
    } catch (error) {
      console.error('Gemini API error:', error);
      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), text: 'Sorry, I encountered an error. Please try again.', sender: 'bot', timestamp: new Date().toISOString(), isError: true }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    submitMessage(input);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 bg-primary-600 text-white w-16 h-16 rounded-full shadow-lg flex items-center justify-center transform transition-all duration-300 ease-in-out z-[51] hover:bg-primary-700 hover:scale-110"
        aria-label={isOpen ? 'Close chatbot' : 'Open chatbot'}
      >
        <div className="transition-transform duration-300 ease-in-out" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
             {isOpen ? <Icon name="X" size={32} /> : <Icon name="Bot" size={32} />}
        </div>
      </button>

      <div
        className={`fixed bottom-24 right-4 sm:bottom-28 sm:right-6 w-[calc(100%-2rem)] max-w-sm h-[500px] bg-white rounded-xl shadow-2xl flex flex-col z-50 transform transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-hidden={!isOpen}
      >
        <header className="p-3 border-b flex items-center justify-between bg-gray-50 rounded-t-xl flex-shrink-0">
          <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center">
                    <Icon name="Bot" className="text-white" size={24} />
                </div>
                <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-green-400 ring-2 ring-white"></span>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">AlumniConnect AI</h3>
                <p className="text-xs text-gray-500">{isLoading ? 'Typing...' : 'Online'}</p>
              </div>
          </div>
          <button onClick={handleRestart} className="text-gray-500 hover:text-gray-800 p-2 rounded-full" aria-label="Restart chat">
            <Icon name="RotateCw" size={18} />
          </button>
        </header>

        <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-100" role="log" aria-live="polite">
          {messages.map(msg => (
            <div key={msg.id} className={`flex items-start gap-2.5 animate-fadeInUp ${msg.sender === 'user' ? 'justify-end' : ''}`}>
              {msg.sender === 'bot' && (
                <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                  <Icon name="Bot" className="text-white" size={20} />
                </div>
              )}
              <div className={`flex flex-col w-full max-w-[80%] leading-1.5 ${msg.sender === 'user' ? 'items-end' : ''}`}>
                <div className={`p-3 rounded-2xl ${
                  msg.isError
                    ? 'bg-red-100 text-red-800 border border-red-200'
                    : msg.sender === 'user'
                    ? 'bg-blue-600 text-white rounded-br-lg'
                    : 'bg-white text-gray-800 rounded-bl-lg border'
                }`}>
                  <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.text}</p>
                </div>
                <span className="text-xs text-gray-500 mt-1 px-1">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            </div>
          ))}
          {messages.length === 1 && !isLoading && (
            <div className="p-2 space-y-2 animate-fadeInUp" style={{animationDuration: '600ms'}}>
                <div className="flex flex-wrap justify-start gap-2">
                    {suggestions.map((suggestion, index) => (
                        <button
                            key={index}
                            onClick={() => submitMessage(suggestion)}
                            className="px-3 py-1.5 bg-white border border-gray-300 rounded-full text-sm text-gray-700 hover:bg-gray-100 hover:border-gray-400 transition-all"
                        >
                            {suggestion}
                        </button>
                    ))}
                </div>
            </div>
            )}
          {isLoading && (
            <div className="flex items-start gap-2.5 animate-fadeInUp">
                <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center flex-shrink-0">
                  <Icon name="Bot" className="text-white" size={20} />
                </div>
                <div className="flex flex-col w-full max-w-[320px] leading-1.5">
                    <div className="p-3 rounded-2xl bg-white text-gray-800 border rounded-bl-lg flex items-center space-x-2 shadow-sm">
                      <p className="text-sm text-gray-500">Typing</p>
                      <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></span>
                      <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></span>
                      <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></span>
                    </div>
                </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </main>

        <footer className="p-3 border-t bg-white rounded-b-xl flex-shrink-0">
          <form onSubmit={handleSendMessage} className="relative">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message..."
              className="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500"
              disabled={isLoading}
              aria-label="Chat input"
            />
            <button
              type="submit"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-primary-600 text-white w-8 h-8 rounded-full flex items-center justify-center disabled:bg-gray-400 transition-all hover:bg-primary-700 active:scale-90"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
            >
              <Icon name="Send" size={18} />
            </button>
          </form>
        </footer>
      </div>
    </>
  );
};

export default Chatbot;