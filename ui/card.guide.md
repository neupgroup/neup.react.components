# Neup Design System — Segmented Card Group

Implement a reusable, dynamically segmented Grouped Card List component.

## 1. Design Principle

Multiple individual cards should visually appear as a single cohesive group while retaining their independent surfaces, content, states, and interactions.

Instead of using borders, horizontal dividers, or separators, use negative space between individual cards.

The grouping structure must be dynamic, allowing cards to visually detach and rejoin their groups based on their expansion state.

## 2. Corner Radius Behavior

Define two configurable corner radius tokens:

- Outer radius: 24px
- Inner radius: 6px

Apply corner radii dynamically based on the card's position within its current visual group:

- **First card:** Large top-left and top-right radii, small bottom-left and bottom-right radii.
- **Middle cards:** Small radii on all four corners.
- **Last card:** Small top-left and top-right radii, large bottom-left and bottom-right radii.
- **Standalone card:** Large radii on all four corners.
- **Detached expanded card:** Large radii on all four corners.

Automatically calculate card positions based on visible cards and their current grouping structure.

The design must support any number of cards.

## 3. Layout and Appearance

- Maintain a consistent 4px vertical gap between normally grouped cards.
- Maintain a 12px vertical separation gap between independent groups and detached expanded cards.
- Use 16px internal padding.
- Make each card occupy the full available width.
- Do not use borders, shadows, or divider lines by default.
- Use the application's surface color for cards.
- Allow the page background to remain visible through the gaps.
- Maintain consistent horizontal content alignment across all cards.
- Support light and dark themes using existing design tokens.
- Allow independent hover, focus, pressed, selected, expanded, and disabled states.

## 4. Dynamic Group Segmentation

Cards may contain expandable content, nested actions, forms, additional information, settings, or other interactive elements.

When an expanded card's height exceeds two times its original collapsed height, the card must automatically detach from its existing visual group.

**Expansion threshold:**

Expanded height > Collapsed height × 2

When the threshold is exceeded:

- Convert the expanded card into a standalone visual card.
- Apply the outer corner radius to all four corners.
- Increase the vertical gap before and after the expanded card from 4px to 12px, wherever adjacent cards exist.
- Split the remaining cards into independent visual groups.
- Recalculate the first, middle, last, and standalone positions within each resulting group.
- Preserve the original order, content, and interactions of all cards.

Cards that expand without exceeding the configured threshold should remain within their original visual group.

### Scenario A — Default Group

    Group 1
        Card 1 — First
        Card 2 — Middle
        Card 3 — Middle
        Card 4 — Last

All cards are separated by the standard 4px gap.

### Scenario B — Middle Card Expanded

    Group 1
        Card 1 — Standalone

    [12px separation]

    Card 2 — Detached Expanded Card

    [12px separation]

    Group 2
        Card 3 — First
        Card 4 — Last

### Scenario C — Last Card Expanded

    Group 1
        Card 1 — First
        Card 2 — Middle
        Card 3 — Last

    [12px separation]

    Card 4 — Detached Expanded Card

### Scenario D — First Card Expanded

    Card 1 — Detached Expanded Card

    [12px separation]

    Group 1
        Card 2 — First
        Card 3 — Middle
        Card 4 — Last

### Scenario E — Multiple Cards Expanded

    Card 1 — Standalone

    [12px separation]

    Card 2 — Detached Expanded Card

    [12px separation]

    Card 3 — Detached Expanded Card

    [12px separation]

    Group 1
        Card 4 — First
        Card 5 — Last

Adjacent detached cards must use a single separation gap rather than combining two gaps.

## 5. Automatic Group Restoration

When a detached card collapses or returns to a height within the configured expansion threshold:

- Automatically merge it back into its original visual group.
- Restore the standard 4px gap.
- Recalculate all affected corner radii.
- Merge adjacent visual groups wherever applicable.
- Preserve component state, focus, and content.

Detachment must be purely visual. Cards should remain part of their original logical CardGroup container.

## 6. Animation and Transition Behavior

Group segmentation and restoration should feel continuous and natural.

Animate changes to:

- Card height
- Corner radii
- Vertical spacing
- Expandable content visibility

Use the application's existing motion tokens, with a recommended transition duration of 200–250ms.

Avoid abrupt layout jumps, unnecessary component remounting, flickering, and loss of keyboard focus.

Respect reduced-motion accessibility preferences.

## 7. Component Architecture

Create two reusable components:

**CardGroup**

Responsible for:

- Managing visible cards.
- Calculating card positions.
- Managing normal and expanded spacing.
- Detecting detached cards.
- Dynamically calculating visual group boundaries.
- Restoring original grouping structures.
- Applying design system tokens.

**CardGroupItem**

Responsible for:

- Rendering independent card content.
- Managing interaction and expansion states.
- Reporting its collapsed and expanded dimensions when necessary.
- Supporting independent actions and nested content.
- Applying position-based corner radii determined by the parent.

Individual cards must not require manually assigned first, middle, last, or standalone position properties.

