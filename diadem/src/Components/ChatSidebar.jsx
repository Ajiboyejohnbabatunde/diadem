import { BadgeCheck, Search } from "lucide-react";

export default function ChatSidebar({
  currentUser,
  chats,
  activeChatId,
  searchTerm,
  setSearchTerm,
  onSelectChat,
  hiddenOnMobile,
}) {
  const filtered = chats.filter(
    (c) =>
      c.peerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.propertyTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <aside
      className={`${
        hiddenOnMobile ? "hidden md:flex" : "flex"
      } md:col-span-4 flex-col border-r border-slate-200 bg-white`}
    >
      {/* Logged-in User Profile Header */}
      <header className="px-4 py-3.5 bg-[#0d3b2e] text-white flex items-center gap-3">
        {currentUser.kyc?.photoUrl ? (
          <img
            src={currentUser.kyc.photoUrl}
            alt={currentUser.fullName}
            className="w-10 h-10 rounded-full object-cover border-2 border-[#d4a843]"
          />
        ) : (
          <span className="w-10 h-10 rounded-full bg-[#d4a843] text-[#0d3b2e] font-extrabold flex items-center justify-center shrink-0">
            {currentUser.fullName?.charAt(0) || "D"}
          </span>
        )}
        <div className="min-w-0">
          <strong className="text-sm font-bold block truncate">
            {currentUser.fullName}
          </strong>
          <span className="text-[11px] text-emerald-300 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
            Online • Diadem Secure Chat
          </span>
        </div>
      </header>

      {/* Search Box */}
      <div className="p-3 border-b border-slate-100 bg-slate-50">
        <label className="relative block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search vendor or property..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#0d3b2e]"
          />
        </label>
      </div>

      {/* Contact List */}
      <ul className="flex-1 overflow-y-auto divide-y divide-slate-100">
        {filtered.map((chat) => {
          const lastMsg = chat.messages[chat.messages.length - 1];
          const active = chat.id === activeChatId;
          return (
            <li key={chat.id}>
              <button
                type="button"
                onClick={() => onSelectChat(chat.id)}
                className={`w-full text-left px-4 py-3.5 flex items-center gap-3 transition cursor-pointer ${
                  active ? "bg-emerald-50/80" : "hover:bg-slate-50"
                }`}
              >
                <span className="relative shrink-0">
                  <img
                    src={chat.peerAvatar}
                    alt={chat.peerName}
                    className="w-12 h-12 rounded-full object-cover border border-slate-200"
                  />
                  <span
                    className={`w-3 h-3 rounded-full border-2 border-white absolute bottom-0 right-0 ${
                      chat.online ? "bg-emerald-500" : "bg-slate-400"
                    }`}
                  />
                </span>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <strong className="text-sm font-bold text-slate-900 truncate flex items-center gap-1">
                      {chat.peerName}
                      {chat.verified && (
                        <BadgeCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                    </strong>
                    <small className="text-[10px] text-slate-400 shrink-0">
                      {lastMsg?.time}
                    </small>
                  </div>
                  <p className="text-xs text-slate-500 truncate mt-0.5">
                    {lastMsg?.text}
                  </p>
                </div>
              </button>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
