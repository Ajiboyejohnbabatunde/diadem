import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  Phone,
  Video,
  Send,
  ShieldAlert,
  Lock,
  ImagePlus,
  CheckCheck,
  ArrowLeft,
} from "lucide-react";

export default function ChatWindow({
  activeChat,
  currentUserId,
  draft,
  setDraft,
  securityWarning,
  scanningImage,
  onSendText,
  onSendImage,
  onStartCall,
  onBackMobile,
  visibleOnMobile,
}) {
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeChat.messages]);

  return (
    <section
      className={`${
        visibleOnMobile ? "flex" : "hidden md:flex"
      } md:col-span-8 flex-col justify-between bg-[#efeae2]`}
    >
      {/* WhatsApp Top Bar */}
      <header className="px-4 py-3 bg-[#0d3b2e] text-white flex items-center justify-between gap-2 shadow-sm">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackMobile}
            className="md:hidden p-1.5 rounded-lg bg-white/10"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <span className="relative shrink-0">
            <img
              src={activeChat.peerAvatar}
              alt={activeChat.peerName}
              className="w-10 h-10 rounded-full object-cover border border-white/20"
            />
            <span
              className={`w-2.5 h-2.5 rounded-full border-2 border-[#0d3b2e] absolute bottom-0 right-0 ${
                activeChat.online ? "bg-emerald-400" : "bg-slate-400"
              }`}
            />
          </span>

          <div className="min-w-0">
            <strong className="text-sm font-bold flex items-center gap-1 truncate">
              {activeChat.peerName}
              {activeChat.verified && (
                <BadgeCheck className="w-4 h-4 text-[#d4a843] shrink-0" />
              )}
            </strong>
            <small className="block text-[11px] text-emerald-200 truncate">
              {activeChat.online ? "Online" : "Offline"} • {activeChat.propertyTitle}
            </small>
          </div>
        </div>

        <nav className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onStartCall("voice")}
            title="Voice Call"
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
          >
            <Phone className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onStartCall("video")}
            title="Video Call"
            className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-[#d4a843] cursor-pointer"
          >
            <Video className="w-4 h-4" />
          </button>
          <Link
            to={`/escrow/${activeChat.propertyId}`}
            className="px-3 py-2 rounded-full bg-[#d4a843] text-white text-xs font-bold flex items-center gap-1"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Escrow</span>
          </Link>
        </nav>
      </header>

      {/* Anti-Bypass Security Banner */}
      <p className="bg-amber-50/95 text-amber-950 text-[11px] px-4 py-2 border-b border-amber-200 text-center font-medium">
        ?? Protected Chat: Phone numbers, emails, bank details, and contact screenshots are automatically blocked.
      </p>

      {/* Blocked Message Alert */}
      {securityWarning && (
        <div className="mx-4 mt-3 p-3 rounded-xl bg-red-600 text-white text-xs font-semibold flex items-start gap-2 shadow">
          <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{securityWarning}</span>
        </div>
      )}

      {/* WhatsApp Message Bubbles */}
      <ul className="flex-1 p-4 sm:p-5 space-y-2.5 overflow-y-auto">
        {activeChat.messages.map((msg) => {
          const isMine = msg.senderId === currentUserId;
          return (
            <li
              key={msg.id}
              className={`flex ${isMine ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[78%] sm:max-w-md px-3.5 py-2 rounded-2xl shadow-sm text-sm ${
                  isMine
                    ? "bg-[#d9fdd3] text-slate-900 rounded-tr-none"
                    : "bg-white text-slate-900 rounded-tl-none"
                }`}
              >
                {!isMine && (
                  <strong className="block text-[11px] font-bold text-[#0d3b2e] mb-0.5">
                    {msg.senderName}
                  </strong>
                )}
                {msg.imageUrl && (
                  <img
                    src={msg.imageUrl}
                    alt="Shared attachment"
                    className="rounded-xl max-h-52 object-cover mb-1.5"
                  />
                )}
                <p className="leading-relaxed break-words">{msg.text}</p>
                <span className="flex items-center justify-end gap-1 text-[10px] text-slate-500 mt-1">
                  {msg.time}
                  {isMine && <CheckCheck className="w-3.5 h-3.5 text-sky-600" />}
                </span>
              </div>
            </li>
          );
        })}
        <div ref={bottomRef} />
      </ul>

      {/* WhatsApp Bottom Input Bar */}
      <form
        onSubmit={onSendText}
        className="p-3 bg-[#f0f2f5] border-t border-slate-200 flex items-center gap-2"
      >
        <label
          title="Send Property Photo (Scanned for Contact Details)"
          className="p-2.5 rounded-full bg-white hover:bg-slate-100 border border-slate-300 text-slate-600 cursor-pointer shrink-0"
        >
          <ImagePlus className="w-5 h-5 text-[#0d3b2e]" />
          <input
            type="file"
            accept="image/*"
            disabled={scanningImage}
            onChange={onSendImage}
            className="hidden"
          />
        </label>

        <input
          type="text"
          placeholder={
            scanningImage
              ? "Scanning image for phone/bank details..."
              : "Type a message (no contacts or bank numbers)..."
          }
          disabled={scanningImage}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-full bg-white border border-slate-300 text-sm focus:outline-none focus:border-[#0d3b2e]"
        />

        <button
          type="submit"
          disabled={scanningImage}
          className="p-3 rounded-full bg-[#0d3b2e] hover:bg-[#145240] text-white cursor-pointer shrink-0"
        >
          <Send className="w-4 h-4 text-[#d4a843]" />
        </button>
      </form>
    </section>
  );
}
