"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AdminLoginModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export function AdminLoginModal({ isOpen, onClose, onSuccess }: AdminLoginModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) {
    return null;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    setError("");

    const hasEmail = email.trim().length > 0;
    const hasPassword = password.trim().length > 0;

    if (!hasEmail || !hasPassword) {
      setError("Invalid email or password.");
      return;
    }

    onSuccess();
    setEmail("");
    setPassword("");
    setError("");
  }

  function handleClose(): void {
    setEmail("");
    setPassword("");
    setError("");
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(44,22,14,0.5)] px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Login"
    >
      <div className="w-full max-w-md rounded-xl border border-(--outline-variant) bg-white p-6 shadow-[0_24px_40px_rgba(245,124,0,0.2)]">
        <h2 className="font-headline text-2xl font-semibold text-(--primary)">Admin Login</h2>
        <p className="mt-2 text-(--on-surface-variant)">Please enter your admin credentials to continue.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="admin-email">Email</Label>
            <Input
              id="admin-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your email"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="admin-password">Password</Label>
            <Input
              id="admin-password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
            />
          </div>

          {error && <p className="text-sm text-(--error)">{error}</p>}

          <div className="flex gap-3 pt-2">
            <Button type="button" variant="outline" onClick={handleClose}>
              Cancel
            </Button>
            <Button type="submit">Login</Button>
          </div>
        </form>
      </div>
    </div>
  );
}
