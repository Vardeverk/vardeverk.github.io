# Contact, form, and privacy

How visitors reach Vardeverk. The measures here reduce spam; they do not prevent it. A scraper that runs JavaScript can still read the address, and the form endpoint is public. Do not describe either as "secure" or "protected" on the site.

## The contact address

- The address is in `internal/addresses.md`. It never appears in plain text in a committed file, in served HTML, in meta tags, in structured data, in the sitemap, or in a commit message.
- `site/assets/email-obfuscate.js` stores the address as fragments of character codes. In the browser it reassembles the address and builds a `mailto:` link inside every placeholder element on the page.
- Placeholders sit in the footer of every page, on the Contact page, and on the Privacy page.
- A placeholder's default content is the fallback sentence from the copy files. Visitors without JavaScript see that sentence and can use the form.
- The script is small, has no dependencies, and loads with `defer`.

## The contact form

- A plain HTML form that sends a `POST` request to the Formspree endpoint in `internal/addresses.md`. Formspree forwards each message by e-mail, so the address is not in the page.
- Three visible fields, all required: name (`name`), e-mail (`email`, type `email`), and message (`message`, a `textarea`). Each has a visible `<label>`.
- One hidden honeypot field named `_gotcha`, hidden with a CSS class, with `tabindex="-1"` and `autocomplete="off"`. Formspree discards submissions that fill it in.
- One hidden field that records the page language.
- The form works without JavaScript. The visitor then lands on Formspree's own confirmation page.
- With JavaScript, the form is sent in the background and the confirmation sentence from the copy files appears in place. If that request fails, the form falls back to the normal submission.
- Error messages are words next to the field, not color alone.

## Limits to know

- Formspree's free plan accepts 50 submissions a month. Past that, messages are held in an over-limit folder until the plan is upgraded. Checked on 29 November 2026.
- The free plan links up to two e-mail addresses for notifications.
- The free dashboard shows the last 30 days of submissions. Older submissions are kept by Formspree, not deleted. The Privacy page promises deletion when a conversation is over, so messages have to be deleted in the Formspree dashboard as well as in the mailbox.
- Formspree's own reCAPTCHA page is turned off in the form's settings. It would send a visitor to a challenge from a second third party, and the site allows only Formspree. The honeypot field stays.
- A custom confirmation page appears to need a paid plan. Check this when the form is created.

## Privacy

- A sentence under the form names Formspree and links to the Privacy page.
- A second sentence asks visitors not to send unpublished ideas or drafts through the form. It sits directly above the message field, so that it is read before the message is written, and the field refers to it for screen readers.
- The Privacy page says what is collected, who processes it, how long it is kept, and how to ask for access or deletion. Its text is in the copy files and is a draft until the user approves it.
- The site sets no cookies and uses no analytics, so it needs no consent banner.

## Before launch

Done on 29 November 2026: the user created the Formspree form and confirmed that the contact address receives mail. The Contact page is in the navigation and the sitemap. The form endpoint is public by nature and stands in the page.
