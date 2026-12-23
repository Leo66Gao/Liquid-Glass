import {
  GlassActionSheet, GlassActionSheetAction, GlassActionSheetPopup, GlassActionSheetTitle, GlassActionSheetTrigger,
} from "mizu-glass/react";

export default function ActionSheet() {
  return (
    <GlassActionSheet>
      <GlassActionSheetTrigger>Close draft</GlassActionSheetTrigger>
      <GlassActionSheetPopup>
        <GlassActionSheetTitle>Keep this draft?</GlassActionSheetTitle>
        <GlassActionSheetAction>Save draft</GlassActionSheetAction>
        <GlassActionSheetAction variant="destructive">Delete draft</GlassActionSheetAction>
        <GlassActionSheetAction variant="cancel">Cancel</GlassActionSheetAction>
      </GlassActionSheetPopup>
    </GlassActionSheet>
  );
}
