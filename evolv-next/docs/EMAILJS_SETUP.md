# EmailJS setup (contact form → Gmail)

The form sends inquiries from the browser with the official `@emailjs/browser` SDK. Visitors never leave the
site. **The form cannot deliver anything until the three values below exist.** Until then it shows an honest
"contact form not available" message with email and WhatsApp links, and never reports a false success.

## 1. What you need to provide
| Value | Where to find it | Environment variable |
|---|---|---|
| Service ID | EmailJS → Email Services → your Gmail service | `NEXT_PUBLIC_EMAILJS_SERVICE_ID` |
| Template ID | EmailJS → Email Templates → your template | `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` |
| Public Key | EmailJS → Account → General | `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` |
| Recipient Gmail | Set inside the template (field "To Email") | not in code |

The public key is designed to be visible in the browser. Never put a Gmail password, an app password or the
EmailJS **private** key in this project.

## 2. Create the service
1. Sign in at emailjs.com → **Email Services** → **Add New Service** → **Gmail**.
2. Connect the Gmail account that should send/receive. EmailJS uses Google sign-in (OAuth), so no password is shared.
3. Copy the **Service ID**.

## 3. Create the template
Template settings:
- **To Email:** the Gmail address that receives inquiries.
- **From Name:** `EVOLV Software Studio`
- **Reply To:** `{{reply_to}}` (the visitor's email, so replying goes straight to them)
- **Subject:** `{{subject}}` (the site sends `New Project Inquiry — EVOLV`; you can also type it as fixed text)

Template body:

```
New project inquiry from the EVOLV website

Name: {{from_name}}
Email: {{reply_to}}
Company: {{company}}
Service of interest: {{service}}
Site language: {{page_language}}

Project details:
{{message}}
```

Copy the **Template ID**.

Note on the sender name: with the Gmail service, the email is sent through the connected Gmail account. EmailJS applies
"From Name", but Gmail can still show the account's own name in some clients. The visitor's address always arrives
through Reply-To.

## 4. Add the values
Local: copy `.env.example` to `.env.local` and fill in the three values.
Vercel: Project → Settings → Environment Variables → add the same three names → redeploy.

## 5. Spam and rate limits
Built into the site: hidden honeypot field, minimum fill time (3 s), one send per browser per 60 s, disabled button
while sending, and EmailJS "too many requests" (HTTP 429) handling.

Set in the EmailJS dashboard (the real protection, because browser checks can be bypassed):
- Restrict allowed origins/domains to your production domain if your plan offers it (Account → Security).
- Review your plan's monthly email limit and enable reCAPTCHA in the dashboard if spam appears.
Exact menu names can change, so check them in the current EmailJS dashboard.

## 6. Test checklist after configuring
1. Open `/contact`, submit a real inquiry, wait for the success message.
2. Confirm it arrives in the Gmail inbox with the right fields, subject and sender name.
3. Click Reply and confirm the "To" address is the visitor's email.
4. Submit again immediately: the site should ask you to wait.
5. Repeat on `/ar/contact`.
