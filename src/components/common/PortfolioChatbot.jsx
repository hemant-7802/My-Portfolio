import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  ExternalLink,
  MessageSquare,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  PROFILE,
  PROJECTS,
  RESUME_DATA,
  STUDENT_PERFORMANCE_ANALYZER,
} from '../../data/portfolioData';
import { useTheme } from '../../hooks/useTheme';
import './PortfolioChatbot.scss';

const QUICK_PROMPTS = [
  { label: 'About Hemant', query: 'Tell me about Hemant' },
  { label: 'SPA Project', query: 'Tell me about Student Performance Analyzer' },
  { label: 'Chat App', query: 'Tell me about Real-Time Chat App' },
  { label: 'Skills & MCA', query: 'What are his skills and education?' },
  { label: 'Contact', query: 'How can I contact Hemant?' },
];

const INITIAL_MESSAGES = [
  {
    id: 'welcome',
    role: 'bot',
    text: `Hi! I'm Hemant's AI Guide. Ask me about his MCA (AI & Data Science), Student Performance Analyzer, Real-Time Chat App, skills, or contact details — or ask me to switch Dark/Light mode!`,
  },
];

/**
 * Frontend-only Portfolio AI Assistant powered by portfolioData.js,
 * supporting quick prompts, live links, route navigation, and theme commands.
 */
