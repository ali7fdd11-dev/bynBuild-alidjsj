import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Check, Close, Logo, Menu, Moon, Send, Sun } from "@/components/Icons";
import {
  BotIcon,
  ChatIcon,
  CopyIcon,
  DownloadIcon,
  EyeIcon,
  EyeOffIcon,
  HistoryIcon,
  PersonIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  SettingsIcon,
  SidebarIcon,
  SparklesIcon,
  TrashIcon,
} from "@/components/ChatIcons";
import {
  FALLBACK_MODELS,
  FREEMODEL_BASE_URL,
  createFreemodelCompletion,
  fetchFreemodelModels,
  type ChatTurn,
  type ProviderModel,
} from "@/lib/freemodel";
import { cn } from "@/utils/cn";

type Theme = "dark" | "light";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  createdAt: number;
  pending?: boolean;
  error?: boolean;
  usageText?: string;
};

type Conversation = {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  messages: Message[];
};

const STORAGE = {
  apiKey: "hala-chat-api-key",
  model: "hala-chat-model",
  theme: "hala-chat-theme",
  systemPrompt: "hala-chat-system-prompt",
  conversations: "hala-chat-conversations",
  activeConversationId: "hala-chat-active-id",
  temperature: "hala-chat-temperature",
  maxTokens: "hala-chat-max-tokens",
};

const STARTER_PROMPTS = [
  "اكتب لي خطة محتوى عربية لمدة ٧ أيام لمتجر إلكتروني جديد.",
  "اشرح لي هذا الكود بلغة بسيطة وبنقاط مرتبة.",
  "أنشئ رسالة بريد احترافية للرد على عميل متأخر في الدفع.",
  "اقترح لي أفكار تطبيقات SaaS تناسب السوق الخليجي.",
  "حوّل هذا النص إلى منشور LinkedIn واضح ومقنع.",
  "أنشئ لي برومبت قوي لتوليد واجهة Dashboard حديثة.",
];

const DEFAULT_SYSTEM_PROMPT =
  "أنت مساعد عربي ذكي، منظّم، واضح، وتقدّم إجابات دقيقة ومختصرة عند الحاجة ومفصلة عند الطلب. استخدم تنسيقًا واضحًا وعناوين فرعية عند مناسبة الإجابة.";

