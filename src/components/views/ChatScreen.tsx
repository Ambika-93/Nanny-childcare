/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import { Send, Smartphone, ShieldCheck, HelpCircle } from 'lucide-react';

interface ChatScreenProps {
  initialTargetNannyId?: string;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({ initialTargetNannyId = '' }) => {
  const { currentUser, messages, sendMessage, nannies } = useApp();
  
  // Find a target recipient thread
  const defaultRecipientId = initialTargetNannyId || (currentUser?.role === 'nanny' ? 'parent-1' : 'nan-1');
  const [activeRecipientId, setActiveRecipientId] = useState(defaultRecipientId);
  const [typedMessage, setTypedMessage] = useState('');

  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat to bottom when message log updates
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // Handle active recipient load
  useEffect(() => {
    if (initialTargetNannyId) {
      setActiveRecipientId(initialTargetNannyId);
    }
  }, [initialTargetNannyId]);

  // List of possible recipients based on who exists in global mock states
  const possibleRecipients = currentUser?.role === 'nanny' 
    ? [
        { id: 'parent-1', name: 'Aarav Mehta (Parent)', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' },
        { id: 'parent-new', name: 'New Parent Client', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' }
      ]
    : nannies.map(n => ({
        id: n.userId,
        name: `${n.name} (Nanny)`,
        avatar: n.avatar
      }));

  const activeRecipient = possibleRecipients.find(r => r.id === activeRecipientId) || possibleRecipients[0];

  // Filters messages belonging to this custom thread conversation strictly
  const threadMessages = messages.filter(
    m => 
      (m.senderId === currentUser?.id && m.receiverId === activeRecipientId) ||
      (m.senderId === activeRecipientId && m.receiverId === currentUser?.id)
  );

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (typedMessage.trim() === '') return;
    sendMessage(activeRecipientId, typedMessage);
    setTypedMessage('');
  };

  return (
    <div className="flex flex-col flex-1 h-[650px] relative bg-[#FAF9F6] dark:bg-slate-900 leading-normal rounded-xl overflow-hidden border">
      
      {/* Thread Chat Header bar info */}
      <div className="p-3 bg-white dark:bg-slate-800 border-b border-slate-100 flex items-center justify-between z-10 shrink-0">
        <div className="flex items-center gap-2.5">
          <img 
            src={activeRecipient?.avatar} 
            alt={activeRecipient?.name} 
            className="w-9 h-9 rounded-full object-cover border border-primary-blue"
          />
          <div>
            <h4 className="text-xs font-bold leading-none text-slate-800 dark:text-slate-100">{activeRecipient?.name}</h4>
            <span className="text-[9.5px] text-emerald-500 font-bold block mt-1">● Active Secure Channel</span>
          </div>
        </div>

        {/* Dynamic target changer selection */}
        <select 
          value={activeRecipientId}
          onChange={(e) => setActiveRecipientId(e.target.value)}
          className="p-1 text-[10.5px] bg-slate-50 border border-slate-200 dark:bg-slate-700 dark:border-slate-600 rounded-lg text-slate-700 font-bold"
        >
          {possibleRecipients.map(r => (
            <option key={r.id} value={r.id}>{r.name.split(' ')[0]}</option>
          ))}
        </select>
      </div>

      {/* Safety Notice Flag */}
      <div className="bg-primary-blue/10 border-b p-2 text-[10.5px] text-slate-500 font-medium text-center flex items-center justify-center gap-1">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>In-app messaging is securely encrypted and backed by Nanny Child Care guarantees.</span>
      </div>

      {/* Chat Messages flow scroll box */}
      <div 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FAF9F6] dark:bg-slate-900/40"
      >
        {threadMessages.length === 0 ? (
          <div className="text-center py-10">
            <span className="text-2xl text-slate-300">💬</span>
            <p className="text-xs text-slate-400 font-bold mt-1">Begin standard in-app conversation thread.</p>
            <p className="text-[10px] text-slate-400">Ask about child allergies, timing flexibility or clinical CPR status!</p>
          </div>
        ) : (
          threadMessages.map(msg => {
            const isMe = msg.senderId === currentUser?.id;
            
            return (
              <div 
                key={msg.id}
                className={`flex flex-col max-w-[75%] ${isMe ? 'self-end ml-auto items-end' : 'self-start mr-auto items-start'}`}
              >
                <div 
                  className={`p-3 rounded-2xl text-xs leading-relaxed ${
                    isMe 
                      ? 'bg-primary-blue text-slate-800 rounded-br-none shadow-2xs font-semibold' 
                      : 'bg-white text-slate-700 border border-slate-200/60 rounded-bl-none shadow-2xs'
                  }`}
                >
                  {msg.content}
                </div>
                <span className="text-[9px] text-slate-400 font-semibold mt-1 px-1">
                  {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              </div>
            );
          })
        )}
      </div>

      {/* Messages input bar form footer */}
      <form 
        onSubmit={handleSend}
        className="p-3 bg-white border-t border-slate-100 flex items-center gap-2 shrink-0 z-10"
      >
        <input
          type="text"
          placeholder="Type a safe in-app message..."
          value={typedMessage}
          onChange={(e) => setTypedMessage(e.target.value)}
          className="flex-1 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 focus:outline-none focus:ring-1 focus:ring-primary-blue text-xs text-slate-800"
        />
        <button
          type="submit"
          className="p-2 bg-primary-blue hover:opacity-90 text-slate-800 rounded-xl transition-all shadow-xs flex items-center justify-center shrink-0"
          title="Send message"
        >
          <Send className="w-4 h-4 text-slate-900" />
        </button>
      </form>
    </div>
  );
};
