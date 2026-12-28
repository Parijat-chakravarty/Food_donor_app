# Food Donation Platform

A web app to connect hostel messes that have untouched leftover food with NGOs that can collect it.

**Status:** Planning. No working code yet.

## Problem
In my hostel, a lot of food can be left over, especially when students dislike a meal, and it is thrown away. Staff said they don't know whom to give it to.

## How it will work
1. A donor posts the available food and pickup deadline.
2. An approved NGO claims it.
3. The donor confirms pickup with a code.
4. The NGO marks the food as distributed.

## Users
- **Donor:** posts food and confirms pickup
- **NGO:** claims, collects and distributes food
- **Admin:** approves accounts, removes posts and blocks users

## Version 1 features
- Registration, login and account approval
- Create, edit and cancel food posts
- Claim food, with only one NGO per post
- Pickup code, status tracking and automatic expiry
- Donation history

## Proposed tech stack
React, Node with Express, PostgreSQL, session-based login

## Documentation
- [Requirements](requirement.md)
- [Roadmap](roadmap.md)
- [Technology choices](techstack.md)
- [Architecture and data](architecture.md)
- [Decision log](decision.md)
- [Engineering practices](best_practise.md)
- [Progress log](process.md)

## Setup
Instructions will be added once development starts.

## Food safety
This project has not been tested with real food. A real trial needs hostel permission, a suitable receiving group and food safety checks.
