# Project instructions

## General principles

This repository contains a React course, its Slidev presentation, independent exercises and a final project.

Prioritize source code readability, maintainability, consistency and pedagogical quality over implementation speed, code brevity or minimizing the number of generated lines.

Working code is not sufficient. The implementation must remain understandable and maintainable by a human developer.

Follow existing project conventions before introducing new ones.

## Language

- Write source code in English.
- Use English identifiers, filenames, technical comments, example data and internal configuration values.
- Write student-facing explanations, slide content, exercise instructions and presentation notes in French.
- Do not translate technical identifiers or established programming terminology unnecessarily.
- Write natural, concise and direct French. Remove filler and repetition.
- Use simple hyphens for lists. Avoid unnecessary semicolons and long typographic dashes.
- Keep simple information short and retain English technical terms when appropriate.
- Apply concision to educational writing, not source code formatting.

## Code quality

Write code intended to be read and maintained by humans, not compressed code intended for a bundler.

- Use meaningful and explicit identifiers.
- Avoid unnecessary intermediate variables.
- Separate distinct operations with blank lines.
- Keep related operations together.
- Prefer straightforward control flow.
- Expand complex expressions across multiple lines.
- Avoid nested ternary expressions and unnecessarily condensed conditions.
- Format multiple generic parameters on separate lines.
- Format complex function arguments and callbacks across multiple lines.
- Respect the existing indentation and formatting conventions.
- Do not use single-line JSON configurations.
- Do not compress HTML, Vue templates, CSS or TypeScript to save space.
- Do not introduce abstractions unless they solve an actual problem.

For example, prefer:

```typescript
if (
    product.isAvailable
    && product.price > 0
    && selectedCategory === product.category
) {
    displayProduct(product);
}
```

Over a dense equivalent that is harder to inspect.

Prefer explicit, readable formatting for generic declarations:

```typescript
function createResource<
    Data,
    ErrorType,
>(
    loader: () => Promise<Data>,
    onError: (error: ErrorType) => void,
) {
    // Implementation
}
```

These examples illustrate readability expectations. Existing project lint rules remain authoritative regarding exact formatting.

Apply the same quality requirements to educational code examples displayed in the presentation.

## Project architecture

- Preserve the existing pnpm monorepo.
- Use pnpm consistently in commands, documentation, scripts and exercise instructions.
- Do not introduce another package manager.
- Respect the responsibilities of existing packages.
- Keep exercises independently executable and detachable where required.
- Do not modify unrelated files.
- Do not modify lint configurations or shared infrastructure unless explicitly requested.
- Do not introduce dependencies when existing tools are sufficient.

## Slidev architecture

Before implementing a slide, inspect the existing layouts, components, composables and styles.

Identify needs that can be met through composition and those that require a new implementation. Do not recreate existing features or add custom CSS for compositions already supported by available resources.

A Markdown slide should primarily describe its content and structure. It should not contain a large amount of implementation code.

Use, in order of preference:

1. Existing Slidev features.
2. Existing project layouts.
3. Existing project components and CSS classes.
4. Chapter-specific partial components.
5. New reusable layouts or components when genuinely useful.

Creating a dedicated layout is acceptable when it provides a cleaner solution than embedding complex markup in a slide.

Place chapter-specific components and assets in their corresponding chapter directories.

Keep reusable presentation infrastructure outside individual chapters.

Do not duplicate a visual representation that is used by multiple slides. Reuse the same component or asset to preserve consistency.

Encapsulate custom illustrations with their own structure, state or animation in Vue components. Keep Markdown focused on composition. Share functionality when multiple concrete uses are identified, without unnecessarily generalizing the illustrations.

## CSS and visual consistency

The existing theme is the source of truth for the visual identity.

Inspect the following files before writing styles:

- `course/styles/tokens.css`
- `course/styles/layouts.scss`
- `course/styles/components.scss`

Reuse existing classes and CSS custom properties.

Do not recreate colors, typography, spacing, borders or other design properties already defined by the theme.

Do not create a secondary theme inside a chapter.

Add CSS only for requirements not already covered by the existing styles.

- Keep selectors understandable and appropriately namespaced.
- Avoid contradictory rules and unnecessary overrides.
- Avoid excessive specificity.
- Avoid `!important` as a workaround for poor composition.
- Scoped styles are allowed for chapter-specific partial components when encapsulation simplifies maintenance.
- Shared styles and styles directly related to a chapter's composition may be placed in its assets.
- Load global styles through `course/styles/index.ts`: tokens first, then layout and component styles, followed by chapter styles. Slidev discovers this entry automatically.
- Place chapter-wide CSS or SCSS in `chapters/<chapter>/`. Vite eagerly loads these files in path order through the central entry, including files in nested asset directories. Keep their selectors chapter-specific and do not rely on ordering between chapters.
- Do not import styles from slides or components. Component-specific `scoped` styles may remain in their Vue components.
- Avoid duplicate declarations and reuse existing theme classes and tokens before adding styles.
- CSS and SCSS are allowed. Use SCSS when its features improve readability and maintenance.
- Use CSS transitions and animations when they improve comprehension.
- Avoid redundant declarations and duplicated visual implementations.

