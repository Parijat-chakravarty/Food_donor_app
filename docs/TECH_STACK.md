# Technology choices

| Layer | Requirement | Options | Choice | Trade-off |
|---|---|---|---|---|
| Frontend | Mobile-friendly forms and lists (F01 to F07, N02) | React vs plain HTML/JavaScript | React | Reusable components, but more to learn and set up |
| Backend | Role checks, claim and expiry rules (F02 to F09) | Node with Express vs Django | Node with Express | One language across the app, but I must assemble login and admin features myself |
| Database | Users, posts and claims are related; one successful claim (N03) | PostgreSQL vs MongoDB | PostgreSQL | Strong relations and transactions, but schema changes need migrations |
| Login | Secure accounts and roles (F01) | Server sessions vs JWT | Server sessions in an HTTP-only cookie | Easy to revoke for blocked users, but needs session storage and CSRF protection |
| Additional: live updates | NGOs see new posts | Socket.io vs refresh or polling | Defer Socket.io; refresh in v1 | Simpler, but NGOs may see posts late |
| Additional: maps | Find nearby food | Map library vs area filter | Area filter in v1 | Simpler, but less precise |
| Additional: testing | Verify rules and load (N01, N03) | Manual only vs automated tools | Jest for tests, k6 for load | Takes extra time to write |

## Evidence
| Claim to check | Experiment | Result |
|---|---|---|
| Only one claim succeeds | Send two claim requests at the same moment | Not tested |
| Pages load within 3 seconds with 200 concurrent users | k6 load test with 2,000 sample accounts, plus browser page timing | Not tested |
| Free hosting is sufficient | Check current limits and delay after idle time | Not tested |

**Sources:** [React](https://react.dev), [Express](https://expressjs.com), [PostgreSQL transaction isolation](https://www.postgresql.org/docs/current/transaction-iso.html), [k6](https://grafana.com/docs/k6/latest/)

**Reconsider if:**
- Load tests miss the N01 target after fixing queries and indexes.
- Posts expire because NGOs see them late (add notifications).
- I find React or Node too slow to learn for my timeline.
