export const FREEMODEL_BASE_URL = "https://freemodel.in/v1";

export type ChatRole = "system" | "user" | "assistant";

export type ChatTurn = {
  role: ChatRole;
  content: string;
};

export type ProviderModel = {
  id: string;
  owned_by?: string;
  object?: string;
  created?: number;
  context_length?: number;
  capabilities?: string[];
};

export type CompletionResult = {
  content: string;
  usage?: {
    prompt_tokens?: number;
    completion_tokens?: number;
    total_tokens?: number;
  };
  raw?: unknown;
};

export const FALLBACK_MODELS: ProviderModel[] = [
  { id: "gpt-6-luna", owned_by: "OpenAI" },
  { id: "deepseek-v4.1-flash-1017", owned_by: "DeepSeek" },
  { id: "glm-5.3-flash", owned_by: "Zhipu AI" },
  { id: "claude-haiku-5.5", owned_by: "Anthropic" },
];

function authHeaders(apiKey: string) {
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${apiKey.trim()}`,
  };
}

function extractText(content: unknown): string {
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object") {
          const maybe = item as { text?: unknown; type?: unknown };
          if (typeof maybe.text === "string") return maybe.text;
          if (maybe.type === "text" && typeof (item as { content?: unknown }).content === "string") {
            return (item as { content: string }).content;
          }
        }
        return "";
      })
      .filter(Boolean)
      .join("\n\n");
  }
  if (content && typeof content === "object" && "text" in content) {
    const text = (content as { text?: unknown }).text;
    if (typeof text === "string") return text;
  }
  return "";
}

export async function fetchFreemodelModels(apiKey: string): Promise<ProviderModel[]> {
  const response = await fetch(`${FREEMODEL_BASE_URL}/models`, {
    method: "GET",
    headers: authHeaders(apiKey),
  });

  if (!response.ok) {
    throw new Error(await readApiError(response));
  }

  const payload = (await response.json()) as { data?: ProviderModel[] };
  const list = Array.isArray(payload.data) ? payload.data : [];

  return list
    .filter((model) => typeof model?.id === "string" && model.id.length > 0)
    .sort((a, b) => a.id.localeCompare(b.id));
}

export async function createFreemodelCompletion(args: {
  apiKey: string;
  model: string;
  messages: ChatTurn[];
  temperature?: number;
  maxTokens?: number;
}): Promise<CompletionResult> {
  const response = await fetch(`${FREEMODEL_BASE_URL}/chat/completions`, {
    method: "POST",
    headers: authHeaders(args.apiKey),
    body: JSON.stringify({
      model: args.model,
      messages: args.messages,
      temperature: args.temperature,
      max_tokens: args.maxTokens,
    }),
  });

  if (!response.ok) {
    throw new Error(await readApiError(response));
  }

  const payload = (await response.json()) as {
    choices?: Array<{
      message?: {
        content?: unknown;
      };
    }>;
    usage?: CompletionResult["usage"];
  };

  const content = extractText(payload.choices?.[0]?.message?.content).trim();

  return {
    content: content || "لم يتم إرجاع نص من النموذج.",
    usage: payload.usage,
    raw: payload,
  };
}

export async function readApiError(response: Response): Promise<string> {
  try {
    const payload = (await response.json()) as {
      error?: { message?: string; type?: string; code?: string };
      message?: string;
    };
    const message = payload.error?.message || payload.message;
    if (message) return message;
  } catch {
    // ignored
  }

  switch (response.status) {
    case 401:
      return "المفتاح غير صحيح أو تم إلغاؤه. تأكد من مفتاح fm_.";
    case 402:
      return "تم استهلاك رصيد أو حدود الخطة الحالية لهذا المفتاح.";
    case 403:
      return "تم رفض الطلب. قد تحتاج لتفعيل الحساب أو التحقق من الصلاحيات.";
    case 404:
      return "اسم النموذج غير موجود. اختر نموذجًا صحيحًا من القائمة.";
    case 429:
      return "تم تجاوز حد الطلبات مؤقتًا. انتظر قليلًا ثم أعد المحاولة.";
    default:
      return `حدث خطأ من الخادم (${response.status}).`;
  }
}
