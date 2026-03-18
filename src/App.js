import { useEffect, useRef, useState } from "react";
import "./App.css";
import caracalImage from "./caracal.png";

const tabs = [
  { id: "hover", label: "1. Hover scale" },
  { id: "color", label: "2. Tranziții culoare" },
  { id: "active", label: "3. Element activ" },
  { id: "scroll", label: "4. Scroll reveal + counter" },
  { id: "assistant", label: "5. Asistent virtual" },
];

const filters = [
  "All",
  "Bogies",
  "Box wagons",
  "Car carriers",
  "Covered wagons",
  "Flat wagons",
  "Hopper wagons",
  "Intermodal wagons",
  "Special wagons",
  "Steel product wagons",
  "Tank wagons",
];

function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        },
        { threshold }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [threshold]);

  return [ref, isVisible];
}

function AnimatedValue({ target, suffix = "", start, duration = 1600 }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) {
      setValue(0);
      return;
    }

    let animationFrame = null;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(target * eased);

      setValue(currentValue);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setValue(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) cancelAnimationFrame(animationFrame);
    };
  }, [start, target, duration]);

  return (
      <span>
      {new Intl.NumberFormat("en-US").format(value)}
        {suffix}
    </span>
  );
}

function HoverDemo() {
  return (
      <div className="demo-center">
        <div className="location-card">
          <div className="location-card__media">
            <img className="location-card__image" src={caracalImage} alt="Caracal facility" />
          </div>

          <div className="location-card__content">
            <div className="location-card__icon">⌂</div>

            <h3>Caracal</h3>
            <p>Romania</p>

            <button className="text-link" type="button">
              More <span>→</span>
            </button>
          </div>
        </div>
      </div>
  );
}

function ColorDemo() {
  return (
      <div className="demo-center demo-stack">
        <button className="cta-button" type="button">
          Learn More About Us
        </button>

        <a href="#demo" className="inline-link" onClick={(e) => e.preventDefault()}>
          Vezi detalii despre companie
        </a>
      </div>
  );
}

function ActiveMenuDemo() {
  const [activeFilter, setActiveFilter] = useState("All");

  return (
      <div className="demo-center">
        <div className="filters-shell">
          <div className="filters-row">
            {filters.map((filter) => (
                <button
                    key={filter}
                    type="button"
                    className={`filter-chip ${activeFilter === filter ? "is-active" : ""}`}
                    onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                </button>
            ))}
          </div>
        </div>
      </div>
  );
}

function RevealBlock({ title, text }) {
  const [ref, isVisible] = useInView(0.28);

  return (
      <section
          ref={ref}
          className={`reveal-block ${isVisible ? "is-visible" : ""}`}
      >
        <h3>{title}</h3>
        <p>{text}</p>
      </section>
  );
}

function StatsDemo() {
  const [activeView, setActiveView] = useState("reveal");
  const [statsRef, statsVisible] = useInView(0.35);

  const stats = [
    { label: "Established", value: 1974 },
    { label: "Employees", value: 2500, suffix: "+" },
    { label: "Countries", value: 15, suffix: "+" },
    { label: "Annual Production", value: 5000, suffix: "+" },
  ];

  return (
      <div className="scroll-demo">
        <div className="scroll-hint">Fă scroll în pagină pentru a vedea apariția secțiunilor.</div>

        <div className="scroll-switch" aria-label="Selecteaza tipul de demonstratie">
          <button
              type="button"
              className={`scroll-switch__option ${activeView === "reveal" ? "is-active" : ""}`}
              onClick={() => setActiveView("reveal")}
          >
            Reveal
          </button>
          <button
              type="button"
              className={`scroll-switch__option ${activeView === "counter" ? "is-active" : ""}`}
              onClick={() => setActiveView("counter")}
          >
            Counter
          </button>
        </div>

        {activeView === "reveal" ? (
            <RevealBlock
                title="Secțiune care apare discret"
                text="Aceasta intră în viewport cu un fade + mică deplasare verticală."
            />
        ) : (
            <section
                ref={statsRef}
                className={`stats-wrapper ${activeView === "counter" || statsVisible ? "is-visible" : ""}`}
            >
              <div className="stats-grid">
                {stats.map((item) => (
                    <div className="stat-card" key={item.label}>
                      <div className="stat-line" />
                      <div>
                        <div className="stat-value">
                          <AnimatedValue
                              target={item.value}
                              suffix={item.suffix || ""}
                              start={activeView === "counter" || statsVisible}
                          />
                        </div>
                        <div className="stat-label">{item.label}</div>
                      </div>
                    </div>
                ))}
              </div>
            </section>
        )}
      </div>
  );
}

