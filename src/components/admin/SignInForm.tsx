"use client";

import { Eye, EyeOff } from "lucide-react";
import { useActionState, useState } from "react";

import { signIn } from "@/app/actions/admin";
import { Button } from "@/components/ui/Button";

import { adminInput } from "./styles";

export function SignInForm() {
  const [state, action, pending] = useActionState(signIn, {
    email: "",
    error: null,
  });
  const [visible, setVisible] = useState(false);
  const invalid = state.error ? true : undefined;
  return (
    <form action={action} className="mt-8">
      <label htmlFor="admin-email" className="text-[0.8125rem] font-medium">
        Email address
      </label>
      <input
        id="admin-email"
        name="email"
        type="email"
        autoComplete="username"
        required
        autoFocus
        defaultValue={state.email}
        aria-invalid={invalid}
        className={`${adminInput} mt-2 h-13 w-full px-4`}
      />
      <label
        htmlFor="admin-password"
        className="mt-5 block text-[0.8125rem] font-medium"
      >
        Password
      </label>
      <div className="relative mt-2">
        <input
          id="admin-password"
          name="password"
          type={visible ? "text" : "password"}
          autoComplete="current-password"
          required
          aria-invalid={invalid}
          aria-describedby="admin-error"
          className={`${adminInput} h-13 w-full pr-13 pl-4`}
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-0 grid w-13 cursor-pointer place-items-center text-fg-muted hover:text-fg"
        >
          {visible ? (
            <EyeOff aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
          ) : (
            <Eye aria-hidden="true" strokeWidth={1.5} className="size-4.5" />
          )}
        </button>
      </div>
      <p
        id="admin-error"
        role="alert"
        className="mt-3 min-h-6 text-[0.875rem] text-error"
      >
        {state.error}
      </p>
      <Button type="submit" disabled={pending} arrow className="mt-2 w-full">
        {pending ? "Signing in" : "Sign in"}
      </Button>
    </form>
  );
}
