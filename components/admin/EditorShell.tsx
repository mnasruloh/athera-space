"use client";

import Image from "next/image";
import { createContext, useActionState, useContext, useRef, useState, type ReactNode } from "react";
import { saveEditor } from "@/app/admin/(dashboard)/actions";
import { uploadMedia } from "@/app/admin/(dashboard)/media";
import { cn } from "@/lib/format";
import type { Content, ContentEditorState, ContentKey } from "@/lib/content-schema";
import { labelClass, smallButtonClass } from "./ui";

const UploadState = createContext<(uploading: boolean) => void>(() => {});
export const editorActionClass = "inline-flex min-h-11 items-center justify-center rounded-full px-[3px] py-2.5 text-[14px] font-semibold whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-espresso disabled:opacity-55 min-[360px]:px-2 min-[380px]:px-3 min-[430px]:px-4 sm:px-5 lg:text-[16px]";

export function EditorShell({ section, value, version, promoId, beforeActions, children }: {
  section: ContentKey;
  value: Content[ContentKey];
  version: number;
  promoId?: string;
  beforeActions?: ReactNode;
  children: ReactNode;
}) {
  const [state, action, pending] = useActionState<ContentEditorState, FormData>(saveEditor.bind(null, section), { version, message: "" });
  const [uploading, setUploading] = useState(false);
  return (
    <form action={action} className="grid gap-5">
      <input type="hidden" name="version" value={state.version ?? version} />
      <input type="hidden" name="content" value={JSON.stringify(value)} />
      {section === "promo" && <input type="hidden" name="promoId" value={promoId ?? ""} />}
      <fieldset className="grid min-w-0 gap-5 disabled:opacity-75" disabled={pending || uploading}>
        <UploadState.Provider value={setUploading}>{children}</UploadState.Provider>
      </fieldset>
      <div className="grid gap-2">
        <fieldset disabled={pending || uploading} className={cn(
          "flex min-w-0 items-center justify-end gap-2",
          section === "promo" ? "flex-nowrap sm:flex-wrap" : "flex-wrap",
        )}>
          {beforeActions}
          <button className={`${editorActionClass} border border-espresso/25 text-espresso hover:bg-espresso/6`} type="submit" name="mode" value="draft">Simpan draf</button>
          <button className={`${editorActionClass} bg-espresso text-cream hover:bg-espresso/90`} type="submit" name="mode" value="publish"
            onClick={(event) => {
              if (!window.confirm("Publikasikan perubahan ke website Athera?")) event.preventDefault();
            }}>
            Publikasikan
          </button>
        </fieldset>
        {(state.message || pending || uploading) && (
          <p role={state.ok || pending || uploading ? "status" : "alert"} className="text-right text-[14px] lg:text-[16px]">
            {uploading ? "Mengunggah foto…" : pending ? "Menyimpan perubahan…" : state.message}
          </p>
        )}
      </div>
    </form>
  );
}

export function MediaUpload({ label, onUpload, remaining = 1, multiple = false, hint }: {
  label: string; onUpload: (images: string[]) => void; remaining?: number; multiple?: boolean; hint?: string;
}) {
  const setUploading = useContext(UploadState);
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");
  return (
    <div className="grid min-w-0 gap-2">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <button type="button" className={smallButtonClass} disabled={remaining < 1} onClick={() => input.current?.click()}>{label}</button>
        {hint && <p className="min-w-0 flex-1 text-[14px] text-espresso/75 lg:text-[16px]">{hint}</p>}
      </div>
      <input
        ref={input}
        hidden
        type="file"
        multiple={multiple}
        accept="image/jpeg,image/png,image/webp"
        onChange={async ({ currentTarget }) => {
          const files = Array.from(currentTarget.files ?? []);
          currentTarget.value = "";
          if (!files.length) return;
          if (files.length > remaining) { setError(`Lo bisa menambahkan maksimal ${remaining} foto lagi.`); return; }
          if (files.some((file) => file.size > 3_000_000)) { setError("Ukuran maksimal 3 MB per foto."); return; }
          setError("");
          setUploading(true);
          const images = [];
          try {
            for (const file of files) {
              const data = new FormData();
              data.set("image", file);
              const result = await uploadMedia(data);
              if (result.image) images.push(result.image);
              if (result.error) setError(`${file.name}. ${result.error}`);
            }
          } catch {
            setError("Foto gagal diunggah. Coba lagi.");
          } finally {
            if (images.length) onUpload(images);
            setUploading(false);
          }
        }}
      />
      {error && <p role="alert" className="text-[14px] lg:text-[16px]">{error}</p>}
    </div>
  );
}

export function MediaField({ label, image, onChange }: {
  label: string; image?: string; onChange: (image: string) => void;
}) {
  return (
    <div className="grid min-w-0 content-start gap-2">
      <span className={labelClass}>{label}</span>
      {image && (
        <div className="relative aspect-[4/3] w-full max-w-48 overflow-hidden rounded-xl bg-cream">
          <Image src={image} alt="" fill sizes="192px" unoptimized={image.startsWith("/media/")} className="object-contain p-1" />
        </div>
      )}
      <MediaUpload label={image ? "Ganti foto" : "Unggah foto"} onUpload={([uploaded]) => onChange(uploaded)} />
    </div>
  );
}
