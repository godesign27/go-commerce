# GO Mobile Design System

- Read `DESIGN.md` before building or restyling a screen in any GO app. Its principles are in priority order.
- Check `contracts/components.json` for supported components, props, states, and usage before composing a screen.
- Import components from `@go-commerce/mobile-design-system` and load `createGoConfig(<your app's accent>)` once at the Expo app root.
- Use semantic theme roles for colors and shared tokens for geometry. The accent is the only action colour; green and red are status only.
- Buttons are pills (`GoButton`). One primary action per section. Put a screen's main action in `GoGlassFooter`.
- Put `GoBrandMark` on Welcome, every setup step, Home and Plans.
- Keep product copy, navigation, and business logic in the consuming app. Pass callbacks and content through the documented props.
- Update the contract and `DESIGN.md` alongside public component changes, and run `npm run validate` and `npm run typecheck`.
- Adding an accent: add it to `goThemes` in `src/themes` with every role, then run the validation (it checks 4.5:1 contrast in light and dark).
- Use the supplied `skills/tamagui-theme-generator/SKILL.md` for palette previews. Its Emerald Cyber input is copied to `src/themes/emerald-cyber.json`.
