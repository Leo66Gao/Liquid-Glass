import {
  GlassDialog, GlassDialogAction, GlassDialogActions, GlassDialogClose, GlassDialogDescription, GlassDialogPopup,
  GlassDialogTitle, GlassDialogTrigger,
} from "mizu-glass/react";

export default function Dialog() {
  return (
    <GlassDialog role="alertdialog">
      <GlassDialogTrigger>Delete photo</GlassDialogTrigger>
      <GlassDialogPopup>
        <GlassDialogTitle>Delete this photo?</GlassDialogTitle>
        <GlassDialogDescription>You can't undo this.</GlassDialogDescription>
        <GlassDialogActions>
          <GlassDialogClose>Cancel</GlassDialogClose>
          <GlassDialogAction variant="destructive">Delete</GlassDialogAction>
        </GlassDialogActions>
      </GlassDialogPopup>
    </GlassDialog>
  );
}
