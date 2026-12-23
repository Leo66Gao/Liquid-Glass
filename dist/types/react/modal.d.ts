/** Whether this is inside such a panel, whose own controls keep their color. */
export declare const InsideModal: import("react").Context<boolean>;
export declare function useModal(shown: boolean): void;
/** Whether what this renders is on the page behind an open panel, on an iPhone. */
export declare function useBehindModal(): boolean;
