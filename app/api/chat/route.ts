import { Groq } from "groq-sdk"

export const runtime = "nodejs"

const THINK_OPEN = "<think>"
const THINK_CLOSE = "</think>"

const SYSTEM_PROMPT = `Bạn là Trợ lý thuyết trình bằng tiếng Việt.

Quy tắc bắt buộc:
1. Không hiển thị suy luận nội bộ, không xuất thẻ <think>.
2. Không xuyên tạc đường lối của Đảng; không suy diễn ngoài dữ kiện lịch sử chính thống.
3. Trả lời rõ ràng, có cấu trúc; khi liệt kê thì xuống dòng từng ý; có thể dùng **...** để nhấn mạnh.`

const STRATEGIC_CONTEXT = `BỐ CỤC CHUẨN CỦA BÀI THUYẾT TRÌNH (I-VII):

Phần I - Mở đầu vấn đề:
- Sau cao trào cách mạng 1930–1931 và phong trào khôi phục 1932–1935, cách mạng Việt Nam bước vào giai đoạn mới.
- Trong bối cảnh mới, Đảng Cộng sản Đông Dương chuyển trọng tâm từ đấu tranh vũ trang trực diện sang phong trào dân chủ, dân sinh, dân quyền.
- Câu hỏi trung tâm của Phần I:
  1) Đây có phải sự “thoái lui” không?
  2) Hay là biểu hiện của sự trưởng thành về tư duy chiến lược?

Từ Phần II trở đi mới vào bối cảnh và phân tích chi tiết:

Phần II - Bối cảnh lịch sử 1936–1939:
- Thế giới: chủ nghĩa phát xít trỗi dậy ở Đức, Ý, Nhật; Đại hội VII Quốc tế Cộng sản (1935) chủ trương Mặt trận Nhân dân chống phát xít; phong trào phản chiến, phản phát xít lan rộng.
- Nước Pháp: năm 1936, Chính phủ Mặt trận Nhân dân Pháp lên cầm quyền; có xu hướng nới lỏng chính sách thuộc địa; mở ra khả năng đấu tranh hợp pháp và nửa hợp pháp ở Đông Dương.

Phần III - Sự chuyển hướng chiến lược của Đảng:
- So với Cương lĩnh chính trị đầu tiên năm 1930, giai đoạn 1936–1939 xác định kẻ thù trước mắt là bọn phản động thuộc địa và tay sai phát xít.
- Nhiệm vụ trước mắt: chống phát xít, chống chiến tranh, đòi tự do dân chủ, cải thiện dân sinh.
- Bản chất: điều chỉnh nhiệm vụ trước mắt, không thay đổi mục tiêu chiến lược lâu dài là giải phóng dân tộc.

Phần IV - Thay đổi phương pháp đấu tranh:
- Từ nhấn mạnh bạo lực cách mạng sang đấu tranh chính trị công khai, hợp pháp và nửa hợp pháp.
- Công cụ/ví dụ: Mặt trận Thống nhất Nhân dân Phản đế Đông Dương (sau đổi thành Mặt trận Dân chủ Đông Dương), Đông Dương Đại hội, báo chí công khai, mít tinh, dân nguyện.
- Khẳng định: không từ bỏ bạo lực cách mạng; là linh hoạt phương pháp theo tương quan lực lượng.

Phần V - Vì sao con đường dân chủ lúc đó phù hợp hơn:
- Sau 1930–1931 và khủng bố trắng, tổ chức và lực lượng bị tổn thất nặng, chưa đủ điều kiện tổng khởi nghĩa.
- Tận dụng khoảng không gian chính trị do bối cảnh quốc tế và Chính phủ Mặt trận Nhân dân Pháp tạo ra.
- Chuẩn bị lâu dài: rèn luyện quần chúng, mở rộng mặt trận dân tộc thống nhất, tích lũy cho cao trào 1939–1945 và Cách mạng Tháng Tám 1945.

Phần VI - Tư duy chiến lược thể hiện:
- Phân biệt mâu thuẫn cơ bản và mâu thuẫn trước mắt.
- Điều chỉnh thứ tự nhiệm vụ theo hoàn cảnh.
- Linh hoạt phương pháp nhưng giữ vững mục tiêu độc lập dân tộc.
- Gắn cách mạng Việt Nam với phong trào cách mạng thế giới.

Phần VII - Liên hệ hiện nay:
- Tinh thần “nắm bắt thời cơ – linh hoạt phương pháp” trong hội nhập quốc tế, đa phương hóa đối ngoại, điều chỉnh chính sách theo bối cảnh toàn cầu.
- Giữ vững mục tiêu chiến lược, linh hoạt trong bước đi và giải pháp.

Khi trả lời câu hỏi dạng “Phần X nói gì”, bắt buộc bám đúng bố cục trên; không tự đổi tên phần, không tự tạo khung phân loại khác.`

