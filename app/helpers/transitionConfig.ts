import gsap from 'gsap';
import {useTransitionComposable} from '~/composables/transition-composable';

const {toggleTransitionComplete} = useTransitionComposable();


const pageTransition = {
    name: 'page-transiton',
    mode: 'out-in',
    onEnter: (el: any, done: any) => {
        gsap.set(el, {autoAlpha: 0, scale: 0.8, xPercent: -100});
        gsap
            .timeline({
                paused: true,
                onComplete() {
                    toggleTransitionComplete(true);
                    done();
                },
            })
            .to(el, {autoAlpha: 1, xPercent: 0, duration: 0.4})
            .to(el, {scale: 1, duration: 0.4})
            .play();
    },
    onLeave: (el: any, done: any) => {
        toggleTransitionComplete(false);
        gsap
            .timeline({paused: true, onComplete: done})
            .to(el, {scale: 0.8, duration: 0.3})
            .to(el, {xPercent: 100, autoAlpha: 0, duration: 0.3})
            .play();
    },
};

export default pageTransition;
