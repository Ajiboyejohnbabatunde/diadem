import { useState, useEffect, useRef } from "react";
import { ShieldCheck, Mic, MicOff, Video, VideoOff, PhoneOff } from "lucide-react";
import { socket } from "../Services/api";

const ICE_SERVERS = {
  iceServers: [{ urls: "stun:https://google.com" }],
};

export default function CallOverlay({
  callType,
  roomId = "room-1",
  isCaller = true,
  contactName,
  propertyTitle,
  onEndCall,
}) {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [statusText, setStatusText] = useState("Initializing media...");

  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const peerRef = useRef(null);
  const localStreamRef = useRef(null);

  useEffect(() => {
    if (!callType) return;
    let active = true;

    async function getSafeMediaStream() {
      try {
        return await navigator.mediaDevices.getUserMedia({
          audio: true,
          video: callType === "video",
        });
      } catch {
        // Fallback if second tab on same PC cannot lock webcam
        try {
          return await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
        } catch {
          return null;
        }
      }
    }

    async function startWebRTC() {
      const stream = await getSafeMediaStream();
      if (!active) {
        stream?.getTracks().forEach((t) => t.stop());
        return;
      }

      if (stream) {
        localStreamRef.current = stream;
        if (localVideoRef.current && callType === "video") {
          localVideoRef.current.srcObject = stream;
        }
      }

      const pc = new RTCPeerConnection(ICE_SERVERS);
      peerRef.current = pc;

      if (stream) {
        stream.getTracks().forEach((track) => pc.addTrack(track, stream));
      } else {
        // Receive-only fallback if no camera/mic hardware is free
        pc.addTransceiver("video", { direction: "recvonly" });
        pc.addTransceiver("audio", { direction: "recvonly" });
      }

      pc.ontrack = (event) => {
        if (remoteVideoRef.current && event.streams[0]) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
        setStatusText("Connected • Live Encrypted Stream");
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit("signal_call", {
            roomId,
            signal: { candidate: event.candidate },
          });
        }
      };

      const sendOffer = async () => {
        if (!peerRef.current) return;
        const offer = await peerRef.current.createOffer();
        await peerRef.current.setLocalDescription(offer);
        socket.emit("signal_call", { roomId, signal: { sdp: offer } });
      };

      socket.on("call_signal", async ({ signal }) => {
        if (!peerRef.current) return;
        if (signal.sdp) {
          await peerRef.current.setRemoteDescription(new RTCSessionDescription(signal.sdp));
          if (signal.sdp.type === "offer") {
            const answer = await peerRef.current.createAnswer();
            await peerRef.current.setLocalDescription(answer);
            socket.emit("signal_call", { roomId, signal: { sdp: answer } });
          }
        } else if (signal.candidate) {
          await peerRef.current.addIceCandidate(new RTCIceCandidate(signal.candidate));
        }
      });

      if (isCaller) {
        setStatusText(`Ringing ${contactName}...`);
        socket.on("receiver_ready", sendOffer);
        await sendOffer();
      } else {
        setStatusText("Connecting to caller...");
        socket.emit("receiver_ready", roomId);
      }
    }

    startWebRTC();

    return () => {
      active = false;
      socket.off("call_signal");
      socket.off("receiver_ready");
      localStreamRef.current?.getTracks().forEach((track) => track.stop());
      peerRef.current?.close();
    };
  }, [callType, roomId, isCaller, contactName]);

  const toggleMute = () => {
    const audioTrack = localStreamRef.current?.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setMuted(!audioTrack.enabled);
    }
  };

  const toggleCamera = () => {
    const videoTrack = localStreamRef.current?.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setCameraOff(!videoTrack.enabled);
    }
  };

  if (!callType) return null;

  return (
    <dialog
      open
      className="fixed inset-0 z-50 w-full h-full bg-black/85 flex items-center justify-center p-4"
    >
      <article className="bg-slate-900 text-white w-full max-w-2xl rounded-3xl p-5 sm:p-6 text-center space-y-4 border border-white/10 shadow-2xl">
        <header className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs text-[#d4a843] font-semibold">
            <ShieldCheck className="w-4 h-4" />
            WebRTC Encrypted {callType === "video" ? "Video" : "Voice"} Call
          </span>
          <small className="text-xs text-emerald-400 font-medium">{statusText}</small>
        </header>

        {callType === "video" ? (
          <section className="relative rounded-2xl overflow-hidden bg-slate-950 h-72 sm:h-96 border border-white/10">
            <video
              ref={remoteVideoRef}
              autoPlay
              playsInline
              className="w-full h-full object-cover"
            />
            <video
              ref={localVideoRef}
              autoPlay
              muted
              playsInline
              className="w-28 sm:w-36 h-24 sm:h-28 object-cover rounded-xl border-2 border-[#d4a843] absolute bottom-3 right-3 bg-slate-800 shadow-lg"
            />
          </section>
        ) : (
          <section className="py-8 space-y-3">
            <audio ref={remoteVideoRef} autoPlay />
            <span className="w-24 h-24 rounded-full bg-[#0d3b2e] text-[#d4a843] text-3xl font-extrabold flex items-center justify-center mx-auto border-2 border-[#d4a843]">
              {contactName.charAt(0)}
            </span>
            <h3 className="text-xl font-bold">{contactName}</h3>
            <p className="text-xs text-slate-300">Discussing: {propertyTitle}</p>
          </section>
        )}

        <nav className="flex items-center justify-center gap-4 pt-1">
          <button
            type="button"
            onClick={toggleMute}
            className="p-3.5 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
          >
            {muted ? <MicOff className="w-5 h-5 text-red-400" /> : <Mic className="w-5 h-5" />}
          </button>

          {callType === "video" && (
            <button
              type="button"
              onClick={toggleCamera}
              className="p-3.5 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer"
            >
              {cameraOff ? <VideoOff className="w-5 h-5 text-red-400" /> : <Video className="w-5 h-5" />}
            </button>
          )}

          <button
            type="button"
            onClick={onEndCall}
            className="px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-sm font-bold flex items-center gap-2 cursor-pointer"
          >
            <PhoneOff className="w-4 h-4" />
            End Call
          </button>
        </nav>
      </article>
    </dialog>
  );
}
