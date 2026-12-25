import { type ReactNode, type Ref } from "react";
import { type GlassSurfaceOwnProps } from "./surface";
interface Common extends Pick<GlassSurfaceOwnProps, "appearance" | "material" | "specular" | "tint" | "adaptive"> {
    className?: string;
}
interface FieldProps extends Common {
    label?: string;
    placeholder?: string;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    disabled?: boolean;
    ref?: Ref<HTMLInputElement>;
}
export interface GlassSearchFieldProps extends FieldProps {
    /** Start as a magnifier button that opens into the field. Default: false. */
    expandable?: boolean;
    /** Whether it is open, if you keep the state yourself. */
    expanded?: boolean;
    /** Called when it opens or closes. */
    onExpandedChange?: (expanded: boolean) => void;
    /** Grow from the logical end of the field. */
    expandFromEnd?: boolean;
    /** What a screen reader calls the close button. Default: "Close search". */
    closeLabel?: string;
    /** What a screen reader calls the clear button. Default: "Clear search". */
    clearLabel?: string;
    /** Show a blue ring with a softer outer edge while the field has the focus. @default false */
    focusRing?: boolean;
}
export interface GlassComposerProps extends FieldProps {
    /** Called with the message, without spaces around it. Never with an empty one. */
    onSend: (message: string) => void;
    /** What a screen reader calls the send button. Default: "Send". */
    sendLabel?: string;
}
export interface GlassNoticeProps extends Common {
    children: ReactNode;
    action?: {
        label: string;
        onClick: () => void;
    };
    onDismiss?: () => void;
}
export declare function GlassSearchField(props: GlassSearchFieldProps): import("react").JSX.Element;
export declare function GlassComposer(props: GlassComposerProps): import("react").JSX.Element;
export declare function GlassNotice({ children, action, onDismiss, ...glass }: GlassNoticeProps): import("react").JSX.Element;
export {};
