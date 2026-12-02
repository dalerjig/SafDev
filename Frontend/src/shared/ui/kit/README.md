# SafDev local UI kit

Components depend only on React, TypeStyle and files within this directory.
Use direct imports without index.ts. Application layouts and chat data stay outside the kit.

## Reading order

1. theme.ts: light/dark palettes, CSS color variables, spacing and radii.
2. UiProvider.tsx: applies theme variables and typography. mode selects the palette, theme overrides colors, and locale sets the container language. Application Zustand stores control the selected theme/language outside the kit.
3. Flow.tsx and Header.tsx: layout primitives. ChatLayout controls viewport size and chat columns.
4. Input.tsx, Textarea.tsx and Button.tsx: styled native controls forwarding native props.
5. ListItem.tsx: a generic row with icon, title, description, label, selected and optional onSelect props.
6. Icon.tsx: CSS user/search/more/menu icons. Tooltip.tsx displays hover/focus hints.
7. ToastProvider.tsx and Toast.tsx: notifications. Pass translated error/success/close labels from the application. Messages may be strings or functions evaluated when rendered, allowing an open notification to follow the current language.

Declare/export components with export const ComponentName; use named imports and place styles below components.
Inline styles are reserved for dynamic CSS variables such as theme colors, gap and icon size.
Add variants and components only when the application needs them.

## Application integration

App passes the selected theme and language to UiProvider and translated notification labels to ToastProvider.
Application translation dictionaries, enum keys and reactive hooks live in shared/i18n outside the kit.
ChatMenu switches theme/language, opens user lookup by public ID and displays the API-backed contact list. The application composes contact search with an add-contact action; contact views reuse Button, Input, Icon, ListItem and Toast. The chat list still uses mock data.
Conversation uses Header, Flow, Icon, Button and Textarea. Local message handling remains outside the kit.

## Future package

Move this directory into a package, declare React as a peer dependency and configure build/exports.
The kit does not import application aliases, assets, stores or translation dictionaries.
Package build and publication are not configured yet.

## Verification

The agent has not run the application, tests, lint, build or formatter for these changes.
The user checks appearance, scrolling, text input, theme/language switching and tooltips.
