import React, { useState, useEffect, useRef } from 'react';
import { Mentorship } from '../types';
import { useAuth } from '../context/AuthContext';
import Modal from './ui/Modal';
import Button from './ui/Button';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  mentorship: Mentorship | null;
}

const Icon = ({ name, ...props }: { name: string, [key: string]: any }) => {
  if (!window.lucide || !window.lucide[name]) return null;
  const LucideIcon = React.createElement(window.lucide[name], props);
  return LucideIcon;
};

const ChatModal: React.FC<ChatModalProps> = ({ isOpen, onClose, mentorship }) => {
  const { user: currentUser, users, sendMessage } = useAuth();
  const [newMessage, setNewMessage] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mentorship?.messages]);

  if (!isOpen || !mentorship || !currentUser) return null;

  const otherUserId = currentUser._id === mentorship.mentorId ? mentorship.menteeId : mentorship.mentorId;
  const otherUser = users.find(u => u._id === otherUserId);

  const handleSend = () => {
    if (newMessage.trim()) {
      sendMessage(mentorship._id, newMessage.trim());
      setNewMessage('');
    }
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
          e.preventDefault();
          handleSend();
      }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Chat with ${otherUser?.name || 'User'}`}>
      <div className="flex flex-col h-[60vh]">
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 rounded-md">
          {mentorship.messages.map(msg => {
            const isSentByMe = msg.senderId === currentUser._id;
            const sender = isSentByMe ? currentUser : otherUser;
            return (
              <div key={msg.id} className={`flex items-end gap-2 ${isSentByMe ? 'justify-end' : 'justify-start'}`}>
                 {!isSentByMe && (
                     <img src={sender?.profilePhotoUrl} alt={sender?.name} className="h-8 w-8 rounded-full" />
                 )}
                <div className={`max-w-xs md:max-w-md p-3 rounded-lg ${isSentByMe ? 'bg-blue-500 text-white' : 'bg-white text-gray-800 border'}`}>
                  <p className="text-sm">{msg.text}</p>
                   <p className={`text-xs mt-1 ${isSentByMe ? 'text-blue-100' : 'text-gray-500'}`}>
                        {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                </div>
              </div>
            );
          })}
          <div ref={chatEndRef} />
        </div>
        <div className="mt-4 p-4 border-t bg-white">
          <div className="relative">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type your message..."
              rows={2}
              className="w-full pr-20 p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
            <Button size="sm" onClick={handleSend} className="absolute right-2 top-1/2 -translate-y-1/2">
                <Icon name="Send" className="h-4 w-4 mr-1"/> Send
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ChatModal;