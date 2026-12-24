"use client"

import * as React from "react"
import { CircleAlertIcon, CircleCheckIcon } from "lucide-react"

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"
import { site } from "@/lib/site"

type Status = "idle" | "sending" | "sent" | "failed"

export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus("sending")
    try {
      const response = await fetch(site.formAction, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message)
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("failed")
    }
  }

  // action/method keep the form working if JavaScript fails to load.
  return (
    <form action={site.formAction} method="POST" onSubmit={handleSubmit}>
      <input type="hidden" name="access_key" value={site.formKey} />
      <input type="hidden" name="subject" value="New iFortigo demo request" />
      <input type="hidden" name="from_name" value="iFortigo Website" />
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input className="h-11 rounded-xl bg-white px-3.5 md:text-base" id="name" name="name" autoComplete="name" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="company">Company</FieldLabel>
            <Input className="h-11 rounded-xl bg-white px-3.5 md:text-base" id="company" name="company" autoComplete="organization" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Work email</FieldLabel>
            <Input className="h-11 rounded-xl bg-white px-3.5 md:text-base" id="email" name="email" type="email" autoComplete="email" required />
          </Field>
          <Field>
            <FieldLabel htmlFor="phone">Phone (optional)</FieldLabel>
            <Input className="h-11 rounded-xl bg-white px-3.5 md:text-base" id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+971 50 000 0000" />
          </Field>
        </div>
        <Field>
          <FieldLabel htmlFor="message">How can we help?</FieldLabel>
          <Textarea className="min-h-28 rounded-xl bg-white px-3.5 md:text-base" id="message" name="message" rows={4} required aria-describedby="message-help" />
          <FieldDescription id="message-help">
            Tell us how many reps you have, which countries you sell in and which ERP you use.
          </FieldDescription>
        </Field>
        <Button type="submit" size="lg" className="h-12 rounded-full text-base hover:bg-[#2259c7]" disabled={status === "sending"}>
          {status === "sending" ? <Spinner data-icon="inline-start" /> : null}
          {status === "sending" ? "Sending" : "Request a demo"}
        </Button>
        <div aria-live="polite">
          {status === "sent" ? (
            <Alert>
              <CircleCheckIcon />
              <AlertTitle>Request sent</AlertTitle>
              <AlertDescription>Thank you. We’ll reply within 24 hours.</AlertDescription>
            </Alert>
          ) : null}
          {status === "failed" ? (
            <Alert variant="destructive">
              <CircleAlertIcon />
              <AlertTitle>Your request was not sent</AlertTitle>
              <AlertDescription>
                Check your connection and try again, or message us on WhatsApp.
              </AlertDescription>
            </Alert>
          ) : null}
        </div>
      </FieldGroup>
    </form>
  )
}
