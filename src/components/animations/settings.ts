/** Shared motion values. Change these to speed up or calm down the whole site. */
export const EASE = [0.22, 0.8, 0.2, 1] as const;
/** Delay between items that animate in as a group, in seconds. */
export const STAGGER = 0.09;
/** Walkthrough length, as a multiple of the screen height. Larger = slower camera. */
export const WALK_LENGTH = { desktop: 7, mobile: 6 };
/** How quickly the camera catches up with the scroll position, in milliseconds. Larger = softer. */
export const WALK_SMOOTHING = 140;
