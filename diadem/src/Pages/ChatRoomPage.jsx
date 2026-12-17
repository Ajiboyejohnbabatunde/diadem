import { useState, useEffect } from "react";
import ChatSidebar from "../Components/ChatSidebar";
import ChatWindow from "../Components/ChatWindow";
import CallOverlay from "../Components/CallOverlay";
import { socket } from "../Services/api";
import { detectContactLeak, scanImageForContactDetails } from "../Services/contactGuard";

const INITIAL_CHATS = [
  {
    id: "room-1",
    peerId: "vendor-sade",
    peerName: "Sade Adeyemi",
    peerAvatar: "/images/house1.jpg",
    verified: true,
    propertyTitle: "Contemporary 4 Bedroom Semi-Detached Duplex",
    propertyId: 1,
    online: true,
    messages: [
      {
        id: 1,
        senderId: "vendor-sade",
        senderName: "Sade Adeyemi",
        text: "Good day! Welcome to Diadem. Would you like a live video tour of the Lekki Phase 1 duplex?",
        time: "10:14 AM",
      },
    ],
  },
  {
    id: "room-2",
    peerId: "vendor-chinedu",
    peerName: "Chinedu Okafor",
    peerAvatar: "/images/house2.jpg",
    verified: true,
    propertyTitle: "Luxury 5 Bedroom Detached Mansion with BQ",
    propertyId: 2,
    online: false,
    messages: [
      {
        id: 1,
        senderId: "vendor-chinedu",
        senderName: "Chinedu Okafor",
        text: "Hello! The Maitama property has a verified C of O and is ready for inspection.",
        time: "Yesterday",
      },
    ],
  },
];

export default function ChatRoomPage() {
  const currentUser = (() => {
    try {
      return JSON.parse(localStorage.getItem("diadem_user")) || {
        id: "guest-user",
        fullName: "Diadem Buyer",
      };
    } catch {
      return { id: "guest-user", fullName: "Diadem Buyer" };
    }
  })();

  const [chats, setChats] = useState(INITIAL_CHATS);
  const [activeId, setActiveId] = useState("room-1");
  const [mobileShowChat, setMobileShowChat] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [draft, setDraft] = useState("");
  const [securityWarning, setSecurityWarning] = useState("");
  const [scanningImage, setScanningImage] = useState(false);
  const [callType, setCallType] = useState(null);
  const [isCaller, setIsCaller] = useState(false);

  const activeChat = chats.find((c) => c.id === activeId) || chats[0];

  useEffect(() => {
    socket.connect();
    socket.emit("user_online", { userId: currentUser.id, fullName: currentUser.fullName });
    socket.emit("join_room", activeChat.id);

    socket.on("receive_message", (data) => {
      setChats((prev) =>
        prev.map((c) =>
          c.id === data.roomId
            ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    id: Date.now(),
                    senderId: data.senderId,
                    senderName: data.senderName,
                    text: data.text,
                    imageUrl: data.imageUrl || "",
                    time: data.timestamp || "Now",
                  },
                ],
              }
            : c
        )
      );
    });

    socket.on("message_blocked", ({ reason }) => setSecurityWarning(reason));

    socket.on("incoming_call", (data) => {
      if (data.roomId === activeChat.id) {
        setIsCaller(false);
        setCallType(data.callType);
      }
    });

    socket.on("call_ended", () => {
      setCallType(null);
      setIsCaller(false);
    });

    return () => {
      socket.off("receive_message");
      socket.off("message_blocked");
      socket.off("incoming_call");
      socket.off("call_ended");
    };
  }, [activeChat.id, currentUser.id, currentUser.fullName]);

  const handleSendText = (e) => {
    e.preventDefault();
    setSecurityWarning("");
    if (!draft.trim()) return;

    const leakWarning = detectContactLeak(draft);
    if (leakWarning) {
      setSecurityWarning(leakWarning);
      return;
    }

    socket.emit("send_message", {
      roomId: activeChat.id,
      senderId: currentUser.id,
      senderName: currentUser.fullName,
      text: draft.trim(),
    });
    setDraft("");
  };

  const handleSendImage = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    setSecurityWarning("");
    setScanningImage(true);
    const blockedReason = await scanImageForContactDetails(file);
    setScanningImage(false);

    if (blockedReason) {
      setSecurityWarning(blockedReason);
      return;
    }

    socket.emit("send_message", {
      roomId: activeChat.id,
      senderId: currentUser.id,
      senderName: currentUser.fullName,
      text: "Sent a verified photo",
      imageUrl: URL.createObjectURL(file),
    });
  };

  const startCall = (type) => {
    setIsCaller(true);
    setCallType(type);
    socket.emit("call_user", { roomId: activeChat.id, callType: type });
  };

  const endCall = () => {
    setCallType(null);
    setIsCaller(false);
    socket.emit("end_call", activeChat.id);
  };

  return (
    <section className="bg-slate-200/70 min-h-[86vh] py-4 sm:py-6 px-2 sm:px-6">
      <main className="max-w-6xl mx-auto bg-white rounded-3xl border border-slate-200 shadow-lg overflow-hidden grid grid-cols-1 md:grid-cols-12 h-[80vh] min-h-[580px]">
        <ChatSidebar
          currentUser={currentUser}
          chats={chats}
          activeChatId={activeChat.id}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          onSelectChat={(id) => {
            setActiveId(id);
            setMobileShowChat(true);
          }}
          hiddenOnMobile={mobileShowChat}
        />

        <ChatWindow
          activeChat={activeChat}
          currentUserId={currentUser.id}
          draft={draft}
          setDraft={setDraft}
          securityWarning={securityWarning}
          scanningImage={scanningImage}
          onSendText={handleSendText}
          onSendImage={handleSendImage}
          onStartCall={startCall}
          onBackMobile={() => setMobileShowChat(false)}
          visibleOnMobile={mobileShowChat}
        />
      </main>

      <CallOverlay
        callType={callType}
        roomId={activeChat.id}
        isCaller={isCaller}
        contactName={activeChat.peerName}
        propertyTitle={activeChat.propertyTitle}
        onEndCall={endCall}
      />
    </section>
  );
}
