export interface Page {
  readonly id: string;
  readonly title: string;
  readonly about: string;
  readonly photo: "pier" | "summit" | "cove" | "stars";
  /** Worth knowing, one sentence each. */
  readonly notes: readonly string[];
  /** Interfaces whose props are listed, from `virtual:props`. */
  readonly props: readonly string[];
}

/** One page per component. Its demo is the file of the same name in `demos`. */
export const SECTIONS: readonly { readonly title: string; readonly pages: readonly Page[] }[] = [
  {
    title: "Glass",
    pages: [
      { id: "surface", title: "Surface", photo: "pier", about: "Glass behind anything: a card, a bar, a panel.",
        notes: ["Use `as` or `render` to turn an element you already have into glass.", "Give it no background, border or shadow of your own. The glass draws all three."],
        props: ["GlassSurfaceOwnProps"] },
      { id: "text", title: "Text", photo: "summit", about: "Letters and numbers made of glass, like a Lock Screen clock.",
        notes: ["It uses the element's own font. Large and heavy works best.", "It is clear glass unless you set `material`. Over a busy photo, a white `tint` makes it easier to read.", "It is still real text: screen readers, copying and page search all work."],
        props: ["GlassTextOwnProps"] },
      { id: "group", title: "Group", photo: "cove", about: "Pieces of glass that melt together when they come close.",
        notes: ["Round pieces join at about half the `spacing`, as on macOS and iOS.", "Capsules that only touch keep a small dent between them. Overlap them for one straight shape: 10 px is enough for buttons.", "The whole group is drawn at once, so it also costs less than separate pieces."],
        props: ["GlassGroupProps"] },
      { id: "morph", title: "Morph", photo: "summit", about: "One piece of glass that splits into several, and back.",
        notes: ["The room for the open layout is kept, so nothing around it moves.", "Set `gap` above `spacing` to keep the pieces apart once they are out."],
        props: ["GlassMorphProps", "GlassGroupProps"] },
    ],
  },
  {
    title: "Controls",
    pages: [
      { id: "button", title: "Button", photo: "pier", about: "A real button made of glass. Press it and it answers.",
        notes: ["A mouse press grows it and lights it around the pointer. A finger stretches it.", "Use `variant=\"prominent\"` for the main action, once per view."],
        props: ["GlassButtonProps", "GlassToggleButtonProps"] },
      { id: "switch", title: "Switch", photo: "cove", about: "On or off. The thumb turns to glass while you hold it.",
        notes: ["Drag it or click it. Space works too."], props: ["GlassSwitchProps"] },
      { id: "slider", title: "Slider", photo: "stars", about: "A value along a line, with a thumb that lifts into a lens.",
        notes: ["It glides between fine steps, and only the value is rounded. With `ticks` it snaps.", "It takes the width you give it."], props: ["GlassSliderProps"] },
      { id: "stepper", title: "Stepper", photo: "cove", about: "Plus and minus, for small numbers.",
        notes: ["Show the value beside it: the buttons don't.", "Shift-click moves ten steps."], props: ["GlassStepperProps"] },
      { id: "segmented", title: "Segmented", photo: "summit", about: "Pick one of a few, all in view.",
        notes: ["Drag the selection, or press a segment. It lands where you let go.", "Use `kind=\"radio\"` for a choice. Leave it out for tabs."], props: ["GlassSegmentedProps", "GlassSegmentedItemProps"] },
      { id: "select", title: "Select", photo: "cove", about: "Pick one of many from a list.",
        notes: ["On a phone, press it, slide to an option and let go.", "Give it a `name` to send it with a form."], props: ["GlassSelectProps", "GlassSelectTriggerProps", "GlassSelectPopupProps", "GlassSelectOptionProps"] },
      { id: "date-picker", title: "Date picker", photo: "summit", about: "A date, a time or both.",
        notes: ["Names, order and the 12 or 24 hour clock follow `locale`.", "It has the iPhone's look on a Mac too."], props: ["GlassDatePickerProps"] },
      { id: "color-picker", title: "Color picker", photo: "stars", about: "A wheel of hue and saturation.",
        notes: ["`onValueChange` runs while you drag, `onValueCommit` once you let go."], props: ["GlassColorPickerProps"] },
      { id: "fields", title: "Search and compose", photo: "pier", about: "A search field and a message box.",
        notes: ["Escape clears the search.", "Return or the button sends the message and empties the box."], props: ["GlassSearchFieldProps", "GlassComposerProps"] },
    ],
  },
  {
    title: "Bars",
    pages: [
      { id: "tab-bar", title: "Tab bar", photo: "cove", about: "A phone's main navigation. Drag the selection across it.",
        notes: ["Pass `minimizeOnScroll` to fold it away while the page scrolls down.", "It can hold search (`search`) and a small player (`accessory`)."], props: ["GlassTabBarProps", "GlassTabProps"] },
      { id: "toolbar", title: "Toolbar", photo: "pier", about: "A row of tools on one piece of glass.",
        notes: ["A spacer splits it into separate pieces.", "Arrow keys move between the tools."], props: ["GlassToolbarProps", "GlassToolbarSpacerProps"] },
      { id: "navigation-bar", title: "Navigation bar", photo: "summit", about: "A large title that shrinks as you scroll.",
        notes: ["Put it first inside the element that scrolls."], props: ["GlassNavigationBarProps"] },
      { id: "sidebar", title: "Sidebar", photo: "stars", about: "Navigation down the side, for wide windows.",
        notes: ["Give an item an `href` to make it a link."], props: ["GlassSidebarProps"] },
      { id: "page-control", title: "Page control", photo: "cove", about: "Dots for the page you are on.",
        notes: ["Press a side, or drag along the dots.", "On an iPhone it has no glass unless you set a `material`."], props: ["GlassPageControlProps"] },
      { id: "inspector", title: "Inspector", photo: "summit", about: "Details about what is selected, beside it.",
        notes: ["You decide when it shows. `onClose` adds the close button."], props: ["GlassInspectorProps"] },
    ],
  },
  {
    title: "Pop-ups",
    pages: [
      { id: "menu", title: "Menu", photo: "pier", about: "Actions behind a button.",
        notes: ["On a phone it grows out of the button. Press, slide to a row and let go to choose it.", "Type the first letters of a row to jump to it."], props: ["GlassMenuProps", "GlassMenuPopupProps", "GlassMenuItemProps", "GlassMenuSubmenuProps"] },
      { id: "context-menu", title: "Context menu", photo: "cove", about: "Actions for the thing under the pointer.",
        notes: ["Right-click with a mouse, hold with a finger, or press the menu key.", "Don't hide an action only here: many people never find it."], props: ["GlassContextMenuTriggerProps", "GlassMenuPopupProps"] },
      { id: "split-button", title: "Split button", photo: "summit", about: "One main action, with others behind an arrow.",
        notes: ["Its menu takes the same items as a menu."], props: ["GlassSplitButtonProps"] },
      { id: "popover", title: "Popover", photo: "stars", about: "A small panel that points at its button.",
        notes: ["The tip is the same piece of glass as the panel.", "Give it a title, or an `aria-label`."], props: ["GlassPopoverPopupProps"] },
      { id: "dialog", title: "Alert", photo: "pier", about: "A question that has to be answered first.",
        notes: ["`role=\"alertdialog\"` is for warnings. Leave it out for an ordinary dialog."], props: ["GlassDialogProps", "GlassDialogPopupProps", "GlassDialogActionProps"] },
      { id: "action-sheet", title: "Action sheet", photo: "cove", about: "A few choices about one thing.",
        notes: ["On an iPhone it opens from its button and leaves Cancel out: a tap outside cancels."], props: ["GlassActionSheetPopupProps", "GlassActionSheetActionProps"] },
      { id: "sheet", title: "Sheet", photo: "summit", about: "A panel from the bottom that you drag to size.",
        notes: ["`detents` are the heights it stops at, as shares of the screen."], props: ["GlassSheetPopupProps"] },
      { id: "edit-menu", title: "Edit menu", photo: "stars", about: "Cut, Copy and Paste over selected text.",
        notes: ["Pass a selection's `getBoundingClientRect()` as `at`."], props: ["GlassEditMenuProps"] },
      { id: "notifications", title: "Notifications", photo: "pier", about: "Messages in a corner that stack up.",
        notes: ["Newest first. You decide how long they stay."], props: ["GlassNotificationStackProps", "GlassNotificationProps"] },
    ],
  },
];

export const PAGES = SECTIONS.flatMap(({ pages }) => pages);
