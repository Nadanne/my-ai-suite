'use client';
//import { useChat } from 'ai/react';
import { useChat } from '@ai-sdk/react';

export default function Page() {
  const { messages, input, handleInputChange, handleSubmit } = useChat();

  return (
    <div className="flex flex-col w-full max-w-md py-24 mx-auto stretch">
      <h1 className="text-2xl font-bold mb-8 text-center">AI Meal Suite 🥗</h1>
      
      {messages.map(m => (
        <div key={m.id} className="whitespace-pre-wrap mb-4 p-4 rounded-lg bg-gray-100">
          <span className="font-bold">{m.role === 'user' ? 'You: ' : 'AI: '}</span>
          {m.content}
        </div>
      ))}

      <form onSubmit={handleSubmit} className="fixed bottom-0 w-full max-w-md mb-8">
        <input
          className="w-full p-4 border border-gray-300 rounded shadow-xl outline-none focus:ring-2 focus:ring-blue-500"
          value={input}
          placeholder="What should I eat for dinner tonight?"
          onChange={handleInputChange}
        />
      </form>
    </div>
  );
}