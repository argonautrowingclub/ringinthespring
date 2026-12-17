import { event } from '../data/event';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Turns [[Label]] / [[email]] markers in event text into mailto links. */
export function withEmailLinks(text: string): string {
  return escape(text).replace(/\[\[(.+?)\]\]/g, (_, label: string) => {
    const shown = label === 'email' ? event.email : label;
    return `<a class="text-link" href="mailto:${event.email}">${shown}</a>`;
  });
}
