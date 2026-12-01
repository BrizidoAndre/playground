import crazy from '@/images/projects/crazy-balls.png'
import placeholder from '@/images/projects/crazy-balls.png'
import CrazyBall from "@/projects/CrazyBall.vue";

export function getRandomIntInclusive(min, max) {
    const minCeiled = Math.ceil(min);
    const maxFloored = Math.floor(max);
    return Math.floor((Math.random() * (maxFloored - minCeiled + 1) + minCeiled)); // The maximum is inclusive and the minimum is inclusive
}

export const projects = [
    {
        id: 1,
        image: crazy,
        title: 'Crazy balls',
        description: 'Pass the mouse to see them increase in size!',
        slug: 'crazy-balls',
        component: () => import('@/projects/CrazyBall.vue'),
    },
    {
        id: 2,
        image: placeholder,
        title: 'Song colider',
        description: 'See the ball create a song!',
        slug: 'song-colider',
        component: () => import('@/projects/SongColider.vue'),
    },
]

export const sleep = (milliseconds) => new Promise((resolve, reject) => {
    setTimeout(resolve, milliseconds);
})