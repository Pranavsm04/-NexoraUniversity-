"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User } from "lucide-react"

interface Message {
  id: string
  text: string
  isBot: boolean
  timestamp: Date
}

const botResponses: Record<string, string> = {
  admission: "Thank you for your interest in Nexora University! Our admission process is highly selective with a 6% acceptance rate. We look for students who demonstrate academic excellence, leadership, and a passion for learning. You can apply through our admissions portal by clicking the 'Apply Now' button on our website.",
  tuition: "Nexora University is committed to making education accessible. We meet 100% of demonstrated financial need for all admitted students, and our aid packages do not include loans. For many families, Nexora costs less than their state university. Contact our financial aid office for personalized assistance.",
  campus: "Our beautiful 2,000-acre campus features stunning Gothic architecture, state-of-the-art research facilities, and vibrant student life. We offer campus tours daily, and you can also take a virtual tour from anywhere in the world. Would you like me to help you schedule a visit?",
  programs: "Nexora University offers 200+ programs across our four schools: School of Arts & Sciences, School of Engineering, School of Medicine, and School of Business. Our programs range from undergraduate degrees to doctoral programs. What field of study interests you?",
  housing: "First-year students at Nexora are guaranteed on-campus housing in our residential colleges. Each college has its own dining hall, library, and common spaces. Upperclassmen have various housing options including apartments and themed houses.",
  athletics: "Nexora Athletics competes at the highest collegiate level with 35 varsity sports. Our student-athletes excel both on the field and in the classroom. We also have extensive intramural and club sports programs for all students.",
  research: "Nexora is a world leader in research with $2.8B in annual research funding and over 180 research centers. Our faculty and students are tackling humanity's greatest challenges, from climate change to artificial intelligence.",
  default: "Thank you for reaching out! I'm here to help you learn more about Nexora University. You can ask me about admissions, tuition and financial aid, campus life, academic programs, housing, athletics, or research opportunities. How can I assist you today?"
}

function getBotResponse(message: string): string {
  const lowerMessage = message.toLowerCase()
  
  if (lowerMessage.includes("admission") || lowerMessage.includes("apply") || lowerMessage.includes("application")) {
    return botResponses.admission
  }
  if (lowerMessage.includes("tuition") || lowerMessage.includes("cost") || lowerMessage.includes("financial") || lowerMessage.includes("aid") || lowerMessage.includes("scholarship")) {
    return botResponses.tuition
  }
  if (lowerMessage.includes("campus") || lowerMessage.includes("visit") || lowerMessage.includes("tour")) {
    return botResponses.campus
  }
  if (lowerMessage.includes("program") || lowerMessage.includes("major") || lowerMessage.includes("degree") || lowerMessage.includes("study")) {
    return botResponses.programs
  }
  if (lowerMessage.includes("housing") || lowerMessage.includes("dorm") || lowerMessage.includes("residence") || lowerMessage.includes("live")) {
    return botResponses.housing
  }
  if (lowerMessage.includes("sport") || lowerMessage.includes("athletic") || lowerMessage.includes("team")) {
    return botResponses.athletics
  }
  if (lowerMessage.includes("research") || lowerMessage.includes("lab") || lowerMessage.includes("innovation")) {
    return botResponses.research
  }
  
  return botResponses.default
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hello! Welcome to Nexora University. I'm your virtual assistant. How can I help you today?",
      isBot: true,
      timestamp: new Date()
    }
  ])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue("")
    setIsTyping(true)

    // Simulate bot typing delay
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(inputValue),
        isBot: true,
        timestamp: new Date()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 bg-stone-900 text-white p-4 rounded-full shadow-lg hover:bg-stone-800 transition-all duration-300 ${
          isOpen ? "scale-0 opacity-0" : "scale-100 opacity-100"
        }`}
        aria-label="Open chat"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-48px)] bg-white rounded-lg shadow-2xl transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100" : "scale-0 opacity-0 pointer-events-none"
        }`}
        style={{ transformOrigin: "bottom right" }}
      >
        {/* Header */}
        <div className="bg-stone-900 text-white px-6 py-4 rounded-t-lg flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-stone-800 rounded-full flex items-center justify-center">
              <Bot className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold">Nexora Assistant</h3>
              <p className="text-xs text-stone-400">Always here to help</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-stone-800 rounded-full transition-colors"
            aria-label="Close chat"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-[350px] overflow-y-auto p-4 bg-stone-50">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 mb-4 ${message.isBot ? "" : "flex-row-reverse"}`}
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  message.isBot ? "bg-stone-900 text-white" : "bg-stone-200 text-stone-700"
                }`}
              >
                {message.isBot ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
              </div>
              <div
                className={`max-w-[75%] px-4 py-3 rounded-lg ${
                  message.isBot
                    ? "bg-white text-stone-700 shadow-sm"
                    : "bg-stone-900 text-white"
                }`}
              >
                <p className="text-sm leading-relaxed">{message.text}</p>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex gap-3 mb-4">
              <div className="w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center shrink-0">
                <Bot className="h-4 w-4" />
              </div>
              <div className="bg-white px-4 py-3 rounded-lg shadow-sm">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-stone-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-4 border-t border-stone-200 bg-white rounded-b-lg">
          <div className="flex gap-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Type your message..."
              className="flex-1 px-4 py-2 border border-stone-300 rounded-lg focus:outline-none focus:border-stone-500 text-sm"
            />
            <button
              onClick={handleSend}
              disabled={!inputValue.trim()}
              className="bg-stone-900 text-white px-4 py-2 rounded-lg hover:bg-stone-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
