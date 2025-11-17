// This file helps TypeScript understand modules loaded from a CDN via import maps.

// Solves "Cannot find module 'react'" and related errors by declaring the modules.
declare module 'react' {
    export type ReactNode = any;
    export type FC<P = {}> = (props: P) => any;
    export type KeyboardEvent<T = any> = any;
    export type ChangeEvent<T = any> = any;
    // Fix: Add FocusEvent to solve missing type error in RechargeForAnotherAccount.tsx
    export type FocusEvent<T = any> = any;
    export type RefObject<T> = { current: T | null };

    export function useState<S>(initialState: S | (() => S)): [S, (newState: S | ((prevState: S) => S)) => void];
    export function useMemo<T>(factory: () => T, deps?: readonly any[] | undefined): T;
    export function useEffect(effect: () => void | (() => void), deps?: readonly any[] | undefined): void;
    export function useRef<T>(initialValue: T): RefObject<T>;
    export function useRef<T>(initialValue: T|null): RefObject<T>;
    export function useRef<T = undefined>(): RefObject<T | undefined>;

    // Fix: Add StrictMode and Fragment to solve missing property errors.
    export const StrictMode: any;
    export const Fragment: any;
}

declare module 'react-dom/client' {
    export interface Root {
        render(children: any): void;
        unmount(): void;
    }
    export function createRoot(container: Element | DocumentFragment | null): Root;
}

declare module 'react/jsx-runtime' {
    const jsx: any;
    const jsxs: any;
}

// Solves JSX-related errors like "JSX element implicitly has type 'any' because no interface 'JSX.IntrinsicElements' exists."
// by providing the necessary global JSX namespace.
declare namespace JSX {
    interface IntrinsicElements {
        // Allows any standard HTML tag to be used in JSX without causing a type error.
        [elemName: string]: any;
    }
}