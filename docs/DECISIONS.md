# Decision log

Copy this section for each significant decision. Keep previous entries when a decision changes.

## D01 - Build a food donation platform
- Date and owner: 28 December 2026, [Parijat_Chakravarty]
- Status: accepted
- Context: The project should solve a real problem that I can observe and develop over the long term.
- Alternatives: Food donation platform, clinic queue system
- Choice and reason: Food donation platform. I have seen untouched hostel food thrown away, while small clinics already give tokens and verbal waiting times.
- Consequences: Clear social value, but it depends on willing receivers and safe food handling.
- Revisit when: No suitable receiver is willing or able to collect.

## D02 - Start with my hostel mess
- Date and owner: 28 December 2026, [Parijat_Chakravarty]
- Status: accepted
- Context: Version 1 must be small enough to build and test.
- Alternatives: All donor types at once, or one hostel mess first
- Choice and reason: One hostel mess. I live there, staff said they don't know whom to give food to, and lunch often has the most left (about 30 servings, my estimate).
- Consequences: Easier to study and test, but the design may not suit restaurants or wedding halls.
- Revisit when: The warden refuses or surplus is too rare.

## D03 - Use React, Express, PostgreSQL and server sessions
- Date and owner: 28 December 2026, [Parijat_Chakravarty]
- Status: proposed
- Context: Role-based access (F01 to F09) and only one successful claim per post (N03).
- Alternatives: Plain JavaScript, Django, MongoDB, JWT
- Choice and reason: React, Node with Express, PostgreSQL and sessions, for one language, transaction support and easy blocking of users.
- Consequences: A consistent stack, but login, session storage and CSRF protection need careful setup.
- Revisit when: Learning takes too long or load tests miss N01 after fixes.