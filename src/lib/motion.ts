import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CustomEase } from 'gsap/CustomEase';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, CustomEase, SplitText, useGSAP);

// Signature mechanical ease: snappy initial torque, heavy controlled settle.
export const THROTTLE = 'throttle';
if (typeof window !== 'undefined') CustomEase.create(THROTTLE, '0.22, 1, 0.36, 1');

export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

export const prefersMotion = () =>
  typeof window !== 'undefined' && window.matchMedia(MOTION_OK).matches;

// Resolves once the preloader has opened (or immediately when it is skipped).
let releaseIntro: () => void = () => {};
export const introReady: Promise<void> =
  typeof window === 'undefined' ? Promise.resolve() : new Promise(resolve => (releaseIntro = resolve));
export const openIntro = () => releaseIntro();

export { gsap, ScrollTrigger, SplitText, useGSAP };
