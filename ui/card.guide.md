Implement a reusable Grouped Card List component design.

### Design principle

Multiple individual cards should visually appear as a single cohesive group while retaining their independent surfaces, content, and interactions.

Instead of using borders, horizontal dividers, or separators, use a small amount of negative space between each card.

### Corner radius behavior

Define two configurable corner radius tokens:

- Outer radius: 24px
- Inner radius: 6px

Apply corner radii dynamically based on the card's position within the group:

- **First card:** Large top-left and top-right radii, small bottom-left and bottom-right radii.
- **Middle cards:** Small radii on all four corners.
- **Last card:** Small top-left and top-right radii, large bottom-left and bottom-right radii.
- **Standalone card:** Large radii on all four corners.

Automatically calculate the card position based on the number of visible cards. The design must support any number of cards.

### Layout and appearance

- Maintain a consistent 4px vertical gap between cards.
- Use 16px internal padding.
- Make each card occupy the full available width.
- Do not use borders, shadows, or divider lines by default.
- Use the application's surface color for cards.
- Allow the page background to remain visible through the gaps.
- Maintain consistent horizontal content alignment across all cards.
- Support light and dark themes using existing design tokens.
- Allow each card to have independent hover, focus, pressed, selected, and disabled states.

### Component architecture

Create a reusable CardGroup container and CardGroupItem component.

The parent container should automatically manage spacing and position-based corner radii. Individual items should not require manually assigned first, middle, or last position properties.

Expose configurable outer radius, inner radius, gap, padding, and surface color through the design system.

The final result should look like a unified, softly rounded container composed of independent cards, with clean visual separation achieved entirely through spacing and corner geometry.







4. Naming convention for your design system
For the Neup Design System, Standardized pattern:
Element	Name
Design pattern	Segmented Card Group
Parent component	CardGroup
Child component	CardGroupItem
Outer radius token	card-group-radius-outer
Inner radius token	card-group-radius-inner
Spacing token	card-group-gap
This should be a foundational component across settings pages, account management, navigation menus, permissions, notifications, contact lists, and grouped actions throughout the applications.