function AssistantDemo() {
  const [isOpen, setIsOpen] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [draftMessage, setDraftMessage] = useState("");
  const [conversationStarted, setConversationStarted] = useState(false);
  const [messages, setMessages] = useState([]);
  const chatBodyRef = useRef(null);

  const mainOptions = [
    "1) Despre companie",
    "2) Facilitati de productie",
    "3) Catalog de produse",
    "4) Leasing",
    "5) Servicii",
    "6) Contact",
  ];

  const companyOptions = [
    "1) Greenbrier Europe",
    "2) Greenbrier America",
    "3) Du-ma inapoi la meniul principal",
    "4) Niciuna dintre cele de mai sus",
  ];

  const formatTime = () =>
      new Intl.DateTimeFormat("en-US", {
        hour: "numeric",
        minute: "2-digit",
      }).format(new Date());

  const createBotMessage = (text, options = []) => ({
    id: `${Date.now()}-${Math.random()}`,
    sender: "bot",
    text,
    time: formatTime(),
    options,
  });

  const createUserMessage = (text) => ({
    id: `${Date.now()}-${Math.random()}`,
    sender: "user",
    text,
    time: formatTime(),
  });

  const openAssistant = () => setIsOpen(true);

  const closeAssistant = () => {
    setIsOpen(false);
    setConversationStarted(false);
    setDraftMessage("");
    setMessages([]);
  };

  const startConversation = () => {
    const introMessages = [
      createBotMessage(
          `Buna ziua${firstName.trim() ? `, ${firstName.trim()}` : ""}! Eu sunt robotul de chat de la GREENBRIER! Sunt un asistent virtual! Cu ce va pot ajuta astazi?`
      ),
      createBotMessage("Va rugam sa selectati o categorie din lista de mai jos:", mainOptions),
    ];

    setConversationStarted(true);
    setMessages(introMessages);
  };

  const appendBotReply = (text, options = []) => {
    setMessages((current) => [...current, createBotMessage(text, options)]);
  };

  const handleOptionSelect = (option) => {
    setMessages((current) => [...current, createUserMessage(option)]);

    if (option === "1) Despre companie") {
      appendBotReply("Va rugam sa selectati din urmatoarele optiuni:", companyOptions);
      return;
    }

    if (option === "3) Du-ma inapoi la meniul principal") {
      appendBotReply("Am revenit la meniul principal.", mainOptions);
      return;
    }

    if (option === "1) Greenbrier Europe") {
      appendBotReply(
          "Greenbrier Europe coordoneaza productia si serviciile pentru piata europeana, inclusiv facilitatile din Romania si Polonia."
      );
      return;
    }

    if (option === "2) Greenbrier America") {
      appendBotReply("Greenbrier America acopera operatiunile industriale, leasingul si serviciile pentru piata nord-americana.");
      return;
    }

    if (option === "4) Niciuna dintre cele de mai sus") {
      appendBotReply("Pot continua daca imi scrieti mai jos exact ce informatie cautati.");
      return;
    }

    appendBotReply("Am inregistrat selectia. Pot continua cu detalii suplimentare daca imi scrieti un mesaj.");
  };

  const handleSendMessage = () => {
    const trimmedMessage = draftMessage.trim();
    if (!trimmedMessage) return;

    setMessages((current) => [...current, createUserMessage(trimmedMessage)]);
    setDraftMessage("");
    appendBotReply(`Am primit mesajul: "${trimmedMessage}". In acest demo, asistentul ar continua cu un raspuns contextual sau cu pasi urmatori.`);
  };

  useEffect(() => {
    if (!isOpen || !conversationStarted || !chatBodyRef.current) return;

    chatBodyRef.current.scrollTo({
      top: chatBodyRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [isOpen, conversationStarted, messages]);

  return (
      <div className="assistant-demo">
        <div className="assistant-demo__stage">
          <div className={`assistant-panel ${isOpen ? "is-open" : ""}`}>
            <div className="assistant-panel__header">
              <div>
                <div className="assistant-panel__title">Chat</div>
                <div className="assistant-panel__subtitle">Asistent virtual Greenbrier</div>
              </div>

              <div className="assistant-panel__actions">
                <button
                    type="button"
                    className="assistant-panel__icon-button"
                    aria-label="Minimizeaza panoul"
                    onClick={closeAssistant}
                >
                  <span />
                </button>
                <button
                    type="button"
                    className="assistant-panel__icon-button is-close"
                    aria-label="Inchide panoul"
                    onClick={closeAssistant}
                >
                  <span />
                  <span />
                </button>
              </div>
            </div>

            {!conversationStarted ? (
                <>
                  <div className="assistant-panel__body">
                    <label className="assistant-panel__field">
                      <span>Prenume</span>
                      <input
                          type="text"
                          placeholder="Ex: Andrei"
                          value={firstName}
                          onChange={(event) => setFirstName(event.target.value)}
                      />
                    </label>

                    <div className="assistant-panel__message">
                      Iti pot raspunde rapid la intrebari despre productie, locatii sau contacte.
                    </div>
                  </div>

                  <div className="assistant-panel__footer">
                    <button type="button" className="assistant-panel__cta" onClick={startConversation}>
                      Incepere conversatie
                    </button>
                  </div>
                </>
            ) : (
                <>
                  <div className="assistant-chat__body" ref={chatBodyRef}>
                    <div className="assistant-chat__timestamp">Astazi • {formatTime()}</div>

                    {messages.map((message) => (
                        <div
                            key={message.id}
                            className={`assistant-chat__message assistant-chat__message--${message.sender}`}
                        >
                          {message.sender === "bot" && <div className="assistant-chat__avatar">GC</div>}

                          <div>
                            <div className="assistant-chat__meta">
                              {message.sender === "bot" ? "GREENBRIER Chatbot" : "Tu"} • {message.time}
                            </div>
                            <div className="assistant-chat__bubble">{message.text}</div>

                            {message.options && message.options.length > 0 && (
                                <div className="assistant-chat__options">
                                  {message.options.map((option) => (
                                      <button
                                          key={option}
                                          type="button"
                                          className="assistant-chat__option"
                                          onClick={() => handleOptionSelect(option)}
                                      >
                                        {option}
                                      </button>
                                  ))}
                                </div>
                            )}
                          </div>
                        </div>
                    ))}
                  </div>

                  <div className="assistant-chat__composer">
                    <input
                        type="text"
                        className="assistant-chat__input"
                        placeholder="Tastati mesajul..."
                        value={draftMessage}
                        onChange={(event) => setDraftMessage(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") handleSendMessage();
                        }}
                    />
                    <button type="button" className="assistant-chat__send" onClick={handleSendMessage}>
                      Trimite
                    </button>
                  </div>
                </>
            )}
          </div>

          <button
              type="button"
              className={`assistant-fab ${isOpen ? "is-hidden" : ""}`}
              aria-label="Deschide asistentul virtual"
              onClick={openAssistant}
          >
            <span className="assistant-fab__bubbles">
              <span className="assistant-fab__bubble assistant-fab__bubble--back" />
              <span className="assistant-fab__bubble assistant-fab__bubble--front" />
              <span className="assistant-fab__line assistant-fab__line--front" />
              <span className="assistant-fab__line assistant-fab__line--back" />
            </span>
          </button>
        </div>
      </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("hover");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  return (
      <div className="app-shell">
        <div className="demo-panel">
          <header className="demo-header">
            <h1>Exemple de elemente interactive</h1>
            <p>Fiecare tab evidențiază separat un tip de interacțiune vizuală.</p>
          </header>

          <div className="tabs" role="tablist" aria-label="Demo tabs">
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    className={`tab-button ${activeTab === tab.id ? "is-active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label}
                </button>
            ))}
          </div>

          <main className="tab-content">
            {activeTab === "hover" && <HoverDemo />}
            {activeTab === "color" && <ColorDemo />}
            {activeTab === "active" && <ActiveMenuDemo />}
            {activeTab === "scroll" && <StatsDemo />}
            {activeTab === "assistant" && <AssistantDemo />}
          </main>
        </div>
      </div>
  );
}
