import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import axiosClient from "../utils/axiosClient";
import { Send, Loader2, Trash2, RefreshCw } from "lucide-react";

function timeStamp(ts = Date.now()) {
  const d = new Date(ts);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function ChatAi({ problem }) {
  const [messages, setMessages] = useState([
    {
      id: `m-${Date.now()}`,
      role: "model",
      parts: [{ text: "Hi — ask me about the problem and I’ll help." }],
      ts: Date.now(),
    },
  ]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const { register, handleSubmit, reset, formState: { errors } } = useForm();
  const messagesEndRef = useRef(null);
  const inFlightRef = useRef(false);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendToApi = async (outgoingMessages) => {
    setErrorMsg("");
    setLoading(true);
    inFlightRef.current = true;
    try {
      const response = await axiosClient.post("/ai/chat", {
        messages: outgoingMessages,
        title: problem?.title,
        description: problem?.description,
        testCases: problem?.visibleTestCases,
        startCode: problem?.startCode,
      });

      const aiText =
        response?.data?.message ||
        response?.data?.reply ||
        response?.data?.text ||
        response?.data?.choices?.[0]?.message?.content ||
        (typeof response?.data === "string"
          ? response.data
          : JSON.stringify(response?.data));

      setMessages((prev) => [
        ...prev,
        { id: `m-${Date.now()}`, role: "model", parts: [{ text: aiText }], ts: Date.now() },
      ]);
    } catch (err) {
      console.error("API Error:", err);
      setErrorMsg("Unable to reach AI server. Try again.");
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: "model",
          parts: [{ text: "Error from AI Chatbot" }],
          ts: Date.now(),
          error: true,
        },
      ]);
    } finally {
      setLoading(false);
      inFlightRef.current = false;
    }
  };

  const onSubmit = async (data) => {
    if (inFlightRef.current) return;
    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      parts: [{ text: data.message }],
      ts: Date.now(),
    };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    reset();
    await sendToApi(newMessages);
  };

  const handleRetry = async (index) => {
    const lastUserIndex = messages
      .slice(0, index + 1)
      .reverse()
      .findIndex((m) => m.role === "user");
    const upto = lastUserIndex === -1 ? messages.length : index + 1;
    const outgoing = messages.slice(0, upto);
    await sendToApi(outgoing);
  };

  const handleClear = () => {
    setMessages([
      {
        id: `m-${Date.now()}`,
        role: "model",
        parts: [{ text: "Hi — ask me about the problem and I’ll help." }],
        ts: Date.now(),
      },
    ]);
    setErrorMsg("");
  };

  return (
    <div className="flex flex-col h-screen max-h-[80vh] min-h-[520px] border border-slate-700 rounded-md overflow-hidden bg-slate-900 shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-slate-700 bg-slate-800">
        <div>
          <div className="text-sm text-slate-400">Problem Chat</div>
          <div className="font-semibold text-slate-100 truncate max-w-xs">
            {problem?.title || "General AI Assistant"}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleClear}
            className="btn btn-ghost btn-sm text-slate-400 hover:text-white"
            title="Clear conversation"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-900">
        {messages.map((msg, idx) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "model" && (
              <div className="w-8 mr-3 flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                  AI
                </div>
              </div>
            )}

            <div className={`max-w-[75%] ${msg.role === "user" ? "text-right" : "text-left"}`}>
              <div
                className={`inline-block px-4 py-2 rounded-lg ${
                  msg.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-slate-800 text-slate-100 border border-slate-700"
                }`}
              >
                <div className="whitespace-pre-wrap break-words">{msg.parts?.[0]?.text}</div>
              </div>
              <div className="mt-1 text-xs text-slate-500 flex items-center justify-between gap-2">
                <span>{timeStamp(msg.ts)}</span>
                {msg.error && (
                  <button
                    onClick={() => handleRetry(idx)}
                    className="text-xs text-amber-500 hover:underline inline-flex items-center gap-1"
                  >
                    <RefreshCw size={14} /> Retry
                  </button>
                )}
              </div>
            </div>

            {msg.role === "user" && (
              <div className="w-8 ml-3 flex-shrink-0">
                <div className="h-8 w-8 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-semibold">
                  U
                </div>
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex justify-start items-center gap-3">
            <div className="w-8 mr-3">
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs">
                AI
              </div>
            </div>
            <div className="bg-slate-800 px-3 py-2 rounded-lg border border-slate-700 inline-flex items-center gap-2">
              <Loader2 className="animate-spin text-blue-400" size={16} />
              <span className="text-slate-300 text-sm">Thinking…</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Footer / Input */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="border-t border-slate-700 px-4 py-3 bg-slate-800"
      >
        <div className="flex items-center gap-3">
          <input
            aria-label="Message"
            placeholder={loading ? "Waiting for AI…" : "Ask about the problem..."}
            className="input input-bordered flex-1 bg-slate-900 text-slate-100 border-slate-700 placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            {...register("message", { required: true, minLength: 1 })}
            disabled={loading}
          />
          <button
            type="submit"
            className={`btn ${loading ? "btn-disabled bg-slate-700" : "bg-blue-600 hover:bg-blue-500 text-white border-0"}`}
            disabled={!!errors.message || loading}
            title="Send"
          >
            {loading ? <Loader2 className="animate-spin" size={18} /> : <Send size={18} />}
          </button>
        </div>

        {errorMsg && <div className="mt-2 text-sm text-red-500">{errorMsg}</div>}
      </form>
    </div>
  );
}

export default ChatAi;
