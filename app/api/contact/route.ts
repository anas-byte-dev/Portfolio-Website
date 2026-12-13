import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

interface ContactPayload {
  name: string
  email: string
  subject?: string
  message: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function sendWebhookNotification(payload: {
  name: string
  email: string
  subject: string
  message: string
}) {
  const discordWebhook = process.env.DISCORD_WEBHOOK_URL
  const telegramToken = process.env.TELEGRAM_BOT_TOKEN
  const telegramChatId = process.env.TELEGRAM_CHAT_ID

  const tasks: Promise<unknown>[] = []

  if (discordWebhook) {
    tasks.push(
      fetch(discordWebhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `**New Portfolio Message**\n**From:** ${payload.name} (${payload.email})\n**Subject:** ${payload.subject}\n\n${payload.message}`,
        }),
      }).catch((err) => console.warn('Discord webhook error:', err)),
    )
  }

  if (telegramToken && telegramChatId) {
    const text = `New Portfolio Message\nFrom: ${payload.name} (${payload.email})\nSubject: ${payload.subject}\n\n${payload.message}`
    tasks.push(
      fetch(`https://api.telegram.org/bot${telegramToken}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: telegramChatId,
          text,
        }),
      }).catch((err) => console.warn('Telegram notification error:', err)),
    )
  }

  if (tasks.length > 0) {
    await Promise.allSettled(tasks)
  }
}

export async function POST(req: Request) {
  try {
    const body: ContactPayload = await req.json()
    const name = (body.name || '').trim()
    const email = (body.email || '').trim()
    const subject = (body.subject || '').trim() || 'Portfolio Inquiry'
    const message = (body.message || '').trim()

    if (!name) {
      return NextResponse.json(
        { error: 'Please enter your name.' },
        { status: 400 },
      )
    }

    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 },
      )
    }

    if (!message) {
      return NextResponse.json(
        { error: 'Please enter your message.' },
        { status: 400 },
      )
    }

    const recipientEmail =
      process.env.CONTACT_EMAIL || 'anassiddiqui6846@gmail.com'
    const smtpUser = process.env.SMTP_USER || process.env.GMAIL_USER
    const smtpPass = process.env.SMTP_PASS || process.env.GMAIL_APP_PASSWORD
    const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com'
    const smtpPort = Number(process.env.SMTP_PORT) || 465
    const web3formsKey = process.env.WEB3FORMS_ACCESS_KEY

    // Fire optional instant push notifications (Discord / Telegram) if configured
    await sendWebhookNotification({ name, email, subject, message })

    // 1. Primary Real-Time Channel: Direct Gmail SMTP via Nodemailer
    if (smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      })

      const safeName = escapeHtml(name)
      const safeEmail = escapeHtml(email)
      const safeSubject = escapeHtml(subject)
      const safeMessage = escapeHtml(message)

      const dateStr = new Date().toLocaleString('en-IN', {
        dateStyle: 'full',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata',
      })

      await transporter.sendMail({
        from: `"${name.replace(/"/g, '')} (Portfolio)" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: `"${name.replace(/"/g, '')}" <${email}>`,
        subject: `[Portfolio] ${subject} — from ${name}`,
        text: `New message from ${name} (${email})\nSubject: ${subject}\nTime: ${dateStr} IST\n\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0f172a; color: #f8fafc; border-radius: 12px; overflow: hidden; border: 1px solid #334155;">
            <div style="background-color: #064e3b; padding: 20px 24px; border-bottom: 1px solid #1e293b;">
              <h2 style="margin: 0; color: #ffffff; font-size: 18px; font-weight: 700;">New Portfolio Contact Message</h2>
              <p style="margin: 4px 0 0 0; color: #a7f3d0; font-size: 12px;">${dateStr} (IST)</p>
            </div>
            <div style="padding: 24px;">
              <table style="width: 100%; border-collapse: collapse; margin-bottom: 18px;">
                <tr>
                  <td style="padding: 6px 0; color: #94a3b8; font-size: 13px; width: 90px;">From:</td>
                  <td style="padding: 6px 0; color: #f8fafc; font-size: 14px; font-weight: 600;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Email:</td>
                  <td style="padding: 6px 0; font-size: 14px;">
                    <a href="mailto:${safeEmail}" style="color: #34d399; text-decoration: none; font-weight: 600;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 6px 0; color: #94a3b8; font-size: 13px;">Subject:</td>
                  <td style="padding: 6px 0; color: #e2e8f0; font-size: 13px;">${safeSubject}</td>
                </tr>
              </table>

              <div style="background-color: #1e293b; border-left: 3px solid #10b981; padding: 14px 16px; border-radius: 6px;">
                <p style="margin: 0; color: #f1f5f9; font-size: 14px; line-height: 1.6; white-space: pre-wrap;">${safeMessage}</p>
              </div>

              <div style="margin-top: 20px; text-align: left;">
                <a href="mailto:${safeEmail}?subject=Re:%20${encodeURIComponent(subject)}" style="display: inline-block; background-color: #10b981; color: #052e16; text-decoration: none; padding: 10px 18px; border-radius: 8px; font-weight: 700; font-size: 13px;">
                  Reply to ${safeName}
                </a>
              </div>
            </div>
          </div>
        `,
      })

      // Send confirmation email to visitor (non-blocking if it fails)
      try {
        await transporter.sendMail({
          from: `"Anas Siddiqui" <${smtpUser}>`,
          to: email,
          replyTo: recipientEmail,
          subject: `Thanks for reaching out, ${name}`,
          text: `Hi ${name},\n\nI received your message regarding "${subject}" and will reply directly from ${recipientEmail}.\n\nYour message:\n${message}\n\nBest,\nAnas Siddiqui\nhttps://anas-sidd-portfolio.vercel.app`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background-color: #0f172a; color: #f8fafc; border-radius: 12px; overflow: hidden; border: 1px solid #334155; padding: 24px;">
              <h2 style="margin: 0 0 12px 0; color: #ffffff; font-size: 18px;">Message received</h2>
              <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">Hi <strong>${safeName}</strong>,</p>
              <p style="color: #cbd5e1; font-size: 14px; line-height: 1.6;">
                Thanks for reaching out via my portfolio. I received your message and will reply directly from <strong>${escapeHtml(recipientEmail)}</strong>.
              </p>
              <div style="background-color: #1e293b; border-left: 3px solid #10b981; padding: 12px 14px; border-radius: 6px; margin: 16px 0;">
                <p style="margin: 0; color: #e2e8f0; font-size: 13px; white-space: pre-wrap;">${safeMessage}</p>
              </div>
              <p style="margin: 18px 0 0 0; font-size: 13px; color: #94a3b8;">
                Best regards,<br />
                <strong style="color: #f8fafc;">Anas Siddiqui</strong> · Software Engineer
              </p>
            </div>
          `,
        })
      } catch (confirmError) {
        console.warn('Confirmation email failed:', confirmError)
      }

      return NextResponse.json({
        success: true,
        method: 'smtp',
        message: 'Message delivered directly to Anas Siddiqui.',
      })
    }

    // 2. Secondary Real-Time Channel: Web3Forms API
    if (web3formsKey) {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          replyto: email,
          subject: `[Portfolio] ${subject} — from ${name}`,
          message,
          to: recipientEmail,
        }),
      })

      const data = await response.json()
      if (response.ok && data.success) {
        return NextResponse.json({
          success: true,
          method: 'web3forms',
          message: 'Message delivered directly to Anas Siddiqui.',
        })
      }
    }

    // 3. Zero-Config Fallback: FormSubmit.co
    const origin =
      req.headers.get('origin') || 'https://anas-sidd-portfolio.vercel.app'
    try {
      const formSubmitRes = await fetch(
        `https://formsubmit.co/ajax/${recipientEmail}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
            Origin: origin,
            Referer: `${origin}/`,
          },
          body: JSON.stringify({
            name,
            email,
            _subject: `[Portfolio] ${subject} — from ${name}`,
            message,
            _replyto: email,
            _captcha: 'false',
            _template: 'table',
          }),
        },
      )

      const fsData = await formSubmitRes.json()

      if (
        fsData.message &&
        fsData.message.toLowerCase().includes('activation')
      ) {
        return NextResponse.json(
          {
            success: false,
            needsActivation: true,
            error: `FormSubmit sent a one-time activation link to ${recipientEmail}. Open that inbox (check Spam too) and click Activate to start receiving form messages.`,
          },
          { status: 428 },
        )
      }

      if (
        formSubmitRes.ok &&
        (fsData.success === true || fsData.success === 'true')
      ) {
        return NextResponse.json({
          success: true,
          method: 'formsubmit',
          message: 'Message delivered directly to Anas Siddiqui.',
        })
      }
    } catch (fsError) {
      console.warn('Server FormSubmit attempt failed:', fsError)
    }

    // Never return fake success if no real-time channel succeeded
    return NextResponse.json(
      {
        success: false,
        needsClientFallback: true,
        error:
          'Server email delivery is not configured yet. Retrying via browser relay or email client.',
      },
      { status: 503 },
    )
  } catch (error: unknown) {
    const message =
      error instanceof Error
        ? error.message
        : 'Failed to dispatch message. Please try again or email directly.'
    console.error('Error in /api/contact:', error)
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
