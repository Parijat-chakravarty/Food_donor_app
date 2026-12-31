# Roadmap

## Foundation
- [ ] Agree on users, requirements and release boundaries.
- [ ] Review data design and technology trade-offs.
- [ ] Commit all ten Markdown files and verify the commit.

## First release (about 1 month, sample data only)

**Smallest complete journey:** 
A donor posts food, an approved NGO claims it, the donor confirms pickup with a code and the NGO marks it distributed.

- [ ] Week 1: Registration, login and account approval (F01, F02)
- [ ] Week 2: Create, edit and cancel food posts (F03)
- [ ] Week 3: Claim, cancel claim, pickup, distribution and expiry(F04 to F08)
- [ ] Week 4: Remove posts and block users (F09),test and deploy.

**Demonstration that proves it works:**
- One donation goes from available to distributed using test accounts.
- Two NGOs claim the same post and only one succeeds (N03).
- An expired post cannot be claimed (F08).
- A user cannot perform another role's actions.

**Before calling it complete**
- [ ] Time a trained donor posting food (N02)
- [ ] Load test with 200 concurrent users (N01)

## Later versions
| Feature | User benefit | Evidence needed to prioritise it |
|---|---|---|
| Real trial with one mess and NGO | Food reaches people | Warden approval, willing NGO, food safety rules checked |
| Live notifications | NGOs hear sooner | Posts expire because NGOs see them late |
| Map view | Easier to find food | NGOs struggle to locate donors |
| Volunteer pickup | More food collected | NGOs cannot collect due to lack of people |
| Meal feedback | Less food wasted | Leftovers are linked to disliked meals |
| More donor types | More food shared | The mess trial works and others ask to join |
| Local languages | Easier to use | Users struggle with English.