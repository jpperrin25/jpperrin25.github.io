/** Prepare a draft locally; no message or form data is sent to a service. */
export function buildMailto(recipient, data) {
  const value = key => String(data.get(key) ?? '').trim();
  const subject = (value('subject') || 'Prise de contact').replace(/[\r\n]+/g, ' ');
  const lines = [`Nom : ${value('name')}`];
  if (value('company')) lines.push(`Entreprise : ${value('company')}`);
  lines.push(`E-mail : ${value('email')}`, '', value('message'));
  return `mailto:${recipient}?subject=${encodeURIComponent(`Portfolio — ${subject}`)}&body=${encodeURIComponent(lines.join('\n'))}`;
}
