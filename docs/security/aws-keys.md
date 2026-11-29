# AWS keys: decision record

Owner decision: Asaf, 2026-11-29 20:27 (relay tasks T-0061 / T-0062).

Background: during T-0057 the two AWS key pairs from the site's `.env` files were
accidentally sent to GitHub's login check. T-0061 mapped what each key does.
This file records the owner's decision on each key.

## Key 1: `AWS_ACCESS_KEY_ID` (IAM user `ses-mailer`, SES, eu-north-1)

**Decision: KEEP AS IS. Do not rotate, do not change, do not touch.**

- Do **not** flag or propose this key for rotation again, including in reviews,
  security checks or follow-ups to the T-0057 incident. The owner has accepted it.
- It is the CRM's live production email key (same key in talCRM `.env.prod`).
  The website no longer uses it.

## Key 2: `GITHUB_ACTIONS_AWS_*` (IAM user `github-actions-deploy`, eu-west-1)

**Decision: approved for deletion.** Asaf deletes it himself in the AWS IAM console.

- Unused since the site moved to Vercel (old S3 deploy step and bucket are gone).
- Neither key has IAM permissions, and no other AWS credentials exist on the dev
  machine, so Claude cannot delete it.
- After deletion, the `GITHUB_ACTIONS_AWS_*` entries in local `.env` files and any
  GitHub repo secrets with those names are dead and can be removed.
