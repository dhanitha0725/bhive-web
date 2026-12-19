import { CheckCheck, FileText, Wifi } from "lucide-react";
import Image from "next/image";
import { whatsappInquiries, type LeadType } from "@/config/site";
import styles from "./inquiry-chat-preview.module.css";

const exampleDetails = {
  "growth-audit": "I run a bakery and would like you to review our website and Instagram.",
  consultation: "I’m starting a catering business and would like help planning the launch.",
};

export function InquiryChatPreview({ type }: { type: LeadType }) {
  const { greeting, followUp } = whatsappInquiries[type];
  const isAudit = type === "growth-audit";
  const reply = isAudit ? "Here’s your free social media audit!" : `Thanks for reaching out! ${followUp}`;

  return (
    <div
      aria-hidden="true"
      className={`${styles.stage} mt-4 rounded-xl md:col-start-1 md:row-span-2 md:row-start-1 md:mt-0`}
    >
      <div className={styles.phone}>
        <div className={styles.screen}>
          <div className="relative flex items-center justify-between px-[6%] py-3 text-[#101115] max-[360px]:pr-2">
            <span className="text-base leading-5 font-bold tracking-tight tabular-nums">9:41</span>
            <span className={styles.camera} />
            <span className="flex items-center gap-[5px] max-[360px]:gap-[3px]">
              <span className={styles.signal}>
                <span />
                <span />
                <span />
                <span />
              </span>
              <Wifi size={16} strokeWidth={3.5} />
              <span className={styles.battery} />
            </span>
          </div>
          <div className="flex items-center gap-2.5 border-b border-slate-200/70 px-3.5 py-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white ring-1 ring-slate-200">
              <Image
                src="/bhive-logo-variations/Asset%202.webp"
                alt=""
                width={20}
                height={21}
                unoptimized
                className="object-contain"
              />
            </span>
            <div>
              <p className="text-sm leading-5 font-semibold">BHive</p>
              <p className="text-xs leading-4 text-slate-600">Business chat</p>
            </div>
          </div>
          <div className={styles.conversation}>
            <span className="justify-self-center rounded-full bg-white/90 px-3 py-1 text-[11px] font-medium text-slate-600">
              Today
            </span>
            <div className={`${styles.bubble} ${styles.sent}`}>
              <p>{greeting}</p>
              <p className="mt-1">{exampleDetails[type]}</p>
              <span className="mt-1 flex items-center justify-end gap-1 text-[11px] text-slate-600">
                9:41 <CheckCheck size={15} className="text-navy-600" />
              </span>
            </div>
            <div className={styles.response}>
              <div className={`${styles.bubble} ${styles.typing}`}>
                <span /> <span /> <span />
              </div>
              <div className={`${styles.bubble} ${styles.received}`}>
                <p>{reply}</p>
                {isAudit && (
                  <div className={styles.attachment}>
                    <FileText size={28} strokeWidth={1.65} className="shrink-0 text-red-600" />
                    <div>
                      <p className="font-medium">Social Media Audit.pdf</p>
                      <p className="mt-0.5 text-xs text-slate-500">PDF document</p>
                    </div>
                  </div>
                )}
                <span className="mt-1 block text-right text-[11px] text-slate-600">{isAudit ? "2:30" : "9:42"}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
