"use client";

import { useActionState } from "react";
import { submitCredentials } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { TextField } from "./ui";

export function AuthForm({ mode, configured }: { mode: "login" | "register"; configured: boolean }) {
  const [state, action, pending] = useActionState(submitCredentials.bind(null, mode), {});
  const registering = mode === "register";
  return (
    <form action={action} className="mt-5 grid gap-4">
      <fieldset className="grid gap-4 disabled:opacity-65" disabled={!configured || pending}>
        <TextField label="Email" type="email" name="email" maxLength={254} defaultValue={state.email} autoComplete="email" required />
        <TextField label="Password" type="password" name="password" autoComplete={registering ? "new-password" : "current-password"} minLength={registering ? 8 : undefined} maxLength={128} required />
        <Button type="submit" className="w-full">{pending ? "Memproses…" : registering ? "Daftar" : "Masuk"}</Button>
      </fieldset>
      {state.error && <p role="alert" className="text-[14px] font-medium lg:text-[16px]">{state.error}</p>}
      {state.message && <p role="status" className="rounded-xl bg-cream p-3 text-[14px] lg:text-[16px]">{state.message}</p>}
    </form>
  );
}
