import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const EMAIL_RE = /^[^\s@<>",;]+@[^\s@<>",;]+\.[^\s@<>",;]{2,}$/
const MAX_LENGTH = { name: 100, email: 254, subject: 200, message: 5000 }

// The spam bot submits within a second or two of loading the page.
const MIN_FILL_MS = 3000

const text = (value: unknown) => (typeof value === "string" ? value.trim() : "")
const singleLine = (value: unknown) => text(value).replace(/\s+/g, " ")
const reject = (error: string) => NextResponse.json({ error }, { status: 400 })

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = Object(await req.json())
  } catch {
    return reject("Invalid request")
  }

  // Honeypot: people never see this field. Pretend it worked and send nothing.
  if (text(body.website)) {
    console.warn("Contact form spam dropped: honeypot filled")
    return NextResponse.json({ success: true })
  }

  const name = singleLine(body.name)
  const email = text(body.email)
  const subject = singleLine(body.subject)
  const message = text(body.message)

  if (!name || !email || !subject || !message) {
    return reject("All fields are required")
  }
  if (email.length > MAX_LENGTH.email || !EMAIL_RE.test(email)) {
    return reject("Please enter a valid email address.")
  }
  if (
    name.length > MAX_LENGTH.name ||
    subject.length > MAX_LENGTH.subject ||
    message.length > MAX_LENGTH.message
  ) {
    return reject("Your message is too long. Please shorten it and try again.")
  }

  // Unlike the honeypot, this shows an error so a fast real visitor can simply retry.
  if (typeof body.elapsedMs !== "number" || body.elapsedMs < MIN_FILL_MS) {
    console.warn("Contact form submission rejected: sent too quickly")
    return reject("That was quick! Please wait a few seconds and send it again.")
  }

  const resend = new Resend(process.env.RESEND_API_KEY)

  try {
    // Resend returns failures instead of throwing them.
    const { error } = await resend.emails.send({
      // Using Resend's sandbox sender until a custom domain is verified in Resend dashboard.
      // Once verified, change this to something like: "contact@matteberhart.com"
      from: "noreply@mybndr.com",
      to: "carlmattheweberhart@gmail.com",
      replyTo: email,
      subject: `Portfolio Contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Contact form email failed", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }
}