## 8. Design System Tokens

| Token | Default value |
|---|---|
| card-group-radius-outer | 24px |
| card-group-radius-inner | 6px |
| card-group-gap | 4px |
| card-group-separation-gap | 12px |
| card-group-padding | 16px |
| card-group-surface | Application surface token |
| card-group-expansion-threshold | 2 |
| card-group-transition-duration | 250ms |

All tokens must be configurable through the Neup Design System.

## 9. Behavioral Rules

- Hidden cards must not participate in visual position calculations.
- Disabled cards remain part of their visual group when visible.
- Selected, focused, or hovered cards must not detach solely because of their interaction state.
- Expansion-based detachment must use the individual card's collapsed height as its reference.
- Do not introduce additional separation gaps at the beginning or end of the entire CardGroup.
- Support multiple expanded cards simultaneously.
- Support dynamically added, removed, filtered, and reordered cards.
- Do not allow spacing or corner changes to interfere with card interactions.

## 10. Standardized Naming Convention

| Element | Name |
|---|---|
| Design pattern | Segmented Card Group |
| Dynamic behavior | Dynamic Group Segmentation |
| Parent component | CardGroup |
| Child component | CardGroupItem |
| Normal visual group | Card Segment |
| Separated expanded card | Detached Card |
| Restoration behavior | Group Restoration |

## 11. Application-Wide Usage

This should be a foundational component across the Neup ecosystem, including:

- Settings pages
- Account management
- Navigation menus
- Permissions
- Notifications
- Contact lists
- Grouped actions
- Expandable forms
- Document lists
- Configuration panels
- Accordion interfaces

The final result should behave as an adaptive, softly rounded container composed of independent cards that automatically reorganize their visual grouping based on content expansion, using only negative space and corner geometry to establish visual hierarchy.


## Motion Design — Fluid Expansion and Group Segmentation

The Segmented Card Group must use continuous, coordinated motion transitions when cards expand, detach, collapse, or rejoin their original visual groups.

The interaction should feel like a physical card growing in size and naturally pushing neighboring cards away, rather than an instantaneous change between two layouts.

### 1. Expansion Animation

When a card expands beyond the configured expansion threshold:

- Gradually increase the height of the active card.
- Simultaneously increase the spacing before and after the active card.
- Smoothly move surrounding cards to accommodate the expanding surface.
- Gradually transform the active card's inner corner radii from 6px to 24px.
- Animate the corner radii of neighboring cards to establish the newly formed visual groups.
- Progressively reveal the expanded content using a combination of height expansion and opacity.

All these transformations must occur together as one coordinated animation, rather than as separate sequential layout changes.

### 2. Spatial Continuity

The active card must retain its original visual identity and horizontal alignment throughout the transition.

The card should appear to grow from its existing surface, not disappear and reappear as a new component.

Surrounding cards must smoothly translate to their new positions according to the expanding card's dimensions.

Avoid instantaneous repositioning, layout snapping, content flickering, component replacement, or artificial scaling of text.

### 3. Collapse Animation

When an expanded card collapses, reverse the expansion animation naturally.

- Gradually reduce the card's height.
- Smoothly decrease the surrounding separation gaps.
- Move neighboring cards back toward their original positions.
- Interpolate corner radii back to their appropriate grouped values.
- Fade and conceal expanded content.
- Visually merge the independent segments back into a unified group.

The collapse should feel like the detached card is returning to and reconnecting with its original group.

### 4. Animation Timing

Use a smooth, decelerating motion curve that begins responsively and settles naturally.

Recommended defaults:

| Motion property | Value |
|---|---|
| Layout transition duration | 400ms |
| Content opacity duration | 250ms |
| Easing curve | cubic-bezier(0.22, 1, 0.36, 1) |
| Normal gap | 4px |
| Expanded separation gap | 12px |
| Outer radius | 24px |
| Inner radius | 6px |

The expansion threshold should be evaluated against the target expanded height before starting the transition, preventing abrupt segmentation halfway through the animation.

### 5. Animation Architecture

- Animate actual layout dimensions rather than visually scaling the entire card.
- Use layout-aware animation techniques to smoothly reposition neighboring cards.
- Support interruptible and reversible animations.
- When a user collapses a card during expansion, continue from its current animated state instead of restarting.
- Preserve component identity, focus, and internal state.
- Support simultaneous expansion and collapse of multiple cards.
- Respect reduced-motion accessibility preferences.

### 6. Design System Motion Tokens

| Token | Default |
|---|---|
| card-group-motion-duration | 400ms |
| card-group-motion-easing | cubic-bezier(0.22, 1, 0.36, 1) |
| card-group-content-fade-duration | 250ms |

### 7. Intended Experience

The interaction must feel fluid, spatially consistent, responsive, and physically connected.

A card should grow, separate, and push its surroundings away when expanded. When collapsed, it should shrink, move back, and seamlessly reconnect with its original group.

The animation should communicate the relationship between the original grouped state and the expanded independent state.