function uid(prefix = "id") {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}_${Date.now().toString(36)}`;
}

function loadStored<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveStored<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(key, JSON.stringify(value));
}

function createConversation(title = "محادثة جديدة"): Conversation {
  const now = Date.now();
  return {
    id: uid("chat"),
    title,
    createdAt: now,
    updatedAt: now,
    messages: [],
  };
}

function formatTime(ts: number) {
  return new Intl.DateTimeFormat("ar-SA", {
    hour: "numeric",
    minute: "2-digit",
  }).format(ts);
}

function formatDate(ts: number) {
  return new Intl.DateTimeFormat("ar-SA", {
    month: "short",
    day: "numeric",
  }).format(ts);
}

function summarizeTitle(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "محادثة جديدة";
  return clean.split(" ").slice(0, 5).join(" ");
}

function maskApiKey(value: string) {
  const trimmed = value.trim();
  if (trimmed.length < 12) return trimmed;
  return `${trimmed.slice(0, 6)}••••••••${trimmed.slice(-6)}`;
}

function usageToLabel(usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number }) {
  if (!usage) return undefined;
  const total = usage.total_tokens;
  const prompt = usage.prompt_tokens;
  const completion = usage.completion_tokens;
  const parts = [
    typeof total === "number" ? `الإجمالي ${total.toLocaleString("ar-EG")}` : null,
    typeof prompt === "number" ? `الإدخال ${prompt.toLocaleString("ar-EG")}` : null,
    typeof completion === "number" ? `الإخراج ${completion.toLocaleString("ar-EG")}` : null,
  ].filter(Boolean);
  return parts.join(" • ");
}

function fallbackCopy(text: string) {
  const area = document.createElement("textarea");
  area.value = text;
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.focus();
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    fallbackCopy(text);
  }
}

function MessageContent({ text }: { text: string }) {
  const blocks = text.split(/```/g);
  return (
    <div className="space-y-3 text-[15px] leading-8" dir="auto">
      {blocks.map((block, index) => {
        const isCode = index % 2 === 1;
        if (isCode) {
          const cleaned = block.replace(/^([a-zA-Z0-9#+.-]+)\n/, "");
          return (
            <pre
              key={index}
              className="overflow-x-auto rounded-2xl border border-black/8 bg-ink-950 px-4 py-4 text-sm leading-7 text-ink-100 dark:border-white/10"
            >
              <code>{cleaned}</code>
            </pre>
          );
        }

        return block
          .split(/\n{2,}/)
          .filter(Boolean)
          .map((paragraph, paragraphIndex) => (
            <p key={`${index}-${paragraphIndex}`} className="whitespace-pre-wrap break-words">
              {paragraph}
            </p>
          ));
      })}
    </div>
  );
}

function TypingBubble() {
  return (
    <div className="flex items-center gap-1.5 px-1">
      <span className="typing-dot h-2 w-2 rounded-full bg-ink-400 dark:bg-ink-300" />
      <span className="typing-dot h-2 w-2 rounded-full bg-ink-400 dark:bg-ink-300" />
      <span className="typing-dot h-2 w-2 rounded-full bg-ink-400 dark:bg-ink-300" />
    </div>
  );
}

function AppLogo() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-mint-500 text-white shadow-lg shadow-brand-500/25">
        <Logo className="h-6 w-6" />
      </span>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg font-extrabold text-ink-900 dark:text-white">هلا AI Chat</span>
        <span className="mt-1 text-[11px] font-medium text-ink-400">Freemodel Workspace</span>
      </div>
    </div>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(() => loadStored<Theme>(STORAGE.theme, "dark"));
  const [apiKey, setApiKey] = useState(() => loadStored<string>(STORAGE.apiKey, ""));
  const [apiKeyVisible, setApiKeyVisible] = useState(false);
  const [model, setModel] = useState(() => loadStored<string>(STORAGE.model, FALLBACK_MODELS[0].id));
  const [systemPrompt, setSystemPrompt] = useState(() => loadStored<string>(STORAGE.systemPrompt, DEFAULT_SYSTEM_PROMPT));
  const [temperature, setTemperature] = useState(() => loadStored<number>(STORAGE.temperature, 0.7));
  const [maxTokens, setMaxTokens] = useState(() => loadStored<number>(STORAGE.maxTokens, 1200));
  const [models, setModels] = useState<ProviderModel[]>(FALLBACK_MODELS);
  const [modelsLoading, setModelsLoading] = useState(false);
  const [modelsError, setModelsError] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    const stored = loadStored<Conversation[]>(STORAGE.conversations, []);
    return stored.length ? stored : [createConversation()];
  });
  const [activeConversationId, setActiveConversationId] = useState<string>(() => {
    const current = loadStored<string>(STORAGE.activeConversationId, "");
    return current || "";
  });

  const listRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const exists = conversations.some((item) => item.id === activeConversationId);
    if (!exists && conversations[0]) setActiveConversationId(conversations[0].id);
  }, [activeConversationId, conversations]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    saveStored(STORAGE.theme, theme);
  }, [theme]);

  useEffect(() => saveStored(STORAGE.apiKey, apiKey), [apiKey]);
  useEffect(() => saveStored(STORAGE.model, model), [model]);
  useEffect(() => saveStored(STORAGE.systemPrompt, systemPrompt), [systemPrompt]);
  useEffect(() => saveStored(STORAGE.temperature, temperature), [temperature]);
  useEffect(() => saveStored(STORAGE.maxTokens, maxTokens), [maxTokens]);
  useEffect(() => saveStored(STORAGE.conversations, conversations), [conversations]);
  useEffect(() => saveStored(STORAGE.activeConversationId, activeConversationId), [activeConversationId]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "0px";
    el.style.height = `${Math.min(el.scrollHeight, 220)}px`;
  }, [draft]);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [conversations, activeConversationId, busy]);

  const filteredConversations = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return conversations;
    return conversations.filter((item) => {
      const haystack = `${item.title} ${item.messages.map((m) => m.content).join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [conversations, search]);

  const activeConversation = useMemo(
    () => conversations.find((item) => item.id === activeConversationId) ?? conversations[0],
    [activeConversationId, conversations],
  );

  const currentMessages = activeConversation?.messages ?? [];
  const conversationCount = conversations.length;
  const messageCount = currentMessages.length;

  const mutateConversation = useCallback(
    (conversationId: string, recipe: (conversation: Conversation) => Conversation) => {
      setConversations((prev) => prev.map((item) => (item.id === conversationId ? recipe(item) : item)));
    },
    [],
  );

  const loadModels = useCallback(async () => {
    const key = apiKey.trim();
    if (!key) {
      setModelsError("أدخل مفتاح fm_ أولًا ثم اختبر الاتصال.");
      return;
    }
    setModelsLoading(true);
    setModelsError(null);
    try {
      const list = await fetchFreemodelModels(key);
      if (list.length) {
        setModels(list);
        if (!list.some((item) => item.id === model)) setModel(list[0].id);
        setToast(`تم تحميل ${list.length.toLocaleString("ar-EG")} نموذج`);
      } else {
        setModels(FALLBACK_MODELS);
        setModelsError("تم الاتصال، لكن لم تُرجِع الخدمة قائمة نماذج." );
      }
    } catch (error) {
      setModels(FALLBACK_MODELS);
      setModelsError(error instanceof Error ? error.message : "تعذر تحميل النماذج.");
    } finally {
      setModelsLoading(false);
    }
  }, [apiKey, model]);

  useEffect(() => {
    if (!apiKey.trim()) return;
    void loadModels();
  }, []); // intentionally once on mount

  const handleNewConversation = () => {
    const next = createConversation();
    setConversations((prev) => [next, ...prev]);
    setActiveConversationId(next.id);
    setSidebarOpen(false);
  };

  const handleDeleteConversation = (conversationId: string) => {
    setConversations((prev) => {
      const next = prev.filter((item) => item.id !== conversationId);
      if (!next.length) {
        const fresh = createConversation();
        setActiveConversationId(fresh.id);
        return [fresh];
      }
      if (activeConversationId === conversationId) setActiveConversationId(next[0].id);
      return next;
    });
  };

  const clearCurrentConversation = () => {
    if (!activeConversation) return;
    mutateConversation(activeConversation.id, (conversation) => ({
      ...conversation,
      title: "محادثة جديدة",
      updatedAt: Date.now(),
      messages: [],
    }));
  };

  const exportCurrentConversation = () => {
    if (!activeConversation) return;
    const text = [
      `# ${activeConversation.title}`,
      `النموذج: ${model}`,
      `التاريخ: ${new Date(activeConversation.updatedAt).toLocaleString("ar-SA")}`,
      "",
      ...activeConversation.messages.flatMap((message) => [
        `${message.role === "user" ? "المستخدم" : "المساعد"} — ${formatTime(message.createdAt)}`,
        message.content,
        "",
      ]),
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeConversation.title.replace(/[\\/:*?"<>|]/g, "-") || "hala-chat"}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setToast("تم تصدير المحادثة");
  };

  const handleCopyMessage = async (content: string) => {
    await copyText(content);
    setToast("تم نسخ الرسالة");
  };

  const sendMessage = async (text?: string) => {
    const content = (text ?? draft).trim();
    if (!content || !activeConversation) return;
    if (!apiKey.trim()) {
      setSettingsOpen(true);
      setToast("أضف مفتاح FreeModel أولًا");
      return;
    }

    const userMessage: Message = {
      id: uid("msg"),
      role: "user",
      content,
      createdAt: Date.now(),
    };

    const pendingMessage: Message = {
      id: uid("msg"),
      role: "assistant",
      content: "",
      createdAt: Date.now() + 1,
      pending: true,
    };

    const targetConversationId = activeConversation.id;
    const previousMessages = activeConversation.messages;
    const title = activeConversation.title === "محادثة جديدة" ? summarizeTitle(content) : activeConversation.title;
    const nextMessages = [...previousMessages, userMessage, pendingMessage];

    mutateConversation(targetConversationId, (conversation) => ({
      ...conversation,
      title,
      updatedAt: Date.now(),
      messages: nextMessages,
    }));

    setDraft("");
    setBusy(true);

    const payloadMessages: ChatTurn[] = [
      ...(systemPrompt.trim() ? [{ role: "system" as const, content: systemPrompt.trim() }] : []),
      ...nextMessages
        .filter((message) => !message.pending && !message.error)
        .map((message) => ({ role: message.role, content: message.content })),
    ];

    try {
      const result = await createFreemodelCompletion({
        apiKey: apiKey.trim(),
        model,
        messages: payloadMessages,
        temperature,
        maxTokens,
      });

      mutateConversation(targetConversationId, (conversation) => ({
        ...conversation,
        updatedAt: Date.now(),
        messages: conversation.messages.map((message) =>
          message.id === pendingMessage.id
            ? {
                ...message,
                pending: false,
                content: result.content,
                usageText: usageToLabel(result.usage),
              }
            : message,
        ),
      }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "حدث خطأ غير متوقع أثناء إرسال الرسالة.";
      mutateConversation(targetConversationId, (conversation) => ({
        ...conversation,
        updatedAt: Date.now(),
        messages: conversation.messages.map((item) =>
          item.id === pendingMessage.id
            ? {
                ...item,
                pending: false,
                error: true,
                content: message,
              }
            : item,
        ),
      }));
    } finally {
      setBusy(false);
    }
  };

  const retryLast = async () => {
    if (!activeConversation) return;
    const lastUser = [...activeConversation.messages].reverse().find((message) => message.role === "user");
    if (!lastUser) return;

    mutateConversation(activeConversation.id, (conversation) => ({
      ...conversation,
      messages: conversation.messages.filter((message) => !message.pending),
    }));
    await sendMessage(lastUser.content);
  };

  const emptyState = !currentMessages.length;
  const modelMeta = models.find((item) => item.id === model);

  return (
    <div className="app-shell">
      <div className="pointer-events-none absolute inset-0 surface-grid opacity-35 dark:opacity-20" />
      <div className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-brand-500/25 blur-3xl dark:bg-brand-500/18" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-mint-500/15 blur-3xl" />

      <div className="relative flex min-h-screen">
        {/* mobile overlay */}
        <div
          className={cn(
            "fixed inset-0 z-40 bg-ink-950/50 backdrop-blur-sm transition-opacity lg:hidden",
            sidebarOpen || settingsOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
          )}
          onClick={() => {
            setSidebarOpen(false);
            setSettingsOpen(false);
          }}
        />

        {/* sidebar */}
        <aside
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex w-[88vw] max-w-sm flex-col gap-4 border-l border-black/5 p-4 transition-transform duration-300 lg:static lg:z-auto lg:w-[22rem] lg:max-w-none lg:translate-x-0 lg:border-l-0 lg:border-e lg:p-5",
            sidebarOpen ? "translate-x-0" : "translate-x-full lg:translate-x-0",
          )}
        >
          <div className="glass-panel flex h-full flex-col rounded-[2rem] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <AppLogo />
              <button
                onClick={() => setSidebarOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-black/8 bg-white/65 text-ink-700 lg:hidden dark:border-white/10 dark:bg-white/6 dark:text-white"
                aria-label="إغلاق الشريط الجانبي"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>

            <button
              onClick={handleNewConversation}
              className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-l from-brand-600 to-brand-500 px-5 py-4 text-sm font-bold text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:shadow-brand-500/35"
            >
              <PlusIcon className="h-5 w-5" />
              محادثة جديدة
            </button>

            <div className="relative mt-4">
              <SearchIcon className="pointer-events-none absolute right-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="ابحث في المحادثات..."
                className="soft-input w-full pe-11"
              />
            </div>

            <div className="mt-4 flex items-center justify-between rounded-2xl border border-black/6 bg-white/60 px-4 py-3 text-sm dark:border-white/8 dark:bg-white/[0.03]">
              <div className="flex items-center gap-2 text-ink-500 dark:text-ink-300">
                <HistoryIcon className="h-4.5 w-4.5" />
                <span>الأرشيف</span>
              </div>
              <span className="rounded-full bg-brand-500/10 px-2.5 py-1 text-xs font-bold text-brand-700 dark:text-brand-300">
                {conversationCount.toLocaleString("ar-EG")}
              </span>
            </div>

            <div className="no-scrollbar mt-4 flex-1 overflow-y-auto pe-1">
              <div className="space-y-3">
                {filteredConversations.map((conversation) => {
                  const isActive = conversation.id === activeConversation?.id;
                  const lastMessage = conversation.messages.at(-1);
                  return (
                    <button
                      key={conversation.id}
                      onClick={() => {
                        setActiveConversationId(conversation.id);
                        setSidebarOpen(false);
                      }}
                      className={cn(
                        "sidebar-card group w-full p-4 text-start transition-all",
                        isActive
                          ? "border-brand-400/45 bg-brand-500/10 shadow-md shadow-brand-500/10 dark:bg-brand-500/12"
                          : "hover:border-brand-300/40 hover:bg-white/90 dark:hover:bg-white/[0.06]",
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span
                              className={cn(
                                "grid h-9 w-9 shrink-0 place-items-center rounded-2xl",
                                isActive
                                  ? "bg-brand-500 text-white"
                                  : "bg-ink-900/6 text-ink-500 dark:bg-white/8 dark:text-ink-200",
                              )}
                            >
                              <ChatIcon className="h-4.5 w-4.5" />
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-extrabold text-ink-900 dark:text-white">{conversation.title}</p>
                              <p className="mt-0.5 text-[11px] text-ink-400">{formatDate(conversation.updatedAt)}</p>
                            </div>
                          </div>
                          <p className="mt-3 line-clamp-2 text-xs leading-6 text-ink-500 dark:text-ink-300">
                            {lastMessage?.content || "ابدأ أول رسالة في هذه المحادثة"}
                          </p>
                        </div>
                        <span
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteConversation(conversation.id);
                          }}
                          className="rounded-xl p-2 text-ink-400 opacity-0 transition hover:bg-red-500/10 hover:text-red-500 group-hover:opacity-100"
                          role="button"
                          aria-label="حذف المحادثة"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 rounded-3xl border border-brand-400/20 bg-gradient-to-br from-brand-500/10 to-mint-500/10 p-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/80 text-brand-600 dark:bg-white/10 dark:text-brand-300">
                  <SparklesIcon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-extrabold text-ink-900 dark:text-white">محلي وآمن</p>
                  <p className="mt-0.5 text-xs leading-5 text-ink-500 dark:text-ink-300">
                    إعداداتك ومحادثاتك محفوظة داخل هذا المتصفح فقط.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* main area */}
        <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4 lg:p-5">
          <header className="glass-panel flex items-center justify-between gap-3 rounded-[2rem] px-4 py-3.5 sm:px-5">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="grid h-11 w-11 place-items-center rounded-2xl border border-black/8 bg-white/70 text-ink-700 lg:hidden dark:border-white/10 dark:bg-white/6 dark:text-white"
                aria-label="فتح الشريط الجانبي"
              >
                <Menu className="h-5 w-5" />
              </button>
              <button
                onClick={() => setSidebarOpen((v) => !v)}
                className="hidden h-11 w-11 place-items-center rounded-2xl border border-black/8 bg-white/70 text-ink-700 lg:grid dark:border-white/10 dark:bg-white/6 dark:text-white"
                aria-label="إظهار أو إخفاء الشريط الجانبي"
              >
                <SidebarIcon className="h-5 w-5" />
              </button>
              <div className="min-w-0">
                <h1 className="truncate text-lg font-black text-ink-900 dark:text-white">{activeConversation?.title || "هلا AI Chat"}</h1>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-400">
                  <span className="rounded-full bg-brand-500/10 px-2.5 py-1 font-bold text-brand-700 dark:text-brand-300">
                    {model}
                  </span>
                  {modelMeta?.owned_by && <span>{modelMeta.owned_by}</span>}
                  <span>•</span>
                  <span>{messageCount.toLocaleString("ar-EG")} رسالة</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setTheme((value) => (value === "dark" ? "light" : "dark"))}
                className="grid h-11 w-11 place-items-center rounded-2xl border border-black/8 bg-white/70 text-ink-700 transition-colors hover:text-brand-600 dark:border-white/10 dark:bg-white/6 dark:text-white dark:hover:text-brand-300"
                aria-label="تبديل الثيم"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
              <button
                onClick={() => setSettingsOpen(true)}
                className="flex h-11 items-center gap-2 rounded-2xl border border-black/8 bg-white/70 px-4 text-sm font-bold text-ink-800 transition-colors hover:text-brand-600 dark:border-white/10 dark:bg-white/6 dark:text-white dark:hover:text-brand-300"
              >
                <SettingsIcon className="h-5 w-5" />
                <span className="hidden sm:block">الإعدادات</span>
              </button>
            </div>
          </header>

          <div className="mt-4 flex min-h-0 flex-1 gap-4">
            <section className="glass-panel relative flex min-h-[calc(100vh-10rem)] min-w-0 flex-1 flex-col overflow-hidden rounded-[2rem]">
              {!apiKey.trim() && (
                <div className="border-b border-black/6 bg-brand-500/8 px-4 py-3 text-sm text-brand-800 dark:border-white/8 dark:bg-brand-500/12 dark:text-brand-200 sm:px-6">
                  أضف مفتاح FreeModel من النوع <span className="font-bold mask-key">fm_...</span> من لوحة الإعدادات لبدء الدردشة.
                </div>
              )}

              <div ref={listRef} className="no-scrollbar flex-1 overflow-y-auto px-3 py-4 sm:px-5 sm:py-5">
                {emptyState ? (
                  <div className="mx-auto flex min-h-full w-full max-w-4xl flex-col justify-center gap-8 py-8 sm:py-12">
                    <div className="text-center">
                      <div className="mx-auto grid h-20 w-20 place-items-center rounded-[2rem] bg-gradient-to-br from-brand-500 to-mint-500 text-white shadow-2xl shadow-brand-500/25">
                        <SparklesIcon className="h-9 w-9" />
                      </div>
                      <h2 className="mt-6 text-3xl font-black text-ink-900 sm:text-4xl dark:text-white">منصة دردشة عربية أنيقة</h2>
                      <p className="mx-auto mt-3 max-w-2xl text-base leading-8 text-ink-500 dark:text-ink-300">
                        واجهة جميلة ومنظمة للتحدث مع نماذج الذكاء الاصطناعي عبر FreeModel. فقط ضع مفتاحك، اختر النموذج، وابدأ.
                      </p>
                    </div>

                    <div className="grid gap-4 md:grid-cols-3">
                      {[
                        { title: "سريعة ومنظمة", desc: "شريط جانبي للمحادثات، محفوظات محلية، وواجهة نظيفة على الجوال والكمبيوتر." },
                        { title: "مرنة للنماذج", desc: `تعمل مع ${FREEMODEL_BASE_URL} وتحمّل قائمة النماذج المتاحة لحسابك.` },
                        { title: "إعدادات واضحة", desc: "تحكم في النظام، الحرارة، وعدد التوكنز دون تعقيد." },
                      ].map((feature) => (
                        <div key={feature.title} className="sidebar-card p-5 text-start">
                          <h3 className="text-lg font-extrabold text-ink-900 dark:text-white">{feature.title}</h3>
                          <p className="mt-2 text-sm leading-7 text-ink-500 dark:text-ink-300">{feature.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div>
                      <p className="mb-4 text-sm font-extrabold text-ink-700 dark:text-ink-200">جرّب إحدى الرسائل السريعة</p>
                      <div className="grid gap-3 md:grid-cols-2">
                        {STARTER_PROMPTS.map((prompt) => (
                          <button
                            key={prompt}
                            onClick={() => setDraft(prompt)}
                            className="sidebar-card p-4 text-start text-sm leading-7 text-ink-600 transition-all hover:border-brand-300/50 hover:text-brand-700 dark:text-ink-200 dark:hover:text-brand-300"
                          >
                            {prompt}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mx-auto flex w-full max-w-4xl flex-col gap-5">
                    {currentMessages.map((message) => {
                      const isUser = message.role === "user";
                      return (
                        <div
                          key={message.id}
                          className={cn("message-enter flex gap-3", isUser ? "justify-end" : "justify-start")}
                        >
                          {!isUser && (
                            <div className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-500/20">
                              <BotIcon className="h-5 w-5" />
                            </div>
                          )}

                          <div className={cn("max-w-[90%] sm:max-w-[80%]", isUser && "order-1")}> 
                            <div
                              className={cn(
                                "rounded-[1.6rem] px-4 py-3.5 sm:px-5 sm:py-4",
                                isUser
                                  ? "bg-gradient-to-l from-brand-600 to-brand-500 text-white shadow-xl shadow-brand-500/20"
                                  : message.error
                                    ? "border border-red-300/60 bg-red-50 text-red-800 dark:border-red-500/25 dark:bg-red-500/10 dark:text-red-200"
                                    : "border border-black/6 bg-white/85 text-ink-800 shadow-sm dark:border-white/8 dark:bg-white/[0.05] dark:text-ink-100",
                              )}
                            >
                              {message.pending ? <TypingBubble /> : <MessageContent text={message.content} />}
                            </div>
                            <div
                              className={cn(
                                "mt-2 flex flex-wrap items-center gap-2 text-xs text-ink-400",
                                isUser ? "justify-end" : "justify-start",
                              )}
                            >
                              <span className="inline-flex items-center gap-1">
                                {isUser ? <PersonIcon className="h-3.5 w-3.5" /> : <BotIcon className="h-3.5 w-3.5" />}
                                {isUser ? "أنت" : "المساعد"}
                              </span>
                              <span>•</span>
                              <span>{formatTime(message.createdAt)}</span>
                              {message.usageText && (
                                <>
                                  <span>•</span>
                                  <span>{message.usageText}</span>
                                </>
                              )}
                              {!message.pending && (
                                <>
                                  <span>•</span>
                                  <button
                                    onClick={() => void handleCopyMessage(message.content)}
                                    className="inline-flex items-center gap-1 transition-colors hover:text-brand-600 dark:hover:text-brand-300"
                                  >
                                    <CopyIcon className="h-3.5 w-3.5" />
                                    نسخ
                                  </button>
                                </>
                              )}
                            </div>
                          </div>

                          {isUser && (
                            <div className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-ink-900 text-white shadow-lg shadow-ink-900/12 dark:bg-white dark:text-ink-900">
                              <PersonIcon className="h-5 w-5" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="border-t border-black/6 px-3 py-3 sm:px-5 sm:py-4 dark:border-white/8">
                <div className="mx-auto max-w-4xl">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <button
                      onClick={retryLast}
                      disabled={busy || !currentMessages.some((message) => message.role === "user")}
                      className="inline-flex items-center gap-2 rounded-xl border border-black/8 bg-white/70 px-3 py-2 text-xs font-bold text-ink-700 transition-all hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-white/6 dark:text-ink-200"
                    >
                      <RefreshIcon className="h-4 w-4" />
                      إعادة آخر طلب
                    </button>
                    <button
                      onClick={exportCurrentConversation}
                      disabled={!currentMessages.length}
                      className="inline-flex items-center gap-2 rounded-xl border border-black/8 bg-white/70 px-3 py-2 text-xs font-bold text-ink-700 transition-all hover:text-brand-600 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-white/6 dark:text-ink-200"
                    >
                      <DownloadIcon className="h-4 w-4" />
                      تصدير TXT
                    </button>
                    <button
                      onClick={clearCurrentConversation}
                      disabled={!currentMessages.length}
                      className="inline-flex items-center gap-2 rounded-xl border border-black/8 bg-white/70 px-3 py-2 text-xs font-bold text-ink-700 transition-all hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-white/6 dark:text-ink-200"
                    >
                      <TrashIcon className="h-4 w-4" />
                      مسح الحالي
                    </button>
                  </div>

                  <div className="rounded-[1.75rem] border border-black/8 bg-white/75 p-2 shadow-sm dark:border-white/10 dark:bg-white/[0.04]">
                    <div className="flex items-end gap-2">
                      <textarea
                        ref={textareaRef}
                        rows={1}
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !e.shiftKey) {
                            e.preventDefault();
                            void sendMessage();
                          }
                        }}
                        placeholder="اكتب رسالتك هنا... (Enter للإرسال، Shift+Enter لسطر جديد)"
                        className="max-h-56 min-h-[56px] flex-1 resize-none bg-transparent px-3 py-3 text-[15px] leading-7 text-ink-900 outline-none placeholder:text-ink-400 dark:text-white"
                      />
                      <button
                        onClick={() => setSettingsOpen(true)}
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-black/8 bg-white/70 text-ink-700 transition-colors hover:text-brand-600 sm:hidden dark:border-white/10 dark:bg-white/6 dark:text-ink-200"
                        aria-label="فتح الإعدادات"
                      >
                        <SettingsIcon className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => void sendMessage()}
                        disabled={!draft.trim() || busy}
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-l from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-500/25 transition-all hover:shadow-xl hover:shadow-brand-500/35 disabled:cursor-not-allowed disabled:opacity-45"
                        aria-label="إرسال"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 px-1 text-xs text-ink-400">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-ink-900/5 px-2.5 py-1 dark:bg-white/6">Base URL: {FREEMODEL_BASE_URL}</span>
                      <span className="rounded-full bg-brand-500/10 px-2.5 py-1 text-brand-700 dark:text-brand-300">النموذج: {model}</span>
                    </div>
                    <span>{busy ? "جارٍ انتظار رد النموذج..." : "المحادثات محفوظة محليًا في متصفحك"}</span>
                  </div>
                </div>
              </div>
            </section>

            {/* desktop settings */}
            <aside className="hidden w-[22rem] shrink-0 xl:block">
              <div className="glass-panel h-full rounded-[2rem] p-5">{settingsPane()}</div>
            </aside>
          </div>
        </div>

        {/* mobile/tablet settings drawer */}
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-[92vw] max-w-md border-r border-black/5 p-4 transition-transform duration-300 xl:hidden",
            settingsOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <div className="glass-panel flex h-full flex-col rounded-[2rem] p-4 sm:p-5">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-lg font-black text-ink-900 dark:text-white">الإعدادات</p>
                <p className="mt-1 text-xs text-ink-400">ربط المفتاح والنموذج وخيارات المحادثة</p>
              </div>
              <button
                onClick={() => setSettingsOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-xl border border-black/8 bg-white/70 text-ink-700 dark:border-white/10 dark:bg-white/6 dark:text-white"
                aria-label="إغلاق الإعدادات"
              >
                <Close className="h-5 w-5" />
              </button>
            </div>
            <div className="no-scrollbar flex-1 overflow-y-auto">{settingsPane()}</div>
          </div>
        </div>
      </div>

      {/* toast */}
      <div
        className={cn(
          "pointer-events-none fixed bottom-5 left-1/2 z-[70] -translate-x-1/2 rounded-2xl bg-ink-950 px-4 py-3 text-sm font-bold text-white shadow-2xl shadow-black/20 transition-all dark:bg-white dark:text-ink-900",
          toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
        )}
      >
        {toast || "جاهز"}
      </div>
    </div>
  );

  function settingsPane() {
    return (
      <div className="flex flex-col gap-5">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-500/10 text-brand-600 dark:text-brand-300">
              <SettingsIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-black text-ink-900 dark:text-white">إعدادات الربط</h2>
              <p className="mt-0.5 text-xs text-ink-400">كل شيء يُحفَظ محليًا داخل المتصفح</p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-brand-400/15 bg-gradient-to-br from-brand-500/8 to-mint-500/8 p-4 text-sm leading-7 text-ink-600 dark:text-ink-200">
          لأمانك، هذا التطبيق <span className="font-extrabold">لا يضمّن</span> مفتاح API داخل الكود العام. الصق مفتاحك من نوع
          <span className="mx-1 font-extrabold mask-key">fm_...</span>
          هنا، وسيُستخدم فقط من هذا المتصفح.
        </div>

        <div className="space-y-2">
          <label className="text-sm font-extrabold text-ink-700 dark:text-ink-200">مفتاح FreeModel</label>
          <div className="relative">
            <input
              dir="ltr"
              type={apiKeyVisible ? "text" : "password"}
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="fm_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
              className="soft-input mask-key w-full pe-12"
            />
            <button
              onClick={() => setApiKeyVisible((v) => !v)}
              className="absolute left-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-xl text-ink-400 transition-colors hover:text-brand-600 dark:hover:text-brand-300"
              aria-label={apiKeyVisible ? "إخفاء المفتاح" : "إظهار المفتاح"}
            >
              {apiKeyVisible ? <EyeOffIcon className="h-4.5 w-4.5" /> : <EyeIcon className="h-4.5 w-4.5" />}
            </button>
          </div>
          <div className="flex items-center justify-between gap-3 text-xs text-ink-400">
            <span className="truncate">{apiKey.trim() ? `المحفوظ: ${maskApiKey(apiKey)}` : "لا يوجد مفتاح محفوظ"}</span>
            <button
              onClick={() => {
                setApiKey("");
                setModels(FALLBACK_MODELS);
                setModelsError(null);
              }}
              className="font-bold text-red-500"
            >
              إزالة
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-3xl border border-black/6 bg-white/60 p-4 dark:border-white/8 dark:bg-white/[0.03]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-extrabold text-ink-800 dark:text-white">الاتصال بالنماذج</p>
              <p className="mt-1 text-xs text-ink-400">سيتم جلب النماذج من /models</p>
            </div>
            <button
              onClick={() => void loadModels()}
              disabled={modelsLoading}
              className="inline-flex items-center gap-2 rounded-xl bg-ink-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-white dark:text-ink-900"
            >
              <RefreshIcon className={cn("h-4 w-4", modelsLoading && "animate-spin")} />
              اختبار
            </button>
          </div>
          {modelsError ? (
            <p className="rounded-2xl border border-red-300/40 bg-red-50 px-3 py-2 text-xs leading-6 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-200">
              {modelsError}
            </p>
          ) : (
            <div className="rounded-2xl border border-mint-500/20 bg-mint-500/10 px-3 py-2 text-xs leading-6 text-mint-700 dark:text-mint-300">
              {apiKey.trim() ? "جاهز للاختبار أو الإرسال" : "أدخل المفتاح أولًا"}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-extrabold text-ink-700 dark:text-ink-200">النموذج</label>
          <select value={model} onChange={(e) => setModel(e.target.value)} className="soft-input w-full">
            {models.map((item) => (
              <option key={item.id} value={item.id}>
                {item.id}
              </option>
            ))}
          </select>
          <p className="text-xs leading-6 text-ink-400">يفضّل اختيار نموذج كما يرجع من `/v1/models` بالضبط.</p>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-extrabold text-ink-700 dark:text-ink-200">تعليمات النظام</label>
          <textarea
            rows={5}
            value={systemPrompt}
            onChange={(e) => setSystemPrompt(e.target.value)}
            className="soft-input w-full resize-none leading-7"
            placeholder="اكتب هنا أسلوب المساعد أو دوره..."
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          <div className="space-y-2 rounded-3xl border border-black/6 bg-white/60 p-4 dark:border-white/8 dark:bg-white/[0.03]">
            <div className="flex items-center justify-between text-sm font-extrabold text-ink-800 dark:text-white">
              <span>الحرارة</span>
              <span>{temperature.toFixed(1)}</span>
            </div>
            <input
              type="range"
              min="0"
              max="1.5"
              step="0.1"
              value={temperature}
              onChange={(e) => setTemperature(Number(e.target.value))}
              className="w-full accent-brand-500"
            />
            <p className="text-xs leading-6 text-ink-400">قيم أقل = ردود أكثر ثباتًا، أعلى = إبداع أكثر.</p>
          </div>

          <div className="space-y-2 rounded-3xl border border-black/6 bg-white/60 p-4 dark:border-white/8 dark:bg-white/[0.03]">
            <label className="flex items-center justify-between text-sm font-extrabold text-ink-800 dark:text-white">
              <span>max tokens</span>
              <span>{maxTokens.toLocaleString("ar-EG")}</span>
            </label>
            <input
              type="range"
              min="256"
              max="4096"
              step="64"
              value={maxTokens}
              onChange={(e) => setMaxTokens(Number(e.target.value))}
              className="w-full accent-brand-500"
            />
            <p className="text-xs leading-6 text-ink-400">ارفعه للمهام الطويلة أو الشرح المفصل.</p>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
          <div className="rounded-3xl border border-black/6 bg-white/60 p-4 dark:border-white/8 dark:bg-white/[0.03]">
            <p className="text-xs text-ink-400">المفتاح الحالي</p>
            <p className="mt-1 text-sm font-extrabold text-ink-800 dark:text-white">{apiKey.trim() ? maskApiKey(apiKey) : "غير مضبوط"}</p>
          </div>
          <div className="rounded-3xl border border-black/6 bg-white/60 p-4 dark:border-white/8 dark:bg-white/[0.03]">
            <p className="text-xs text-ink-400">عدد النماذج المعروضة</p>
            <p className="mt-1 text-sm font-extrabold text-ink-800 dark:text-white">{models.length.toLocaleString("ar-EG")}</p>
          </div>
        </div>

        <div className="rounded-3xl border border-black/6 bg-white/60 p-4 dark:border-white/8 dark:bg-white/[0.03]">
          <p className="text-sm font-extrabold text-ink-800 dark:text-white">نصائح سريعة</p>
          <ul className="mt-3 space-y-2 text-sm leading-7 text-ink-500 dark:text-ink-300">
            <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-mint-500" />استخدم مفتاحًا يبدأ بـ fm_ وصالحًا للـ inference.</li>
            <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-mint-500" />إذا ظهر خطأ 404 فاسم النموذج غير صحيح أو غير متاح لحسابك.</li>
            <li className="flex gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-mint-500" />إذا ظهر 429 فانتظر قليلًا لتجاوز حد الطلبات في الدقيقة.</li>
          </ul>
        </div>
      </div>
    );
  }
}
