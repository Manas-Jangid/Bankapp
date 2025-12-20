"use client";

import ChatInput from "./chat/ChatInput";
import ChatMessages from "./chat/ChatMessages";

function ChatPage() {
  return (
    <div className="flex flex-col min-h-screen h-screen bg-background overflow-hidden relative">
      {/* Messages Container */}
      <div className="flex-1 flex flex-col overflow-hidden relative pt-2 sm:pt-4 md:pt-6">
        {/* Messages with proper scrolling */}
        <div
          className="flex-1 
                       overflow-y-auto 
                       overflow-x-hidden
                       scrollbar-thin 
                       scrollbar-thumb-muted 
                       scrollbar-track-background