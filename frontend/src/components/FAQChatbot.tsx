import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface FAQ {
  keywords: string[];
  question: string;
  answer: string;
}

const faqs: FAQ[] = [
  {
    keywords: ['price', 'cost', 'charge', 'expensive', 'rate', 'fee'],
    question: 'What are your pricing rates?',
    answer: 'Our pricing varies by service type and property size. Residential pest control starts from ₹999, waterproofing from ₹2,499, and cleaning services from ₹799. For accurate pricing, please book a free inspection or view our Services page.'
  },
  {
    keywords: ['safe', 'chemical', 'eco', 'friendly', 'toxic', 'harmful', 'pet', 'children'],
    question: 'Are your chemicals safe?',
    answer: 'Yes! We use only eco-friendly, non-toxic chemicals that are safe for children and pets. All our products are approved by regulatory authorities and our technicians follow strict safety protocols.'
  },
  {
    keywords: ['how long', 'duration', 'time', 'take', 'complete'],
    question: 'How long does a service take?',
    answer: 'Service duration varies: Pest control takes 1-2 hours, waterproofing 2-4 hours, and cleaning services 2-3 hours. Our team works efficiently to minimize disruption to your schedule.'
  },
  {
    keywords: ['warranty', 'guarantee', 'refund', 'money back'],
    question: 'Do you offer warranty?',
    answer: 'Yes! We offer up to 1-year warranty on pest control services and 5-year warranty on waterproofing work. If issues persist, we provide free re-service. 100% satisfaction guaranteed!'
  },
  {
    keywords: ['book', 'appointment', 'schedule', 'availability'],
    question: 'How do I book a service?',
    answer: 'Booking is easy! Click "Book Now" on our homepage, select your service, fill in your details, choose a convenient date & time, and confirm. You can also call us at +91-8003032800.'
  },
  {
    keywords: ['emergency', 'urgent', 'immediate', 'today', 'asap'],
    question: 'Do you offer emergency services?',
    answer: 'Yes! We offer same-day emergency services for urgent pest infestations. Please call us at +91-8003032800 for immediate assistance. Additional charges may apply for emergency calls.'
  },
  {
    keywords: ['area', 'location', 'serve', 'city', 'coverage'],
    question: 'What areas do you serve?',
    answer: 'We currently serve Hyderabad and surrounding areas within 50km radius. We cover all major localities including Gachibowli, Madhapur, Hitech City, Banjara Hills, and more.'
  },
  {
    keywords: ['payment', 'pay', 'cash', 'card', 'upi', 'cod'],
    question: 'What payment methods do you accept?',
    answer: 'We accept multiple payment methods: Cash on Delivery (COD), Credit/Debit Cards, UPI, Net Banking, and digital wallets. Pay online for instant booking or pay after service completion.'
  },
  {
    keywords: ['preparation', 'prepare', 'ready', 'before service'],
    question: 'How should I prepare for service?',
    answer: 'For pest control: Remove food items and cover electronics. For waterproofing: Clear the area. For cleaning: Remove valuables. Our team will guide you before the service.'
  },
  {
    keywords: ['cancel', 'reschedule', 'change', 'postpone'],
    question: 'Can I reschedule or cancel?',
    answer: 'Yes! You can reschedule or cancel up to 6 hours before the scheduled time without any charges. Contact us at +91-8003032800 or through your bookings page.'
  }
];

const FAQChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "👋 Hi! I'm your PestnFix assistant. Ask me anything about our services!",
      isUser: false,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');

  const findAnswer = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Find matching FAQ
    for (const faq of faqs) {
      if (faq.keywords.some(keyword => lowerMessage.includes(keyword))) {
        return faq.answer;
      }
    }

    // Default response if no match
    return "I'm not sure about that, but our team would love to help! You can:\n• Call us at +91-8003032800\n• Email: pestnfix@gmail.com\n• Or book a free consultation on our Services page.";
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      isUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate bot thinking
    setTimeout(() => {
      const botResponse: Message = {
        id: messages.length + 2,
        text: findAnswer(inputValue),
        isUser: false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
    }, 500);

    setInputValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickQuestions = [
    'What are your prices?',
    'Are chemicals safe?',
    'How to book service?',
    'Do you offer warranty?'
  ];

  const handleQuickQuestion = (question: string) => {
    setInputValue(question);
    setTimeout(() => handleSend(), 100);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-4 left-4 z-40 w-14 h-14 bg-secondary text-white rounded-full shadow-hover flex items-center justify-center hover:scale-110 transition-transform animate-bounce"
          aria-label="Open chat"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-4 left-4 right-4 md:right-auto z-50 w-full md:max-w-md animate-fade-in">
          <Card className="shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-secondary text-white p-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold">PestnFix Assistant</h3>
                  <p className="text-xs opacity-90">Usually replies instantly</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 hover:bg-white/20 rounded-full transition-colors"
                aria-label="Close chat"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Messages */}
            <ScrollArea className="h-96 p-4 bg-muted/20">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[80%] rounded-lg p-3 ${
                        message.isUser
                          ? 'bg-secondary text-white'
                          : 'bg-white border border-border'
                      }`}
                    >
                      <p className="text-sm whitespace-pre-line">{message.text}</p>
                      <p className={`text-xs mt-1 ${
                        message.isUser ? 'text-white/70' : 'text-muted-foreground'
                      }`}>
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}

                {/* Quick Questions */}
                {messages.length === 1 && (
                  <div className="space-y-2 mt-4">
                    <p className="text-xs text-muted-foreground">Quick questions:</p>
                    <div className="flex flex-wrap gap-2">
                      {quickQuestions.map((question, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleQuickQuestion(question)}
                          className="text-xs px-3 py-1.5 bg-white border border-secondary/30 rounded-full hover:bg-secondary/10 transition-colors"
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </ScrollArea>

            {/* Input */}
            <div className="p-4 border-t border-border bg-white">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1"
                />
                <Button
                  onClick={handleSend}
                  variant="secondary"
                  size="icon"
                  disabled={!inputValue.trim()}
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Need live support? Call +91-8003032800
              </p>
            </div>
          </Card>
        </div>
      )}
    </>
  );
};

export default FAQChatbot;

