# How the mailing list works

## Flow

1. Someone fills in the form on the home page. The page sends `{ first_name, email, website, list, source_url }` to the `contact-signup` Edge Function. `website` is a hidden honeypot field: real people leave it empty.
2. The function saves them as **pending** in the Supabase **boathouse** project, keeps a consent record, and emails them a confirmation link through Resend (from `Ring in the Spring <hello@ringinthespring.com>`, replies to `events@argonautrowingclub.com`).
3. The link opens `/confirm/?t=…`. Pressing the button calls `contact-confirm`, which marks them **confirmed**.
4. Every email sent to the list must link to `/unsubscribe/?t=…`, which calls `contact-unsubscribe`.

The form always says "check your inbox" for a valid address, even if the person is already signed up, so it never reveals who's on the list.

## Where things live (Supabase project `boathouse`)

| Table | What it holds |
|---|---|
| `contact_list` | One row per list (`ring-in-the-spring`): sender, reply-to, site address, allowed origins, consent wording |
| `contact` | One row per email address (lower case), first name, optional link to a club member (`person_id`) |
| `contact_subscription` | One row per person per list: status (`pending`, `confirmed`, `unsubscribed`), the token used in links, and the consent record |
| `contact_signup_attempt` | Hashed IPs and emails for rate limiting, kept 2 days |
| `contact_list_member` (view) | Confirmed people per list, for exporting or sending |

All four tables are closed to the public. Only the Edge Functions (service role) can read or write them. Unconfirmed sign-ups are deleted after 30 days.

**To see who's signed up:** Supabase dashboard → boathouse → Table editor → `contact_list_member`, or run
`select * from contact_list_member where list_slug = 'ring-in-the-spring' order by confirmed_at;`

## Limits

- 10 attempts per IP address per 10 minutes
- 5 attempts per email address per hour
- a confirmation email is resent at most once every 2 minutes
- confirmation links expire after 7 days; unsubscribe links never expire

## Sending to the list later

Send only to rows in `contact_list_member`. Every email must have:

- an unsubscribe link: `https://ringinthespring.com/unsubscribe/?t=<token>`
- these headers, so mail apps show their own unsubscribe button:

```
List-Unsubscribe: <https://fzxojkbzgtzylkogqidy.supabase.co/functions/v1/contact-unsubscribe?t=<token>>, <https://ringinthespring.com/unsubscribe/?t=<token>>
List-Unsubscribe-Post: List-Unsubscribe=One-Click
```

- the club's name and postal address: Argonaut Rowing Club, 1225 Lake Shore Blvd W, Toronto, ON M6K 3C1

## The Resend key

The `contact-signup` function reads an Edge Function secret called `RESEND_API_KEY`. Set it in Supabase: boathouse → Edge Functions → Secrets. Use a key from the **ARC** Resend account with sending access to `ringinthespring.com`. Until it's set, the form answers "Sign-ups aren't working right now".
