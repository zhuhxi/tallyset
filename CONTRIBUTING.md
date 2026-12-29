# How an update ships · 一次更新怎么走

Tallyset has one maintainer. The roles below are steps every change goes through, usually carried out by AI agents, not separate people. The maintainer has the final say.

| Step | Role 角色 | What happens | Must be true to move on |
|---|---|---|---|
| 1 | Product 产品 | Opens an issue: what goes wrong at the gym, and for whom | The problem is written down, not just a solution |
| 2 | Design 设计 | Checks it one-handed on a 360 px wide screen | No sideways scrolling; buttons stay where the thumb is |
| 3 | Development 开发 | Makes the smallest change on a branch, with a test | `npm test` passes |
| 4 | QA 测试 | Someone who didn't write the change tries to break it | No known way to lose or misrecord a workout |
| 5 | Release 发版 | Updates the changelog, merges the pull request, tags a version | CI is green; the live page has been opened and checked |

## Rules that don't bend · 不能破的规矩

1. **Never lose a workout.** Old saves and old backups must always load, even after an exercise is removed from the plan.
2. **Never record something the user didn't do.** Double taps, bad numbers and midnight all count.
3. **Never send data anywhere.** No accounts, analytics or third-party scripts.
4. Exercise ids (`squat`, `pull`…) and the storage key `zhengzi-fit-v1` never change.

## Versions

`0.MINOR.PATCH`: MINOR for something you can notice, PATCH for fixes. Every version gets a [changelog](CHANGELOG.md) entry and a GitHub release.
