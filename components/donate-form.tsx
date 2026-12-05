"use client";

import { useState } from "react";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const PRESET_AMOUNTS = [50, 100, 200, 500];

type FormState = "idle" | "loading" | "error";

export default function DonateForm() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const resolvedAmount = customAmount
    ? parseFloat(customAmount)
    : (selectedAmount ?? 0);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!resolvedAmount || resolvedAmount < 1) {
      setErrorMsg("Please enter a donation amount of at least GHS 1.");
      return;
    }

    setState("loading");

    try {
      const res = await fetch("/api/paystack/initialize", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email,
          amount: resolvedAmount,
          firstName,
          lastName,
          message,
        }),
      });

      const data = (await res.json()) as {
        authorization_url?: string;
        error?: string;
      };

      if (!res.ok || !data.authorization_url) {
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setState("error");
        return;
      }

      // Redirect to Paystack hosted checkout
      window.location.href = data.authorization_url;
    } catch {
      setErrorMsg("Could not connect to payment provider. Please try again.");
      setState("error");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* Amount */}
      <div className="flex flex-col gap-3">
        <Label className="text-base font-semibold">Donation amount (GHS)</Label>
        <div className="flex flex-wrap gap-2">
          {PRESET_AMOUNTS.map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => {
                setSelectedAmount(amt);
                setCustomAmount("");
              }}
              className={cn(
                "h-11 rounded-full border px-5 text-sm font-medium transition-all",
                selectedAmount === amt && !customAmount
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background hover:border-primary hover:text-primary",
              )}
            >
              GHS {amt}
            </button>
          ))}
        </div>
        <div className="relative">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            GHS
          </span>
          <Input
            type="number"
            min={1}
            max={100000}
            step={1}
            inputSize="lg"
            placeholder="Other amount"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setSelectedAmount(null);
            }}
            className="pl-12"
          />
        </div>
      </div>

      {/* Name */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <Label htmlFor="firstName">First name</Label>
          <Input
            id="firstName"
            required
            type="text"
            inputSize="lg"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="lastName">Last name</Label>
          <Input
            id="lastName"
            required
            type="text"
            inputSize="lg"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
          />
        </div>
      </div>

      {/* Email */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email address</Label>
        <Input
          id="email"
          required
          type="email"
          inputSize="lg"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      {/* Optional message */}
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">
          Message{" "}
          <span className="text-muted-foreground font-normal">(optional)</span>
        </Label>
        <textarea
          id="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex w-full rounded-lg border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:border-ring disabled:cursor-not-allowed disabled:opacity-50 resize-none"
          placeholder="Share what this donation means to you…"
        />
      </div>

      {/* Error */}
      {(state === "error" || errorMsg) && (
        <p className="text-sm text-destructive" role="alert">
          {errorMsg}
        </p>
      )}

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        disabled={state === "loading"}
        className="w-full sm:w-auto"
      >
        {state === "loading"
          ? "Redirecting to payment…"
          : `Donate${resolvedAmount >= 1 ? ` GHS ${resolvedAmount}` : ""}`}
      </Button>

      <p className="text-xs text-muted-foreground">
        Payments are processed securely by{" "}
        <span className="font-medium">Paystack</span>. Card and mobile money
        accepted.
      </p>
    </form>
  );
}
