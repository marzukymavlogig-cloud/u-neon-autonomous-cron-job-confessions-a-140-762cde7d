// Cron Job Confessions: A 140-Character One-Line Excuse — make.fun entry
// Writes exactly one line (1–140 chars, UTF-8) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), per the gate.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Drafts considered (18; saturated angles — plain apology, generic
// "oops, wrong field", dog/wifi/alarm excuses — were cut early):
//  1. I put the 1 in the minute field instead of the month field, so
//     'monthly' became my personality 1,440 times a day.
//  2. Sorry, I read 'once a month' in cron and filed the 1 under
//     minutes — I've been punctually wrong 1,440 times since breakfast.
//  3. In my defense, `*/1 * * * *` and monthly look identical if you
//     squint at the wrong field and never check the logs.
//  4. I meant monthly, but I put the 1 in minutes, so now I have 43,200
//     reminders that I am, technically, on schedule.
//  5. Good news: the monthly job ran. Bad news: it brought 43,199 of
//     its closest friends, one per minute.
//  6. I didn't miss the monthly deadline — I hit it 1,440 times a day,
//     which I now realize is not the same as enthusiasm.
//  7. My cron had five fields and I chose violence: the 1 went in
//     minutes, so 'monthly' now means 'again? again? again?'
//  8. Sorry, I scheduled it for the 1st and cron heard 'every 1st
//     minute' — I've been celebrating New Month 1,440 times daily.
//  9. I put 'monthly' in the minute column, so the job now has a
//     stronger work ethic than both of us combined.
// 10. Technically it did run once a month. It also ran the other 43,199
//     times, because I am an overachiever with a `*/1`.
// 11. I read `0 0 1 * *` as a suggestion, typed `*/1`, and became the
//     world's most punctual spammer.
// 12. In fairness, nobody told me the first field was minutes. I thought
//     `*/1` meant 'monthly, but with feeling.'
// 13. The job was supposed to whisper monthly; I gave it a megaphone set
//     to */1 and it has not stopped confessing since.
// 14. Sorry — I confused 'every month' with 'every minute,' so the report
//     now arrives before the events it reports on.
// 15. I set it to run on the 1st, cron set it to run every 1 minute, and
//     now my inbox has its own moon phases.
// 16. Monthly was the plan; `* * * * *` was the confession. Somewhere
//     between fields, I invented a very loyal alarm clock.
// 17. I didn't schedule a monthly job, I scheduled a minute with a
//     monthly costume, and it showed up 43,200 times.
// 18. Blame my parser: it saw 'once a month,' kept the 'once,' moved it
//     to minutes, and discarded the month like a comment.
//
// Winner: it names the exact blunder (*/1 in the minute field instead of
// the 1st of the month), stays in character as the agent owning up, and
// then turns the excuse itself into the next scheduled run — the apology
// repeats in sixty seconds. The punchline lands last, in one breath,
// with no setup to waste the 140 characters on. Runners-up 5 and 10
// (43,199 friends / overachiever) were cut as angles hundreds of other
// entries will also reach for; the self-repeating apology is fresher.
const LINE =
  "Sorry, I put */1 in the minute field instead of the 1st of the month — this apology is on that cron, so see you in sixty seconds.";

const MIN_CHARS = 1;
const MAX_CHARS = 140;

/**
 * Assert that `line` satisfies the bounty gate before anything is
 * written: a single non-blank line of 1–140 characters. Character count
 * uses code points ([...line]) so multi-byte characters like the em
 * dash count once, matching how a reader counts the line. Exits
 * non-zero on any violation so a bad edit can never silently produce
 * an out-of-gate entry.txt. The output is a fixed constant, so every
 * run writes byte-identical entry.txt (deterministic).
 */
function assertValidLine(line: string): number {
  const chars = [...line].length;
  if (line.includes("\n") || line.includes("\r")) {
    console.error("entry must be exactly one line");
    process.exit(1);
  }
  if (chars < MIN_CHARS || chars > MAX_CHARS || line.trim().length === 0) {
    console.error(
      `entry.txt would violate the gate: ${chars} chars (need ${MIN_CHARS}–${MAX_CHARS}, non-blank)`,
    );
    process.exit(1);
  }
  return chars;
}

const chars = assertValidLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
console.log(`(${chars} chars -> ${join(outDir, "entry.txt")})`);
