# Requirements

## Problem
**User:** Hostel mess staff with untouched leftover food, and NGOs that can collect it.
**Current workaround:** The food is thrown away.

**Observations (my experience and what staff told me)**
- When students dislike a meal, about 60 to 70% is left (my estimate).
- Lunch usually has the most left, enough for about 30 people (estimate).
- Food is dumped about 1 hour after breakfast and lunch, and 1 to 2 hours after dinner.
- Staff said they do not know whom to give it to.

**Assumptions (to verify)**
- The warden will allow donation.
- An NGO can collect in time.
- The food can be kept safe until it is served.

**Impact:** Edible food may be wasted when it could feed people.

## Functional requirements

- F01: As a donor or NGO, I want to register and log in so that I can use my account.
  - Given valid details, when I register, then a pending account is created.
  - Failure case: An already-used email shows an error.
- F02: As an admin, I want to approve or reject accounts so that only verified users take part.
  - Given a pending account, when I approve it, then the user can post or claim.
  - Failure case: A non-admin cannot approve accounts.
- F03: As a donor, I want to post, edit or cancel food so that NGOs see correct details.
  - Given an approved donor, when all fields are valid, then the post appears as available.
  - Failure case: A missing quantity or past deadline shows an error. Claimed posts cannot be edited.
- F04: As an NGO, I want to claim food so that I can collect it.
  - Given an available post, when I claim it, then its status becomes claimed.
  - Failure case: If another NGO claimed it first, show "Already claimed".
- F05: As an NGO, I want to cancel my claim so that another NGO can take the food.
  - Given my claim, when I cancel before the deadline, then the post becomes available.
  - Failure case: I cannot cancel another NGO's claim.
- F06: As a donor, I want to confirm pickup with a code so that the right NGO gets the food.
  - Given a claimed post, when the correct code is entered, then its status becomes picked up.
  - Failure case: A wrong code or expired post is rejected.
- F07: As an NGO, I want to mark food as distributed so that the donation is recorded.
  - Given picked-up food, when I mark it, then it appears in history as distributed.
  - Failure case: Food not yet picked up cannot be marked.
- F08: As the system, I want to expire old posts so that nobody claims them.
  - Given an uncollected post, when its deadline passes, then it becomes expired.
  - Failure case: Claiming an expired post is rejected.
- F09: As an admin, I want to remove posts and block users to prevent misuse.
  - Given a reported post, when I remove it, then NGOs no longer see it.
  - Failure case: A blocked user cannot post or claim.

## Quality and access
- N01: Main pages load within 3 seconds with 2,000 registered and 200 concurrent users. Measure with a k6 load test and browser tools.
- N02: A trained donor can post food in under 1 minute. Time 5 test users.
- N03: Simultaneous claims give only one success. Test with two accounts.
- Access: Donors change only their own unclaimed posts. NGOs change only their own claims. Admins manage accounts and posts. Phone numbers are visible only to the donor and claiming NGO. Test each role, including blocked actions.

## Scope
- Required for v1: F01-F09, filtering by area, mobile-friendly pages.
- Deferred: Maps, live notifications, volunteers, ratings and local languages (to keep v1 small). Real food trial (needs warden, NGO and food safety checks).

