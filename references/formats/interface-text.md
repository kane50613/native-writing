# Interface text

Use this for the words inside a product: buttons, labels, settings, messages, errors, confirmations, empty states, and bot replies. Marketing pages use [product copy](product-copy.md).

People **glance** at an interface. They read the first line and the buttons, then act. Write so that the glance is enough, and put everything else second or leave it out.

Before writing, open the screen or the code behind it. Learn what triggers the text, what the person already sees around it, and what each action does. Ask about any behavior you cannot confirm.

For 台灣繁中, also read [介面文字](../languages/zh-TW/interface.md).

## Decide what earns a place

Judge the whole screen before polishing any line. Keep a string when removing it would leave someone unable to choose, act, or foresee a consequence. These usually go:

| Text | Do this instead |
| --- | --- |
| A sentence saying what a clear button does | Let the button say it |
| A caption or subtitle that restates the heading | Keep the heading |
| A tip for a step the person has not reached | Show it at that step |
| A row reporting zero, none, or not set, with nothing to decide | Show the row once it has something to report |
| Both states of a setting | Describe what happens when it is on |
| How the system works inside | Move it to the documentation |
| The same notice on every reply | Show it once, where it changes a decision |

Consequences stay in view. Deleting, banning, charging, publishing, and notifying other people are stated before the person commits, even when the screen gets longer.

When a list of choices grows past about seven, merge or reorder the groups around what this reader came to do. Shortening the labels of a long list leaves it long.

## Write each surface

### First lines and headings

Open with the result or the state, using the specific object: "Deleted 48 messages", not "Operation successful". One idea per line. The second line carries the cause or the next step.

### Buttons and menu items

- Start with a verb and add the object when the screen has more than one: "Edit exemptions", "Set log channel". Two to four words is the usual length in English.
- Name the state the action leads to. While a video plays, the button reads "Pause".
- Use the same word along the whole path. "Publish" on the button becomes "Published" in the confirmation.
- Common navigation such as Back, Next, and Settings works without a verb.
- Reserve "OK" for messages that only inform. In any choice, each button names its own outcome.
- When the action is itself a cancellation, "Cancel" is ambiguous. Use "Keep subscription" and "Cancel subscription".

### Links

A link makes sense when read alone and promises exactly what opens. "Compare plans" beats "Learn more". A label that says "Book" should lead to booking, not to a contact form.

### Errors

Say what happened and what fixes it, next to where it happened. Keep what the person typed. The cause decides the shape:

| Cause | Write |
| --- | --- |
| A required value is missing | An instruction: "Enter your first name" |
| A value breaks a rule | The rule: "First name must be 35 characters or less" |
| A permission or setting is missing | Which one, who can grant it, and a control that opens it |
| The thing no longer exists | What is gone, and a way to choose another. Retrying cannot help, so offer no retry. |
| The service failed | That it failed, whether the work was kept, and when to retry if known |
| The outcome is unknown | What is known, and where to check before repeating the action |

State the requirement in place of "invalid", "illegal", or "incorrect", which describe the person's mistake without repairing it. Leave out "oops" and jokes, since the same person may see the message many times. When one failure sets off others, show the first and leave out the rest. Apologize only when the product caused real harm. If nothing the person does can help, explain that and leave out the button.

### Confirmations

Confirm when an action is serious and hard to reverse. For routine actions, act at once and offer Undo, because people who confirm everything stop reading confirmations.

The confirmation names the object, the scope, and what cannot be recovered. "Are you sure?" adds nothing to a request the person just made. Buttons: "Delete 500 messages" and "Keep messages".

### Empty and waiting states

Find out why the space is empty, because each reason needs different words:

- **Never used.** Say what will appear here and offer the action that creates the first one.
- **No match.** Repeat the filter or search term and offer to change it.
- **All done.** Confirm that nothing is left. An action is optional.
- **Still loading.** Say it is loading. "No records" followed by records teaches people to distrust the screen.
- **Unavailable.** Treat it as an error.

