
import { useState } from "react";
import { Link } from "wouter";
import "./SendMessage.css";

interface Message {
  id: string;
  text: string;
  sender: "me" | "other";
  time: string;
}

interface Conversation {
  id: number;
  name: string;
  initials: string;
  department: string;
  color: string;
  messages: Message[];
}

const initialConversations: Conversation[] = [
  {
    id: 1,
    name: "Software Engineering",
    initials: "SE",
    department: "Academic Department",
    color: "#e9ddf7",
    messages: [
      {
        id: "1",
        text: "The project documentation is ready for review.",
        sender: "other",
        time: "10:24 AM",
      },
      {
        id: "2",
        text: "Perfect. I'll review it before our meeting.",
        sender: "me",
        time: "10:26 AM",
      },
      {
        id: "3",
        text: "Sounds good. Thank you!",
        sender: "other",
        time: "10:28 AM",
      },
    ],
  },
  {
    id: 2,
    name: "Office Administration",
    initials: "OA",
    department: "University Services",
    color: "#f9ebce",
    messages: [
      {
        id: "4",
        text: "Thank you for the update.",
        sender: "other",
        time: "9:15 AM",
      },
    ],
  },
  {
    id: 3,
    name: "IT Support",
    initials: "IT",
    department: "Information Technology",
    color: "#dcebe7",
    messages: [
      {
        id: "5",
        text: "Hello! How can we assist you today?",
        sender: "other",
        time: "Yesterday",
      },
    ],
  },
  {
    id: 4,
    name: "University Library",
    initials: "LB",
    department: "Campus Services",
    color: "#e0e7f5",
    messages: [
      {
        id: "6",
        text: "Study rooms are available for reservation.",
        sender: "other",
        time: "Yesterday",
      },
    ],
  },
];

const SendMessage = () => {
  const [conversations, setConversations] =
    useState(initialConversations);

  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [folder, setFolder] = useState("inbox");

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  )!;

  const filteredConversations = conversations.filter(
    (conversation) => {
      const matchesSearch =
        conversation.name.toLowerCase().includes(
          search.toLowerCase()
        );

      const matchesFolder =
        folder === "inbox" ||
        conversation.messages.some(
          (message) => message.sender === "me"
        );

      return matchesSearch && matchesFolder;
    }
  );

  const sendMessage = () => {
    if (!draft.trim()) return;

    const newMessage: Message = {
      id: crypto.randomUUID(),
      text: draft.trim(),
      sender: "me",
      time: new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      }),
    };

    setConversations((previous) =>
      previous.map((conversation) =>
        conversation.id === activeId
          ? {
              ...conversation,
              messages: [
                ...conversation.messages,
                newMessage,
              ],
            }
          : conversation
      )
    );

    setDraft("");
  };

  return (
    <main className="rb-message-page">
      <div className="rb-message-top">
        <div>
          <p className="rb-message-breadcrumb">
            Workspace / Messages
          </p>
          <h1>Messages</h1>
          <p>Connect with your campus community.</p>
        </div>

        <span className="rb-demo-indicator">
          <span /> Demo workspace
        </span>
      </div>

      <div className="rb-message-workspace">
        <aside className="rb-message-sidebar">
          <div className="rb-workspace-brand">
            <div className="rb-workspace-logo">R</div>
            <div>
              <strong>Robobite</strong>
              <small>Campus workspace</small>
            </div>
          </div>

          <div className="rb-sidebar-label">
            WORKSPACE
          </div>

          <button
            type="button"
            className={`rb-folder ${
              folder === "inbox" ? "active" : ""
            }`}
            onClick={() => setFolder("inbox")}
          >
            <span>▤</span> Inbox
          </button>

          <button
            type="button"
            className={`rb-folder ${
              folder === "sent" ? "active" : ""
            }`}
            onClick={() => setFolder("sent")}
          >
            <span>↗</span> Sent
          </button>

          <div className="rb-sidebar-label">
            GENERAL
          </div>

          <Link href="/Home" className="rb-folder">
            <span>⌂</span> Home
          </Link>

          <Link href="/About" className="rb-folder">
            <span>ⓘ</span> About
          </Link>

          <div className="rb-sidebar-footer">
            Minnesota State University
            <small>Mankato</small>
          </div>
        </aside>

        <section className="rb-inbox">
          <div className="rb-inbox-heading">
            <h2>
              {folder === "inbox" ? "Inbox" : "Sent"}
            </h2>
            <span>{filteredConversations.length}</span>
          </div>

          <div className="rb-inbox-search">
            <span>⌕</span>
            <input
              aria-label="Search conversations"
              placeholder="Search messages..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />
          </div>

          <div className="rb-inbox-list">
            {filteredConversations.map((conversation) => {
              const lastMessage =
                conversation.messages[
                  conversation.messages.length - 1
                ];

              return (
                <button
                  type="button"
                  key={conversation.id}
                  className={`rb-inbox-item ${
                    conversation.id === activeId
                      ? "selected"
                      : ""
                  }`}
                  onClick={() => {
                    setActiveId(conversation.id);
                    setDraft("");
                  }}
                >
                  <span
                    className="rb-msg-avatar"
                    style={{
                      background: conversation.color,
                    }}
                  >
                    {conversation.initials}
                  </span>

                  <div className="rb-inbox-details">
                    <strong>{conversation.name}</strong>
                    <p>{lastMessage.text}</p>
                    <small>{lastMessage.time}</small>
                  </div>
                </button>
              );
            })}

            {filteredConversations.length === 0 && (
              <p className="rb-empty-inbox">
                No conversations found.
              </p>
            )}
          </div>
        </section>

        <section className="rb-message-panel">
          <header className="rb-message-panel-heading">
            <span
              className="rb-msg-avatar large"
              style={{
                background: activeConversation.color,
              }}
            >
              {activeConversation.initials}
            </span>

            <div>
              <h2>{activeConversation.name}</h2>
              <p>{activeConversation.department}</p>
            </div>
          </header>

          <div className="rb-message-history">
            <div className="rb-history-date">
              Sample conversation
            </div>

            {activeConversation.messages.map((message) => (
              <div
                key={message.id}
                className={`rb-message-row ${
                  message.sender === "me"
                    ? "own"
                    : "received"
                }`}
              >
                <div className="rb-message-bubble">
                  {message.text}
                </div>
                <small>{message.time}</small>
              </div>
            ))}
          </div>

          <div className="rb-message-composer">
            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
            >
              <input
                aria-label="Message"
                placeholder="Write your message..."
                value={draft}
                onChange={(event) =>
                  setDraft(event.target.value)
                }
              />

              <button
                type="submit"
                disabled={!draft.trim()}
              >
                Send <span>↗</span>
              </button>
            </form>

            <p>
              Demo mode: messages are local and reset
              when the page reloads.
            </p>
          </div>
        </section>
      </div>

      <footer className="rb-message-footer">
        Robobite · Minnesota State University, Mankato
      </footer>
    </main>
  );
};

export default SendMessage;