export default function PortfolioChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const feedRef = useRef(null);
  const replyTimerRef = useRef(null);

  const navigate = useNavigate();
  const { setTheme } = useTheme();

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => clearTimeout(replyTimerRef.current);
  }, []);

  const buildReply = (rawQuery) => {
    const q = rawQuery.toLowerCase();

    if (q.includes('light mode') || q.includes('light theme')) {
      setTheme('light');
      return { text: 'Switched your portfolio view to Light Mode!' };
    }

    if (q.includes('dark mode') || q.includes('dark theme')) {
      setTheme('dark');
      return { text: 'Switched your portfolio view back to Dark Mode!' };
    }

    if (
      q.includes('spa') ||
      q.includes('student') ||
      q.includes('analyzer') ||
      q.includes('performance')
    ) {
      return {
        text: `${STUDENT_PERFORMANCE_ANALYZER.title}: ${STUDENT_PERFORMANCE_ANALYZER.description}`,
        externalLink: {
          label: 'Open Live Streamlit App',
          href: STUDENT_PERFORMANCE_ANALYZER.liveUrl,
        },
        routeLink: { label: 'View QR & Details', to: '/projects' },
      };
    }

    if (q.includes('chat') || q.includes('render')) {
      const chatApp = PROJECTS.find((p) => p.id === 'real-time-chat-app');
      return {
        text: chatApp
          ? `${chatApp.title}: ${chatApp.description}`
          : 'Real-Time Chat App is Hemant’s live messaging web app deployed on Render.',
        externalLink: {
          label: 'Open Live Chat App',
          href: chatApp?.liveUrl || 'https://chat-app-1hk0.onrender.com',
        },
      };
    }

    if (q.includes('easy') || q.includes('event')) {
      const easyEvents = PROJECTS.find((p) => p.id === 'easy-events');
      return {
        text: easyEvents
          ? `${easyEvents.title}: ${easyEvents.description}`
          : 'EasyEvents is a collaborative React + Vite event and wedding planning hub deployed on Render.',
        externalLink: {
          label: 'Open EasyEvents Live',
          href: easyEvents?.liveUrl || 'https://easyevents.onrender.com/',
        },
      };
    }

    if (q.includes('project')) {
      return {
        text: 'Hemant has three live builds: Student Performance Analyzer (Streamlit), Real-Time Chat App (Render), and EasyEvents (Render).',
        routeLink: { label: 'Go to Projects Page', to: '/projects' },
      };
    }

    if (
      q.includes('skill') ||
      q.includes('tech') ||
      q.includes('stack') ||
      q.includes('learn')
    ) {
      return {
        text: 'Web & Backend: React (Vite), JavaScript ES6+, SCSS, Framer Motion, Node.js, MongoDB & GitHub. Currently Learning: Machine Learning, Data Analysis & EDA, Statistical Modeling, and Data Visualization.',
        routeLink: { label: 'Explore Skills Page', to: '/skills' },
      };
    }

    if (
      q.includes('edu') ||
      q.includes('mca') ||
      q.includes('resume') ||
      q.includes('college') ||
      q.includes('university')
    ) {
      const mca = RESUME_DATA.education[0];
      return {
        text: `Hemant is pursuing ${mca.degree} (${mca.period}) at ${mca.institution}, following B.Sc. & Edu. at Rajasthan University (67.16%), Senior Secondary (89.20%), RS-CIT (80.00%), and Secondary (88.50%).`,
        routeLink: { label: 'Open Printable Resume', to: '/resume' },
      };
    }

    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('hire') ||
      q.includes('phone') ||
      q.includes('linkedin') ||
      q.includes('github')
    ) {
      return {
        text: `Reach Hemant in ${PROFILE.location} — Email: ${PROFILE.contactFormEmail} | Phone: ${PROFILE.phone}.`,
        externalLink: { label: 'GitHub Profile', href: PROFILE.github },
        routeLink: { label: 'Open Contact Form', to: '/contact' },
      };
    }

    if (
      q.includes('about') ||
      q.includes('hemant') ||
      q.includes('who') ||
      q.includes('hi') ||
      q.includes('hello')
    ) {
      return {
        text: `${PROFILE.name} is pursuing ${PROFILE.degreeLabel} in ${PROFILE.location}, focused on building analytical tools and clean React + SCSS interfaces.`,
        routeLink: { label: 'Read About Page', to: '/about' },
      };
    }

    return {
      text: 'I can tell you about Hemant’s MCA & Education, Student Performance Analyzer, Real-Time Chat App, Skills, or Contact info — or say "light mode" / "dark mode" to switch themes!',
    };
  };

  const sendMessage = (rawText) => {
    const clean = rawText.trim();
    if (!clean || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsTyping(true);

    const reply = buildReply(clean);
    replyTimerRef.current = setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          role: 'bot',
          ...reply,
        },
      ]);
    }, 450);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputValue);
    setInputValue('');
  };

  return (
    <>
      <button
        type="button"
        className="chatbot-fab"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label="Toggle Hemant AI Assistant"
      >
        {isOpen ? (
          <>
            <X size={17} />
            <span>Close AI</span>
          </>
        ) : (
          <>
            <span className="chatbot-fab__dot" aria-hidden="true" />
            <Sparkles size={16} />
            <span>Ask Hemant AI</span>
          </>
        )}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.aside
            className="chatbot-drawer"
            aria-label="Hemant AI Portfolio Assistant"
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.94 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="chatbot-drawer__header">
              <div className="chatbot-drawer__identity">
                <div className="chatbot-drawer__avatar">
                  <Bot size={18} />
                </div>
                <div>
                  <div className="chatbot-drawer__title">Hemant AI Guide</div>
                  <div className="chatbot-drawer__status">
                    ● Online • Portfolio Assistant
                  </div>
                </div>
              </div>

              <button
                type="button"
                className="chatbot-drawer__close"
                onClick={() => setIsOpen(false)}
                aria-label="Close AI chat"
              >
                <X size={15} />
              </button>
            </div>

            <div className="chatbot-drawer__messages" ref={feedRef}>
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`chatbot-drawer__bubble chatbot-drawer__bubble--${msg.role}`}
                >
                  <p>{msg.text}</p>

                  {msg.externalLink && (
                    <div>
                      <a
                        href={msg.externalLink.href}
                        target="_blank"
                        rel="noreferrer"
                        className="chatbot-drawer__action-link"
                      >
                        <span>{msg.externalLink.label}</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  )}

                  {msg.routeLink && (
                    <div>
                      <button
                        type="button"
                        className="chatbot-drawer__action-link"
                        onClick={() => {
                          navigate(msg.routeLink.to);
                          setIsOpen(false);
                        }}
                      >
                        <span>{msg.routeLink.label}</span>
                        <ArrowRight size={12} />
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="chatbot-drawer__typing" aria-label="AI is typing">
                  <span />
                  <span />
                  <span />
                </div>
              )}
            </div>

            <div
              className="chatbot-drawer__chips"
              aria-label="Quick question suggestions"
            >
              {QUICK_PROMPTS.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  className="chatbot-drawer__chip"
                  onClick={() => sendMessage(item.query)}
                >
                  <MessageSquare
                    size={11}
                    style={{ display: 'inline', marginRight: '0.28rem' }}
                  />
                  {item.label}
                </button>
              ))}
            </div>

            <form className="chatbot-drawer__form" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Ask anything about Hemant..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                aria-label="Ask Hemant AI"
              />
              <button
                type="submit"
                className="chatbot-drawer__send"
                aria-label="Send question"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
