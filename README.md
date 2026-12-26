# The Project
Resolve.ai is a ticketing system that allows users to create tickets and communicate with agents through messages. The system is designed to facilitate efficient issue tracking and resolution.

---

# Core Functionality:

A business customer-support platform where an AI agent can:
- Understand incoming customer queries.
- Retrieve information from company documentation.
- Access customer and order information.
- Draft contextual responses.
- Execute permitted actions through tools.
- Escalate uncertain or sensitive cases to humans.
- Maintain an audit trail of decisions and actions.

---

# Architecture (so far):

```
resolve-ai/
│
├── apps/
│   ├── api/
│   │   └── src/
│   │       ├── controllers/
│   │       ├── routes/
│   │       ├── middleware/
│   │       ├── lib/
│   │       ├── app.ts
│   │       └── server.ts
│   │
│   └── web/
│
├── packages/
│   └── shared/
│
├── prisma/
│   └── schema.prisma
│
├── .env
├── .env.example
├── docker-compose.yml
├── package.json
├── README.md
└── tsconfig.json
```