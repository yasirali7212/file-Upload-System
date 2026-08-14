/**
 * A tiny class-name merger so components can conditionally compose classes
 * without pulling in an extra dependency like `clsx`.
 */
export function cn(...classes: (string | false | undefined | null)[]) {
    return classes.filter(Boolean).join(' ');
}
