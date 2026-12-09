"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import type { AskRef, AskResponse } from "@/lib/ask";
import { NOT_FOUND } from "@/lib/disclaimer";

import { FinLensMark } from "../Logo";
import { SampleBadge } from "../SampleBadge";
import { sourceRef } from "@/lib/sources";

import { SourceChip } from "./ui";

type FundOption = { code: string; nameTh: string; isSample: boolean };
type Msg = { id: number; role: "user" | "bot"; text: string; refs?: AskRef[]; assumptions?: string[]; note?: string; kind?: AskResponse["kind"]; /** funds the answer is about: its "see the fund" links */ codes?: string[] };

/** Quick questions about the fund being viewed (brief 05); "เปรียบเทียบกองทุน" opens the compare page instead. */
const QUICK: { label: string; question: string }[] = [
  { label: "ค่าใช้จ่าย", question: "ค่าใช้จ่ายกองทุนนี้เท่าไร?" },
  { label: "ความเสี่ยง", question: "กองทุนนี้มีความเสี่ยงอะไรบ้าง?" },
  { label: "ข่าวล่าสุด", question: "ข่าวล่าสุดของกองทุนนี้มีอะไรบ้าง?" },
];

/**
 * A fund handed over by a link (the fund page's "ask about this fund"): shown as a chip the person
 * can take away. Without one, the question itself says which funds or topics it is about.
 */
function ContextChips({ funds, codes, onRemove }: { funds: FundOption[]; codes: string[]; onRemove: (code: string) => void }) {
  const byCode = new Map(funds.map((f) => [f.code, f]));
  if (codes.length === 0) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-[14px] text-ink-muted">กำลังดูข้อมูล</span>
      {codes.map((code) => {
        const f = byCode.get(code);
        if (!f) return null;
        return (
          <span key={code} className="inline-flex min-h-[44px] max-w-full items-center gap-1 rounded-full border border-line bg-surface py-0.5 pl-3.5 pr-1 text-[14px] font-semibold text-ink">
            <span className="min-w-0 truncate" title={`${f.nameTh} (${f.code})`}>
              {f.nameTh}
            </span>
            <button
              type="button"
              onClick={() => onRemove(code)}
              aria-label={`ไม่ถามเรื่อง ${f.nameTh}`}
              className="flex h-7 w-7 items-center justify-center rounded-full text-[16px] leading-none text-ink-muted hover:bg-surface hover:text-ink"
            >
              ×
            </button>
          </span>
        );
      })}
    </div>
  );
}

/** Answer status: cites the documents, or says the documents don't have it. Refusals and general knowledge get none. */
function answerStatus(m: Msg): "cited" | "not_found" | null {
  if (m.role !== "bot" || (m.kind !== "ai" && m.kind !== "money")) return null;
  if (m.refs && m.refs.length > 0) return "cited";
  return m.text.includes(NOT_FOUND) ? "not_found" : null;
}

