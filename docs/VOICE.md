# How we write: rocketflare.dev

Read this before you write or change copy on any page of the site. It covers who we're writing for,
how we sound, and how a page is laid out.

## Who's reading

**First, someone who runs a business or a team.** They want to know whether Rocketflare does what
they need. They're good at their job and they don't write code. They may have been sent the link by
the person who will build the app.

**Second, that builder.** They want the detail: settings, code, limits and the reasons behind a
decision. On a capability page they get their own half, further down.

Write for the first reader until the page says otherwise. If a developer has to read two plain
sentences before the technical ones, that's fine. If a business owner has to get past a technical
sentence to reach a plain one, they'll leave.

## How we sound

Informal and professional. Think of a colleague who knows the product well, explaining it across a
table to someone they respect.

- **Talk to the reader.** "You" is the reader. "We" is the Rocketflare team, and we rarely need it.
- **Use contractions.** It's, you'll, don't, can't.
- **Give the answer first**, then the reason if it helps.
- **Be straight about limits.** Say what it doesn't do, what costs money and what's switched off,
  in the same place as the good news.
- **Don't sell.** No "powerful", "seamless", "robust", "effortless" or "next-generation". Say what
  it does and let the reader decide.
- **Jokes are optional.** If one turns up naturally, keep it. Never add one.

## Sentences

- UK English, sentence case in headings.
- Mostly under 20 words. Split anything over 30.
- Paragraphs of two to four sentences. One is fine.
- Active voice, with a person or the app doing something: "An admin approves the request", never
  "the request is approved".
- Headings say what the reader wants to know or do. "Decide who can see what" beats "Groups".
- Bold a button or menu label exactly as it appears on screen, with `<span class="ui">`.

## Words

In copy for the first reader:

| Instead of | Write |
|---|---|
| tenant, tenancy, multi-tenant | organisation, or "customer" when that's what it is |
| row, record, entity | the real thing: a document, a member, an order |
| durable workflow | a job that picks up where it left off |
| enqueue, dispatch | start it in the background |
| nudge, WebSocket, realtime | the page updates by itself |
| MCP server | a way for Claude or ChatGPT to use your app (then name MCP once, so they can search for it) |
| OAuth, OIDC | sign in with your company's own login |
| embedding, vector, RAG | search by meaning |
| deploy, ship | put live |
| the kit | Rocketflare, or "your app" when it's about what they'll have |

If you need a technical term, explain it the first time and then stick with it. Use one word for one
thing. An organisation doesn't become a "workspace" two paragraphs later.

**Keep out of this copy altogether:** environment variables, file paths, table names, status codes,
library names, version numbers a reader can't act on.

Examples come from **Acme Logistics**, the demo company in our screenshots. Use what it does (trucks,
carriers, customs paperwork) so the words and the pictures match.

## What makes copy sound like a machine wrote it

These are the habits we had to remove from the site. Watch for them in your own drafts, and don't
fix them with a "polish" pass, which adds more.

- **"It's not X, it's Y"**, and the version at the end of a sentence: "…, not a feature". Say Y.
- **A clever last line.** End on the last useful fact.
- **Threes for the rhythm.** List as many things as there are.
- **Em dashes.** Use a full stop, a comma or brackets. Aim for none.
- **Announcing.** "Here's the thing", "It's worth noting", "In this section". Delete and carry on.
- **Colons used as a drumroll.** Fine before a list or a label.
- **Explaining why we're clever.** "On purpose", "deliberately", "by design". Give the reason or leave
  it out.
- **Every section the same length and shape.** Say more where there's more to say.

## Capability pages

Every page under `/capabilities/` has two halves.

**The first half is for everyone.** Use the parts that apply, in this order:

1. The line under the title: what it is and what you get. It comes from `blurb` in
   `src/data/concepts.ts`, or `lede` on the page when it needs more room.
2. A screenshot. If there's no screen to show, a simple diagram.
3. What you can do with it, with an example.
4. How it works, as the person using it sees it.
5. **Good to know**: limits, defaults, what costs money, and when you don't need it.

**The second half is "Under the hood"**, for developers. Put it in `<Fragment slot="technical">` with
`<h3>` headings; `ConceptLayout` draws the heading, its icon and the source links. It's an ordinary
section of the page, never a boxed panel. Settings, table
names and code belong here. Give a design decision a short paragraph with its reason. The slop list
above still applies: a technical reader doesn't enjoy it either.

Pages in the "For developers" group have a short first half that says what the topic means for the
app and its owner, and put the rest under the hood.

Keep existing heading `id`s when you rewrite, because other pages link to them. Check claims against
the kit's docs at the current release: several of the old pages had drifted.

## Other pages

- **Home, who it's for, use cases, partners.** First reader only. Outcomes, in their words. Link to a
  capability page for how it works.
- **Tour.** What you're looking at in each screenshot and what you'd use it for, in two or three
  sentences.
- **Get started.** Instructions. Number the steps, one action each, and say what they should see.
- **Comparisons.** Fair and specific. Say when the other product is the better choice. Date anything
  that can change, such as prices.
- **Plugin pages.** The introduction follows this guide. The README below it is copied from the
  plugin's repository, so edit it there.
- **Changelog.** What changed and whether you need to do anything. Terse is fine.
- **Security documents.** Copied from the kit's repository. Edit them there.

## Before and after

From Chat:

> **Before:** Ownership is enforced as a filter on every query, so another member's thread — an
> administrator's included — is a 404 rather than a permission error.
>
> **After:** Your conversations are private to you. Nobody else in your organisation can open them,
> and that includes admins.

From Organisations and roles:

> **Before:** It is part of the core rather than an optional extra, and it is inert until somebody
> uses it: every row ships visible to the whole organisation.
>
> **After:** You don't have to use groups. Until you restrict something, everyone in the organisation
> can see it.

From Background jobs and live updates:

> **Before:** A request handler writes the row that records what should happen, hands the work to a
> primitive built to outlive the response, and answers.
>
> **After:** When you start something slow, the app makes a note of the job and gets on with it. You
> can close the page.

## Check before you publish

- Read the first half aloud. Would you say it to a customer?
- Could someone who has never written code tell you what this is, what they'd use it for and what to
  watch out for?
- Search the first half for `<code>`, em dashes and the words in the table.