### Settings and fields

Name a setting after what it controls. If the name is not enough, add one line about what happens when it is on. A field keeps a visible label. Hint text shows a format or an example, and disappears when typing starts, so nothing essential lives only there.

### Success

State what completed. Sent, received, processing, and approved are different claims. Something the person can already see does not need a message.

## Voice

Keep one voice and move the tone with the situation. A finished game can celebrate. A failed payment is plain and calm. Address the person directly, and name the product or use an impersonal form when "we" could mean several people.

## Examples

These are original.

Panel, first use:

> Before: "No log channel" / "0 bans and 0 timeouts in 7 days" / "Use {user.mention} to mention new members"
>
> After: the panel shows only "Trap channel not set" with "Set trap channel". The log, the counts, and the template tip appear once the trap runs.

Broken notification:

> Before: "Error: invalid channel. Please try again later." with "Retry"
>
> After: "Welcome messages stopped" / "#welcome was deleted" with "Choose another channel"

Already clear, leave it: "Saved to Drafts" with "Undo".

## Completion check

Done when every string on the screen passes all of these:

1. **Glance.** Read only the first line and the buttons. They say what happened and what to do next.
2. **Alone.** Read each button and link outside its context. It still names one action.
3. **States.** Walk through first use, normal, failure, and empty. Fill every variable with zero, one, many, and the longest real value.
4. **Truth.** Compare each claim and each button with the behavior in the code.
5. **Removal.** Point to the decision each remaining sentence supports.

Check the layout on a narrow screen and in the longest translation, or report the fit as unverified. Keep interpolation tokens and translation keys unchanged. Return copy grouped by screen, with notes for the team kept apart from the text itself.

## Sources and limits

Accessed 2026-12-22. The rules above are recommendations drawn from these guides, mostly written for English products. Only the items marked as studies report observation of users.

- Apple, [Writing](https://developer.apple.com/design/human-interface-guidelines/writing) and [Alerts](https://developer.apple.com/design/human-interface-guidelines/alerts): verbs on buttons, avoiding "we", describing only the on state, not explaining buttons, and when "OK" is acceptable.
- GOV.UK Design System, [Error message](https://design-system.service.gov.uk/components/error-message/) and [Button](https://design-system.service.gov.uk/components/button/): instructions for missing values, descriptions for broken rules, and one main action per page. Its ban on "please" is specific to English.
- Nielsen Norman Group, [Error-Message Guidelines](https://www.nngroup.com/articles/error-message-guidelines/), [scoring rubric](https://www.nngroup.com/articles/error-messages-scoring-rubric/), [UI Copy](https://www.nngroup.com/articles/ui-copy/), [Confirmation Dialogs](https://www.nngroup.com/articles/confirmation-dialog/), and [Empty States](https://www.nngroup.com/articles/empty-state-interface-design/): naming the next state, two to four words, confirmations losing force through overuse, and misleading empty messages.
- Nielsen Norman Group, [Better Link Labels](https://www.nngroup.com/articles/better-link-labels/): a study. Participants looked at links without the surrounding text and avoided vague ones.
- Shopify, [Polaris error messages](https://github.com/Shopify/polaris-react-archive/blob/main/polaris.shopify.com/content/content/error-messages.mdx), archived: leading with the effect on the person, and linking straight to the fix.
- Chrome DevTools, [How to write UI text](https://chromium.googlesource.com/devtools/devtools-frontend/+show/main/docs/styleguide/ux/writing.md): one idea per sentence, and recovery stated as an action.

The guides disagree about "we". Apple and Polaris avoid it, while Microsoft's [Windows writing style](https://learn.microsoft.com/en-us/windows/apps/design/style/writing-style) recommends it for warmth. Follow the product's existing voice. The threshold of about seven choices is an editorial judgment, not a finding from these sources.