Do not impose an arbitrary CSS line limit. Instead, ensure that every new rule has a legitimate purpose.

## Visual direction

The presentation should remain sober, lightweight and technically oriented.

Use the existing Excel and VBA courses as references for composition and information density:

- https://zeriix.github.io/slidev-excel-course/
- https://zeriix.github.io/slidev-vba-course/

The design supports the educational content rather than competing with it.

Prefer:

- Clear visual hierarchy.
- Generous, consistent spacing.
- Legible typography.
- Balanced compositions.
- Simple diagrams.
- Meaningful color associations.
- Subtle visual transitions.
- Large, readable code examples.

Avoid:

- Systematic use of cards and bordered containers.
- Decorative elements without pedagogical value.
- Repetition of the same visual composition across unrelated concepts.
- Excessively dense code.
- Unnecessary titles, subtitles and labels.
- Large unused areas caused by poor layout composition.
- Repeating the word React when the context already makes it obvious.

A simple slide containing an illustration and a few explanations can be preferable to a complex custom layout.

Adapt illustration and text sizes to the available space, balance and sufficiently space content areas, and vertically center groups when useful. Avoid unused space caused by poor distribution without filling space decoratively. Prioritize readability at a distance.

Use native syntax highlighting for code. Use TwoSlash when type information provides pedagogical value.

Do not manually recreate syntax highlighting with individual styled spans.

## Interactive illustrations

Prefer static compositions for future slides unless an interactive simulation genuinely helps explain a mechanism.

Interactive illustrations must explain a concept or demonstrate a behavior.

Use simple wireframes and abstract representations when realistic interfaces do not provide additional educational value.

Keep the visual language consistent across interaction states.

Transitions should be smooth, restrained and meaningful.

When displaying component boundaries or nested structures:

- Preserve the relationship between the original and transformed representations.
- Reserve enough space for outlines and labels.
- Prevent overlapping labels and borders.
- Use spacing and visual differentiation to communicate hierarchy.

Support reversible interactions and navigation through presentation steps.

Avoid introducing complex animation libraries for effects achievable with Vue, CSS, SVG or native Slidev features.

## Presentation notes

Presentation notes are optional and use the native Slidev HTML comment syntax. They complement the visible slide for students revising independently. Omit notes when there is no useful complementary information.

Include information only when it provides useful knowledge not sufficiently expressed on the slide. Relevant content includes complementary definitions, historical context, important technical details, practical advice, specific pitfalls, answers to pertinent student questions and official documentation links.

Exclude paraphrases, line-by-line explanations, descriptions of self-explanatory code, routine reminders of programming fundamentals, course proceedings, the instructor's teaching intentions and information added merely to fill the notes. Students have already studied programming and web development; do not systematically reteach JavaScript, TypeScript, HTML or CSS fundamentals.

Prefer short, self-contained and actionable information. Use short lists and categories such as Tips, Définitions, Attention or Documentation when useful. Do not create artificial categories or impose a minimum amount of information.

Keep only what students need to remember. Prefer concise, well-spaced lists when they improve readability, and avoid semicolons in presentation notes.

Include important spoken information absent from the slide, while keeping notes structured and concise. Do not paraphrase illustrations or explain examples line by line. Link relevant concepts and APIs to official documentation; use `TheDocumentation` for visible links and prefer current React 19 documentation on react.dev.

## Pedagogical progression

Introduce concepts when they become necessary to solve a problem.

For each new concept, ensure the visible content or notes explain what it is, what it is for, when to use it and its limits. Use these questions as a design checklist, not a required writing format.

Do not introduce later concepts merely to provide an overview of available technologies.

Use TypeScript and TSX for React programming examples.

Maintain continuity between explanations, illustrations, demonstrations and exercises.

Do not introduce architectural requirements before they have been taught.

Respect the requested scope and duration of exercises.

## Implementation and validation

Implement only the requested slides or resources.

Do not continue to subsequent slides without authorization.

Adapt verification to the nature and complexity of the change. Review source readability and consistency, and check whether existing resources can replace new code.

For a simple slide composed exclusively from existing layouts and components, review its composition, frontmatter and properties. Do not systematically start Slidev, run Playwright or produce screenshots.

For a new illustration, interaction, animation or complex visual composition, perform targeted visual checks when needed. Check significant states, presentation-scale readability and visible defects. Group checks in one session and avoid repeated screenshots without significant changes. A successful build does not constitute visual validation.

Run only technical checks relevant to the modified files, grouped at the end of the task. Do not repeat commands whose results remain valid or systematically run a full build for Markdown content changes. Prefer a considered implementation over repeated corrections. Never claim a check was performed when it was not; report relevant checks that could not be performed.

Do not make unsolicited architectural changes or start unrelated improvements.
