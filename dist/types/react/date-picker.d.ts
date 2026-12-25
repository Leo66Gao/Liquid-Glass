import type { ComponentPropsWithRef } from "react";
import type { Appearance, MaterialKind } from "../protocol";
export interface GlassDatePickerProps extends Omit<ComponentPropsWithRef<"div">, "defaultValue" | "onChange" | "children" | "role"> {
    /** The date, if you keep it yourself. */
    value?: Date;
    /** Default: now. */
    defaultValue?: Date;
    /** Called with the new date. */
    onValueChange?: (value: Date) => void;
    /** What can be picked. Default: "date". */
    mode?: "date" | "time" | "date-time";
    /** The first date that can be picked. */
    min?: Date;
    /** The last date that can be picked. */
    max?: Date;
    /** Language and region of names, order and first weekday, such as "en-GB". Default: the browser's. */
    locale?: string;
    /** Dims it and ignores input. */
    disabled?: boolean;
    /** Submit in forms under this name, as an ISO date and time. */
    name?: string;
    /** Default: the scene's material. */
    material?: MaterialKind;
    /** Light or dark whatever the scene is. Default: the scene's. */
    appearance?: Appearance;
}
/** The weekday a week starts on, 0 for Sunday. */
export declare function firstWeekday(locale?: string): number;
/** The days of a month in weeks, with null where a week belongs to another month. */
export declare function monthGrid(year: number, month: number, first: number): (number | null)[][];
/**
 * A date, a time or both: a field for each that opens a glass panel with a calendar or a wheel.
 * As on an iPhone, choosing keeps the panel open; a press outside closes it.
 */
export declare function GlassDatePicker(props: GlassDatePickerProps): import("react").JSX.Element;
