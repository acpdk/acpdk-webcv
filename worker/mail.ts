// Plantillas de correo, con el mismo aspecto que las de web-acpdk (api/mail.ts).
import { mail as m } from "../src/app/newsletter.ts";

const COLORS = {
  bg: "#F3F5F7",
  card: "#FFFFFF",
  line: "#D5DBE2",
  text: "#1A2233",
  muted: "#5B6677",
  accent: "#1F7A6B",
};
const FONT = "'Hanken Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

const html = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char] ?? char,
  );

function frame(site: string, preheader: string, body: string, footer = ""): string {
  const host = site.replace(/^https?:\/\//, "");
  return `<!doctype html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${m.brand}</title></head>
<body style="margin:0;padding:0;background:${COLORS.bg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${html(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${COLORS.bg};"><tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;">
    <tr><td style="padding:0 4px 20px;">
      <table role="presentation" cellpadding="0" cellspacing="0"><tr>
        <td style="width:36px;height:36px;background:${COLORS.accent};border-radius:10px 4px 10px 10px;text-align:center;vertical-align:middle;font:700 13px ${FONT};color:#FFFFFF;">Ac</td>
        <td style="padding-left:10px;font:700 17px ${FONT};color:${COLORS.text};">${m.brand} <span style="font-weight:400;color:${COLORS.muted};">· ${m.claim}</span></td>
      </tr></table>
    </td></tr>
    <tr><td style="background:${COLORS.card};border:1px solid ${COLORS.line};border-radius:12px;padding:32px 28px;font:400 16px/1.6 ${FONT};color:${COLORS.text};">
      ${body}
    </td></tr>
    <tr><td style="padding:20px 4px 0;font:400 12px/1.6 ${FONT};color:${COLORS.muted};">
      ${footer}${footer === "" ? "" : "<br>"}${m.brand} · ${m.footer} · <a href="${site}" style="color:${COLORS.muted};">${host}</a>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;
}

const title = (text: string) =>
  `<h1 style="margin:0 0 12px;font:700 24px/1.25 ${FONT};letter-spacing:-0.02em;color:${COLORS.text};">${html(text)}</h1>`;
const paragraph = (text: string, color = COLORS.text) => `<p style="margin:0 0 16px;color:${color};">${html(text)}</p>`;
const button = (href: string, label: string) =>
  `<table role="presentation" cellpadding="0" cellspacing="0" style="margin:8px 0 20px;"><tr><td style="background:${COLORS.accent};border-radius:6px;"><a href="${html(href)}" style="display:inline-block;padding:13px 22px;font:600 15px ${FONT};color:#FFFFFF;text-decoration:none;">${html(label)} &rarr;</a></td></tr></table>`;

export function confirmMail(site: string, url: string) {
  return {
    subject: m.confirmSubject,
    html: frame(
      site,
      m.confirmPreheader,
      title(m.confirmTitle) +
        paragraph(m.confirmText) +
        button(url, m.confirmButton) +
        paragraph(m.confirmIgnore, COLORS.muted),
    ),
    text: `${m.confirmTitle}\n\n${m.confirmText}\n\n${url}\n\n${m.confirmIgnore}`,
  };
}

export function welcomeMail(site: string, unsubscribeUrl: string) {
  return {
    subject: m.welcomeSubject,
    html: frame(
      site,
      m.welcomePreheader,
      title(m.welcomeTitle) + paragraph(m.welcomeText) + paragraph(m.welcomeReply, COLORS.muted),
      `${m.welcomeUnsubscribe} <a href="${html(unsubscribeUrl)}" style="color:${COLORS.muted};">${m.welcomeUnsubscribeLink}</a>.`,
    ),
    text: `${m.welcomeTitle}\n\n${m.welcomeText}\n\n${m.welcomeReply}\n\n${m.welcomeUnsubscribe} ${unsubscribeUrl}`,
  };
}
