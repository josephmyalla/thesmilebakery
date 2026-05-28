import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, X, MessageCircle } from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

const knowledgeBase: Record<string, string> = {
  'hello': 'Hello! 👋 Welcome to Smile Bakery! How can I help you today? You can ask about our menu, location, prices, or place an order.',
  'hi': 'Hi there! 👋 Welcome to Smile Bakery! How can I help you today?',
  'menu': 'Our menu includes:\n🍩 Mandazi (Tsh 500-1000)\n🥙 Chapati (Tsh 1000-2000)\n📦 Samosa (Tsh 500-1500)\n🥒 Bhajia (Tsh 500-1000)\n🍪 Cookies & Pastries (Tsh 300-800)\n🎂 Cakes & Cupcakes (Custom pricing)\n\nAll items are freshly made daily!',
  'location': 'We are located in Mbweni. You can visit us anytime to pick up your favorite snacks! 📍',
  'price': 'Our snacks are very affordable:\n- Mandazi: Tsh 500-1000\n- Chapati: Tsh 1000-2000\n- Samosa: Tsh 500-1500\n- Bhajia: Tsh 500-1000\n- Cookies: Tsh 300-800\n\nBest prices in town! 💰',
  'order': 'Great! You can order by:\n1. Visiting us in Mbweni\n2. Mentioning your order below\n3. We also offer professional catering services!\n\nWhat would you like to order?',
  'about': 'Smile Bakery is your favorite local bakery in Mbweni! We sell a variety of fresh, delicious local snacks at affordable prices. Our customers love us! 😊',
  'service': 'We\'re committed to excellent service. Our team is friendly and professional, and we pride ourselves on quality products. We also offer professional catering services for events!',
  'catering': 'Yes! We offer professional catering services for events. Contact us for custom orders and special arrangements. 🎉',
  'hours': 'We\'re open daily! For specific hours, please visit us in Mbweni or ask about current opening times.',
  'payment': 'We accept cash payments. Please visit us in Mbweni for purchases, or contact us to arrange payment for orders.',
  'mandazi': '🍩 Mandazi - Golden, fluffy fried dough pastry. Price: Tsh 500-1000. Fresh daily!',
  'chapati': '🥙 Chapati - Soft, layered bread perfect for any meal. Price: Tsh 1000-2000.',
  'samosa': '📦 Samosa - Crispy pastry with savory filling. Price: Tsh 500-1500.',
  'bhajia': '🥒 Bhajia - Spiced vegetable fritters, crispy outside. Price: Tsh 500-1000.',
  'cookies': '🍪 Cookies & Pastries - Variety of fresh baked cookies. Price: Tsh 300-800.',
  'cake': '🎂 Cakes & Cupcakes - Custom cakes for your special occasions. Prices vary.',
};

const getBotResponse = (userMessage: string): string => {
  const lowerMessage = userMessage.toLowerCase().trim();
  
  // Check for exact or partial matches
  for (const [key, response] of Object.entries(knowledgeBase)) {
    if (lowerMessage.includes(key)) {
      return response;
    }
  }
  
  // Default response
  return 'Thanks for your message! 😊 I can help with:\n- Menu & Prices\n- Our Location\n- Ordering\n- Catering Services\n- About Smile Bakery\n\nWhat would you like to know?';
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'bot',
      text: 'Hello! 👋 Welcome to Smile Bakery! How can I help you today?',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot response delay
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: getBotResponse(inputValue),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 500);
  };

  return (
    <>
      {/* Chat Button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 bg-orange-500 hover:bg-orange-600 text-white rounded-full p-4 shadow-warm-lg transition-colors duration-300 z-40"
      >
       
       { !isOpen && <MessageCircle className="w-6 h-6" /> }
       { isOpen && <button
                onClick={() => setIsOpen(false)}
                className="text-white hover:bg-warm-700 p-1 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button> }
 

      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-80 max-w-[calc(100vw-2rem)] bg-white rounded-2xl shadow-warm-lg overflow-hidden flex flex-col max-h- z-50
            border border-orange-200
            "
          >
            {/* Header */}
            <div className="bg-linear-to-r from-orange-500 to-orange-600 text-white p-4 flex items-center justify-between">
              <div>
                <h3 className="font-display font-bold text-lg">Smile Bakery</h3>
                <p className="text-xs text-warm-100">Ask anything! 🥖</p>
              </div>
              
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 bg-cream-50 space-y-4">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${
                    message.type === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-xs px-4 py-3 rounded-2xl ${
                      message.type === 'user'
                        ? 'bg-green-400 text-white rounded-br-none'
                        : 'bg-white text-gray-800 border border-cream-200 rounded-bl-none'
                    }`}
                  >
                    <p className="text-sm whitespace-pre-wrap">
                      {message.text}
                    </p>
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="bg-white border border-cream-200 px-4 py-3 rounded-2xl rounded-bl-none">
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-warm-500 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-warm-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-warm-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="border-t border-cream-200 p-4 bg-white">
              <form onSubmit={handleSendMessage} className="flex gap-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 border border-orange-500 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-orange-300 transition-colors"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim()}
                  className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-300 text-white rounded-full p-2 transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
