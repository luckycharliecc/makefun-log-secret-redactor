import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Fastest log secret redactor: the brief's three passes, in order, each
// skipped when its marker cannot occur in the text. A key needs "k_"
// (sk_ / pk_ / mfk_ all contain it), an email needs "@", a card needs a
// digit. Skipping a pass whose marker is absent changes nothing: the
// pattern could not match. When a marker is present the exact brief
// pattern runs, so sequential interactions (key inside an email, card
// glued to an email) behave exactly as specified.
const name = readdirSync('/input')[0];
let text = readFileSync('/input/' + name, 'utf8');
if (text.includes('k_')) {
  text = text.replace(/(sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, '[KEY]');
}
if (text.includes('@')) {
  text = text.replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL]');
}
if (/[0-9]/.test(text)) { // first digit ends the scan; most logs have one early
  text = text.replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, '[CARD]');
}
writeFileSync('/output/' + name.replace(/\.in$/, '.out'), text);