export function ChatClient({
  funds,
  initialCodes,
  initialInput = "",
  questions,
  aiReady,
}: {
  funds: FundOption[];
  initialCodes: string[];
  initialInput?: string;
  questions: string[];
  aiReady: boolean;
}) {
  const [codes, setCodes] = useState<string[]>(initialCodes);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState(initialInput);
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, busy]);

  function remove(code: string) {
    setCodes((cur) => cur.filter((c) => c !== code));
  }

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    setInput("");
    setMessages((m) => [...m, { id: nextId.current++, role: "user", text: q }]);
    setBusy(true);
    let res: AskResponse;
    try {
      const r = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ fundCodes: codes, question: q }) });
      res = (await r.json()) as AskResponse;
    } catch {
      res = { kind: "error", answer: "เชื่อมต่อไม่สำเร็จ ลองใหม่อีกครั้งนะคะ", refs: [] };
    }
    // the fund page links under an answer: the funds it cites, else the fund(s) being viewed
    const cited = [...new Set((res.refs ?? []).map((r) => r.code).filter((c) => funds.some((f) => f.code === c)))];
    const about = cited.length > 0 ? cited : res.kind === "ai" || res.kind === "money" ? codes : [];
    setMessages((m) => [...m, { id: nextId.current++, role: "bot", text: res.answer, refs: res.refs, assumptions: res.assumptions, note: res.note, kind: res.kind, codes: about }]);
    setBusy(false);
  }

  const selectedSample = funds.some((f) => f.isSample && codes.includes(f.code));
  const multi = codes.length > 1;

  return (
    <div className="flex flex-col gap-4">
      {/* a fund handed over by a link; otherwise the question says what it is about */}
      <ContextChips funds={funds} codes={codes} onRemove={remove} />
      {selectedSample && <SampleBadge />}

      {!aiReady && (
        <p className="m-0 rounded-xl border border-sun/40 bg-sun-soft px-4 py-2.5 text-[14px] text-sun-ink">
          ระบบ AI ยังไม่ได้ตั้งค่า (GEMINI_API_KEY) ตอนนี้ตอบได้เฉพาะคำถามตัวเลขเงิน (คำนวณด้วยสูตร) และคำถามที่น้องต้องปฏิเสธ
        </p>
      )}

      {/* conversation */}
      <div className="flex min-h-[220px] flex-col gap-3 rounded-card border border-line bg-surface p-3.5 sm:min-h-[420px] md:p-6" aria-live="polite">
        {messages.length === 0 && (
          <div className="flex items-end gap-2">
            <FinLensMark size={36} />
            <div className="max-w-[85%] rounded-[18px] rounded-bl-md border border-line bg-ink/[0.04] px-4 py-3 text-[16px] text-ink-body">
              {codes.length > 0 ? "อยากให้น้อง Lensy ช่วยอธิบายข้อมูลส่วนไหนคะ? กดปุ่มด้านล่างหรือพิมพ์ถามได้เลย ไม่ต้องพิมพ์ชื่อกองซ้ำค่ะ" : <>สวัสดีค่ะ น้อง Lensy เอง ใส่ชื่อกองหรือเรื่องที่อยากรู้ในคำถามได้เลย เช่น ค่าใช้จ่ายของกอง ดอกเบี้ยออมพลัส หรือศัพท์การเงินที่ไม่เข้าใจ ตัวเลขจะบอกที่มาทุกครั้งค่ะ</>}
            </div>
          </div>
        )}
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="max-w-[85%] self-end rounded-[18px] rounded-br-md bg-chat px-4 py-2.5 text-[16px] text-chat-fg">
              {m.text}
            </div>
          ) : (
            <div key={m.id} className="flex items-end gap-2">
              <FinLensMark size={36} />
              <div className="flex max-w-[88%] flex-col gap-2 rounded-[18px] rounded-bl-md border border-line bg-ink/[0.04] px-4 py-3 text-[16px] text-ink-body">
                <p className="m-0 whitespace-pre-line">{m.text}</p>
                {m.refs && m.refs.length > 0 && (
                  <span className="flex flex-wrap items-center gap-1.5">
                    <span className="text-[12.5px] font-semibold text-ink-muted">ที่มา:</span>
                    {m.refs.map((r, i) => (
                      <span key={i} className="inline-flex items-center gap-1">
                        {multi && <span className="text-[13px] font-semibold text-ink-muted">{r.code}</span>}
                        {r.page !== null ? (
                          <SourceChip page={r.page} source={r.source} quote={r.quote} />
                        ) : (
                          <span className="inline-flex rounded-md bg-sun-soft px-1.5 py-0.5 text-[13px] text-sun-ink">{sourceRef(null, r.source)}</span>
                        )}
                      </span>
                    ))}
                  </span>
                )}
                {m.note && <span className="self-start rounded-md bg-sky px-2 py-0.5 text-[13px] text-ink-muted">{m.note}</span>}
                {answerStatus(m) && (
                  <span
                    className={`self-start rounded-full border px-2 py-0.5 text-[13px] font-bold ${
                      answerStatus(m) === "cited" ? "border-success-line bg-success-soft text-success-ink" : "border-sun/60 bg-sun-soft text-sun-ink"
                    }`}
                  >
                    {answerStatus(m) === "cited" ? "✓ อ้างอิงเอกสารแล้ว" : NOT_FOUND}
                  </span>
                )}
                {m.codes && m.codes.length > 0 && (
                  <span className="flex flex-wrap gap-x-3 gap-y-1 border-t border-line pt-2 text-[13.5px]">
                    {m.codes.map((code) => (
                      <Link key={code} href={`/funds/${encodeURIComponent(code)}`} className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                        ดูรายละเอียด{m.codes!.length > 1 ? ` ${code}` : "กองทุน"}
                      </Link>
                    ))}
                    <Link href={`/calculator?funds=${encodeURIComponent(m.codes.join(","))}`} className="font-semibold text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">
                      คำนวณเป็นบาท
                    </Link>
                  </span>
                )}
                {m.assumptions && (
                  <ul className="m-0 flex flex-col gap-0.5 border-t border-line pt-2 pl-4 text-[13px] text-ink-muted">
                    {m.assumptions.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ),
        )}
        {busy && (
          <div className="flex items-end gap-2" aria-label="น้อง Lensy กำลังพิมพ์">
            <FinLensMark size={36} />
            <span className="flex gap-1.5 rounded-[18px] rounded-bl-md border border-line bg-ink/[0.04] px-4 py-3.5">
              {[0, 150, 300].map((d) => (
                <span key={d} className="h-2 w-2 animate-typing rounded-full bg-ink-muted" style={{ animationDelay: `${d}ms` }} />
              ))}
            </span>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* quick questions about the fund being viewed: the fund id goes with them, nothing to retype */}
      {codes.length > 0 && (
        <div className="flex flex-wrap gap-2" aria-label="คำถามด่วน">
          {QUICK.map((q) => (
            <button
              key={q.label}
              type="button"
              disabled={busy}
              onClick={() => ask(q.question)}
              className="min-h-[44px] rounded-full px-4 text-[14px] font-semibold border border-line text-ink-body transition duration-base hover:border-ink/40 hover:text-ink disabled:opacity-50"
            >
              {q.label}
            </button>
          ))}
          <Link
            href={`/compare?funds=${encodeURIComponent(codes.join(","))}`}
            className="inline-flex min-h-[44px] items-center rounded-full px-4 text-[14px] font-semibold no-underline border border-line text-ink-body transition duration-base hover:border-ink/40 hover:text-ink"
          >
            เปรียบเทียบกองทุน
          </Link>
        </div>
      )}

      {/* suggestions */}
      <div className="flex flex-wrap gap-2">
        {questions.map((q) => (
          <button
            key={q}
            type="button"
            disabled={busy}
            onClick={() => ask(q)}
            className="rounded-full px-3.5 py-2 text-left text-[14px] border border-line text-ink-body transition duration-base hover:border-ink/40 hover:text-ink disabled:opacity-50"
          >
            {q}
          </button>
        ))}
      </div>

      {/* input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(input);
        }}
        className="flex gap-2"
      >
        <label className="sr-only" htmlFor="ask-input">
          คำถาม
        </label>
        <input
          id="ask-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={500}
          placeholder="พิมพ์คำถาม เช่น TER คืออะไร"
          className="min-h-[52px] flex-1 rounded-btn border border-line bg-surface px-5 text-[16px] text-ink placeholder:text-ink-faint focus:border-ink focus:outline-none"
        />
        <button type="submit" disabled={busy || !input.trim()} className="min-h-[52px] rounded-btn bg-brand px-6 font-bold text-white hover:bg-brand-dark disabled:opacity-50">
          ส่ง
        </button>
      </form>
    </div>
  );
}
