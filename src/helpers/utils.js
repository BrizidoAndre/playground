import crazy from '@/images/projects/crazy-balls.png'
import collider from '@/images/projects/song-colider.png'
import placeholder from '@/images/projects/crazy-balls.png'
import note0 from "@/audios/448565__tedagame__b0.ogg"
import note1 from "@/audios/448564__tedagame__b1.ogg"
import note2 from "@/audios/448569__tedagame__b2.ogg"
import note3 from "@/audios/448568__tedagame__b3.ogg"
import note4 from "@/audios/448536__tedagame__b4.ogg"
import note5 from "@/audios/448537__tedagame__b5.ogg"
import note6 from "@/audios/448534__tedagame__b6.ogg"
import note7 from "@/audios/448535__tedagame__b7.ogg"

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
        image: collider,
        title: 'Song collider',
        description: 'See the ball create a song!',
        slug: 'song-collider',
        component: () => import('@/projects/SongColider.vue'),
    },
]

export const sleep = (milliseconds) => new Promise(resolve => setTimeout(resolve, milliseconds));

const notes = [
    note0,
    note1,
    note2,
    note3,
    note4,
    note5,
    note6,
    note7,
].reverse();
export const cache = notes.map(n => {
    let audio = new Audio(n)
    audio.playbackRate = 1;
    return audio;
})