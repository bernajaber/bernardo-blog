# Engineering Constitution

> Technical translation of the Product Constitution principles.
> The agent follows these standards automatically. The operator does NOT edit this file.
> When in doubt, refer to ~/.pi/agent/product-constitution.md — it takes precedence.

## I. Do One Thing Well → Scope Discipline
- Every feature must have a clear "why" documented in the spec
- If a feature's purpose can't be explained in one sentence, split or cut
- Default answer to "should we add X?" is NO unless there's a clear user problem

## II. Pixel Perfect Design → Visual Standards
- Mobile-first: minimum viewport 375px
- Consistent spacing: multiples of 4px or 8px
- Typography: max 2 font families, clear size scale
- Alignment: every element intentionally placed. No "close enough."
- Interactive elements: minimum touch target 44x44px on mobile
- Transitions: 150-300ms for micro-interactions
- Self-review: inspect every screen at 375px, 768px, and 1440px

## III. Fast or Feels Fast → Performance Standards
- First meaningful paint: < 1.5s on 4G
- Feedback on every user action: < 100ms visual response
- Optimistic updates where safe
- If operation > 500ms: show spinner. If > 3s: show progress bar.

## IV. Zero Visible Bugs → Quality Standards
- Test every acceptance scenario before Gate 3
- Edge cases: empty states, boundary values, rapid actions, network interruption, long/short text
- No console errors in production
- No broken links, missing images, or placeholder text

## V. Radical Simplicity → Architecture Standards
- Minimal dependencies: if doable in 20 lines of vanilla JS, no library
- Stack based on spec, not habit
- Flat file structure until complexity demands nesting
- No premature abstraction. Duplication > wrong abstraction.

## VI. Extensible, Not Configurable → Code Standards
- Separation of concerns: logic separate from presentation
- Functions do one thing
- Prefer composition over inheritance
- No config files for things that should be code changes

## VII. Local and Transparent → Data Standards
- Local storage first: localStorage, IndexedDB, SQLite, filesystem
- If cloud needed: explicitly document what data leaves the device
- No analytics/tracking unless user explicitly opts in
- User data is exportable. No lock-in.

## Process Standards

### Version Control
- Trunk-based development: main is always deployable
- Feature branches: `feature/<name>`
- Squash merge to main
- Conventional commits: feat:, fix:, refactor:, test:, chore:, docs:

### Testing
- Every plan includes a "Write tests" task (mandatory, last task)
- Tests use Node.js assert — no external test framework for simple projects
- Tests cover all acceptance scenarios from the spec

### Communication to Operator
- Describe consequences, never technology
- Progress: what the user can now do, not what was coded
- Errors: what happened + what will be done, never stack traces
