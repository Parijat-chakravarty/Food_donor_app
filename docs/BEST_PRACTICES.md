# Engineering practices

## Naming and modules
- camelCase for variables and functions (`claimFoodPost`), PascalCase for React components (`FoodPostCard`), snake_case for database fields (`pickup_deadline`).
- Group backend code by feature: `auth`, `users`, `foodPosts`, `claims`.
- Use the same status names everywhere: `available`, `claimed`, `picked_up`, `distributed`, `cancelled`, `expired`.

## Validation and security
- Validate input and permissions on the server, even if the form already checks them.
- Keep credentials in `.env`, add it to `.gitignore` and commit only `.env.example`.
- Hash passwords and never log passwords or pickup codes.
- Claim a post with one atomic database update, only if it is still available and before its deadline.

## Interface states
- Loading: show a loading message and disable the button to prevent double submission.
- Empty: "No food available right now."
- Error: explain what went wrong and keep the typed form data.
- Retry: offer a "Try again" button and refresh the post status before repeating an action.

## Testing
- For each requirement, test success, invalid input and denied access where relevant.
- Always test two NGOs claiming at once (N03) and claiming an expired post (F08).

## Git and review
- Make small commits with clear messages, such as `feat(F04): add food claiming`.
- Review staged changes with `git diff --staged` before committing.
- Explain any AI-generated code in my own words before committing it.

## Verification
No code or commands are configured yet. For now, check document links, scope and consistency across files, including requirement and decision IDs.


<!-- Later, record the real commands here:
- Lint: not configured
- Test: not configured
- Build: not configured -->

