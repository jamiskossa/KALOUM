import { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Minimize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Bonjour ! Je suis l\'assistant virtuel de la Pharmacie Nouvelle d\'Ivry. Comment puis-je vous aider aujourd\'hui ?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickReplies = [
    'Horaires d\'ouverture',
    'Commander en ligne',
    'Prendre rendez-vous',
    'Services disponibles',
  ];

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('horaire') || lowerMessage.includes('ouvert') || lowerMessage.includes('ferme')) {
      return 'Nous sommes ouverts du lundi au samedi de 9h à 19h. Nous sommes fermés le dimanche et les jours fériés.';
    }

    if (lowerMessage.includes('adresse') || lowerMessage.includes('où') || lowerMessage.includes('situe')) {
      return 'Nous sommes situés au 123 Avenue de la République, 94200 Ivry-sur-Seine. Vous pouvez nous contacter au 01 46 72 31 76.';
    }

    if (lowerMessage.includes('commander') || lowerMessage.includes('achat') || lowerMessage.includes('acheter')) {
      return 'Vous pouvez commander vos produits directement sur notre boutique en ligne. Nous proposons la livraison à domicile et le Click & Collect.';
    }

    if (lowerMessage.includes('rendez-vous') || lowerMessage.includes('rdv') || lowerMessage.includes('consultation')) {
      return 'Pour prendre rendez-vous avec nos pharmaciens, vous pouvez nous appeler au 01 46 72 31 76 ou utiliser notre système de prise de rendez-vous en ligne.';
    }

    if (lowerMessage.includes('service') || lowerMessage.includes('propose')) {
      return 'Nous proposons de nombreux services : délivrance d\'ordonnances, conseils pharmaceutiques, tests COVID-19, vaccination, orthopédie, matériel médical, et bien plus encore.';
    }

    if (lowerMessage.includes('livraison') || lowerMessage.includes('expédition')) {
      return 'Livraison gratuite dès 59€ d\'achat. Nous proposons également le Click & Collect pour retirer vos commandes en pharmacie.';
    }

    if (lowerMessage.includes('paiement') || lowerMessage.includes('payer') || lowerMessage.includes('carte')) {
      return 'Nous acceptons les paiements par carte bancaire, espèces et carte vitale. Pour les achats en ligne, nous acceptons les cartes bancaires et PayPal.';
    }

    if (lowerMessage.includes('covid') || lowerMessage.includes('test') || lowerMessage.includes('vaccin')) {
      return 'Nous proposons des tests COVID-19 (PCR et antigéniques) ainsi que la vaccination. Contactez-nous pour prendre rendez-vous.';
    }

    if (lowerMessage.includes('merci') || lowerMessage.includes('ok')) {
      return 'Je vous en prie ! N\'hésitez pas si vous avez d\'autres questions.';
    }

    if (lowerMessage.includes('bonjour') || lowerMessage.includes('salut') || lowerMessage.includes('hello')) {
      return 'Bonjour ! Comment puis-je vous aider aujourd\'hui ?';
    }

    return 'Je suis là pour vous aider ! Pour des questions spécifiques, n\'hésitez pas à nous contacter directement au 01 46 72 31 76 ou via WhatsApp.';
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: generateBotResponse(messageText),
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-24 z-40 bg-gradient-to-r from-pharma-green to-pharma-emerald text-white p-4 rounded-full shadow-2xl hover:shadow-glow-green hover:scale-110 transition-all duration-300 group"
        aria-label="Assistant IA"
      >
        <Bot className="w-6 h-6" />
        <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          Besoin d'aide ? Discutez avec notre assistant
        </span>
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
          1
        </span>
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-24 z-40 bg-white rounded-2xl shadow-2xl transition-all duration-300 ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      } flex flex-col overflow-hidden`}
    >
      <div className="bg-gradient-to-r from-pharma-green to-pharma-emerald text-white p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-full">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">Assistant Pharmacie</h3>
            <p className="text-xs text-white/80">En ligne</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMinimized(!isMinimized)}
            className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
            aria-label={isMinimized ? 'Agrandir' : 'Réduire'}
          >
            <Minimize2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 p-1.5 rounded-lg transition-colors"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[75%] p-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-gradient-to-r from-pharma-green to-pharma-emerald text-white rounded-br-sm'
                      : 'bg-white text-gray-800 shadow-sm rounded-bl-sm'
                  }`}
                >
                  <p className="text-sm whitespace-pre-wrap">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.sender === 'user' ? 'text-white/70' : 'text-gray-500'
                    }`}
                  >
                    {message.timestamp.toLocaleTimeString('fr-FR', {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white p-3 rounded-2xl rounded-bl-sm shadow-sm">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="px-4 py-2 bg-white border-t border-gray-200">
              <p className="text-xs text-gray-500 mb-2">Questions rapides :</p>
              <div className="flex flex-wrap gap-2">
                {quickReplies.map((reply, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(reply)}
                    className="text-xs bg-pharma-green-lighter text-pharma-green-darker px-3 py-1.5 rounded-full hover:bg-pharma-green hover:text-white transition-colors"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 bg-white border-t border-gray-200">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Posez votre question..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-pharma-green text-sm"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputText.trim()}
                className="bg-gradient-to-r from-pharma-green to-pharma-emerald text-white p-2 rounded-full hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300"
                aria-label="Envoyer"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