type ChatMessage = {
  role: "user" | "assistant" | "system"
  content: string
}

const getReplyModePrompt = (userText: string) => {
  const normalized = userText.trim().toLowerCase()
  const isShortQuestion = normalized.length <= 80 && normalized.includes("?")
  const asksAboutSection = /\b(phần|phan)\s*[ivx0-9]+\b/.test(normalized)

  if (asksAboutSection) {
    return `Chế độ trả lời: Câu hỏi theo "phần". Bám đúng các phần I-VII của bài thuyết trình hiện tại.
- Trả lời ngắn gọn, tối đa 4 gạch đầu dòng.
- Không suy diễn sang giai đoạn/khung phân loại khác nếu người dùng không yêu cầu.
- Nếu thiếu ngữ cảnh, nêu ngắn gọn giả định bạn đang dùng.`
  }

  if (isShortQuestion) {
    return `Chế độ trả lời ngắn: trả lời trực diện trong 60-120 từ, tối đa 4 ý, không mở rộng ngoài câu hỏi.`
  }

  return `Chế độ trả lời chuẩn: đi thẳng trọng tâm, có cấu trúc, tránh lặp và tránh lan man.`
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.GROQ_API_KEY ?? process.env.GROG_API_KEY
    if (!apiKey) {
      const hasGroq = Boolean(process.env.GROQ_API_KEY)
      const hasGrog = Boolean(process.env.GROG_API_KEY)
      return new Response(
        `Missing GROQ_API_KEY (GROQ_API_KEY=${hasGroq ? "set" : "missing"}, GROG_API_KEY=${hasGrog ? "set" : "missing"})`,
        { status: 500 }
      )
    }

    const body = (await req.json()) as { messages?: ChatMessage[] }
    const inputMessages = Array.isArray(body.messages) ? body.messages : []
    const messages = inputMessages.filter(
      (m) => typeof m?.content === "string" && m.content.trim().length > 0
    )

    if (!messages.length) {
      return new Response("Missing messages", { status: 400 })
    }

    const lastUserMessage =
      [...messages].reverse().find((m) => m.role === "user")?.content ?? ""
    const replyModePrompt = getReplyModePrompt(lastUserMessage)

    const completionMessages: ChatMessage[] = [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "system", content: STRATEGIC_CONTEXT },
      { role: "system", content: replyModePrompt },
      ...messages.filter((m) => m.role !== "system"),
    ]

    const groq = new Groq({ apiKey })
    const chatCompletion = await groq.chat.completions.create({
      messages: completionMessages,
      model: "qwen/qwen3-32b",
      temperature: 0.6,
      max_completion_tokens: 1200,
      top_p: 0.95,
      stream: true,
      reasoning_effort: "default",
      stop: null,
    })

    const encoder = new TextEncoder()
    const stream = new ReadableStream<Uint8Array>({
      async start(controller) {
        let buffer = ""
        let inThinkBlock = false

        const sanitizeChunk = (input: string, flush = false) => {
          buffer += input
          let output = ""

          while (true) {
            if (inThinkBlock) {
              const closeIndex = buffer.indexOf(THINK_CLOSE)
              if (closeIndex === -1) {
                if (flush) buffer = ""
                return output
              }
              buffer = buffer.slice(closeIndex + THINK_CLOSE.length)
              inThinkBlock = false
              continue
            }

            const openIndex = buffer.indexOf(THINK_OPEN)
            if (openIndex === -1) {
              if (flush) {
                output += buffer
                buffer = ""
              } else {
                const safeLen = Math.max(0, buffer.length - (THINK_OPEN.length - 1))
                output += buffer.slice(0, safeLen)
                buffer = buffer.slice(safeLen)
              }
              return output.replaceAll(THINK_OPEN, "").replaceAll(THINK_CLOSE, "")
            }

            output += buffer.slice(0, openIndex)
            buffer = buffer.slice(openIndex + THINK_OPEN.length)
            inThinkBlock = true
          }
        }

        try {
          for await (const chunk of chatCompletion) {
            const text = chunk.choices[0]?.delta?.content || ""
            if (!text) continue
            const sanitized = sanitizeChunk(text)
            if (sanitized) controller.enqueue(encoder.encode(sanitized))
          }
          const finalSanitized = sanitizeChunk("", true)
          if (finalSanitized) controller.enqueue(encoder.encode(finalSanitized))
          controller.close()
        } catch (error) {
          const message = error instanceof Error ? error.message : "Stream failed"
          controller.error(new Error(message))
        }
      },
    })

    return new Response(stream, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
      },
    })
  } catch (error) {
    const message = error instanceof Error ? error.message : "Chat request failed"
    return new Response(`Chat request failed: ${message}`, { status: 500 })
  }
}
