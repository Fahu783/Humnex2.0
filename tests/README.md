# Test plan

Backend:
- Run `pytest`.
- Add tests for task validation, allowed status transitions, duplicate assignment prevention,
  role permissions and handover verification.

Frontend:
- Add Playwright end-to-end tests for requester and earner journeys.

Do not use real personal information or payment credentials in tests.
