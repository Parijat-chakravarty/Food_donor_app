# Architecture and data

## User journey
Mess donor wants leftover food collected then  posts food tenn NGO claims it then NGO shows pickup code then donor enters code and sees "Picked up" and at last NGO later marks it distributed.

## Request path (claiming food, F04)
1. **Client:** The "Available food" screen has a Claim button. While pending, it is disabled. On error, it shows the reason.
2. **API:** `POST /api/food-posts/:id/claim`. The user is identified by the session cookie and must be an approved NGO. Check the post ID and CSRF token.
3. **Storage:** In one transaction, change the post to `claimed` only if it is `available` and before its deadline, then create the claim and pickup code. If either step fails, save nothing.
4. **Response:**
   - 201: claim created, with the pickup code
   - 401: not logged in
   - 403: not an approved NGO
   - 404: post not found
   - 409: already claimed, expired or unavailable
   - On a network failure, refresh the post status before retrying.

## Other requests
| Action | Method and path | Who |
|---|---|---|
| Register, log in | `POST /api/auth/register`, `POST /api/auth/login` | Anyone |
| Approve, reject or block user | `PATCH /api/users/:id` | Admin |
| List or create posts | `GET`, `POST /api/food-posts` | Approved NGO lists, approved donor creates |
| Edit, cancel or remove post | `PATCH /api/food-posts/:id` | Owner donor (unclaimed), admin removes |
| Cancel claim, mark distributed | `PATCH /api/claims/:id` | Claiming NGO |
| Confirm pickup | `POST /api/claims/:id/pickup` | Donor who owns the post |

## Data model
 Entity,Primary key ,Foreign keys , Constraints 


| users | id | none | unique email; password hash, role and account status required |
| food_posts | id | donor_id then users | type, quantity, veg flag, cooked time, deadline, area, address and status required |
| claims | id | post_id then food_posts, ngo_id then users | pickup code required; only one active claim per post |
| sessions | id | user_id then users | expiry required |

## Relationships and simultaneous updates
- One donor has many food posts.
- One NGO has many claims.
- One post can have many claims over time, but only one that is not cancelled.
- If two NGOs claim together, one succeeds and the other gets 409.
- Update the post and claim statuses together in one transaction.
- Check the deadline on every claim and pickup, even if the expiry job has not run yet.
