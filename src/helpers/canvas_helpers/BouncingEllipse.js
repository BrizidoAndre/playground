import {Entity} from "@/helpers/canvas_helpers/Entity.js";
import {cache, getRandomIntInclusive} from "@/helpers/utils.js";

export class BouncingEllipse extends Entity {
    static GRAVITY = .08;
    static FRICTION = .98;
    static MIN_SIZE = 10;
    static MAX_SIZE = 70;
    static COLORS = [
        'red',
        'orange',
        'yellow',
        'green',
        'cyan',
        'purple',
        'indigo',
    ];

    static createRandom(x, y) {
        let size = getRandomIntInclusive(BouncingEllipse.MIN_SIZE, BouncingEllipse.MAX_SIZE);
        return new BouncingEllipse(
            x,
            y,
            size,
            size,
            0,
            0,
        );
    }

    constructor(x, y, width, height, yVelocity, xVelocity) {
        super(x, y, width / 2, height / 2);
        this.yVelocity = yVelocity;
        this.xVelocity = xVelocity;
        this.color = BouncingEllipse.COLORS[this.getCategory()]
    }


    get bottom() {
        return this.y + this.height;
    }

    get top() {
        return this.y - this.height;
    }

    get left() {
        return this.x - this.width;
    }

    get right() {
        return this.x + this.width;
    }

    get size() {
        return this.width + this.height;
    }

    get sound() {
        let audio = new Audio(cache[this.getCategory()]);
        audio.addEventListener('ended', () => {
            audio.pause();
            audio.currentTime = 0;
            audio.src = '';
        })
        return audio;
    }

    getCategory(size = this.size) {
        const count = BouncingEllipse.COLORS.length; // 7 buckets (indices 0 through 6)
        const normalized = (size - BouncingEllipse.MIN_SIZE) / (BouncingEllipse.MAX_SIZE - BouncingEllipse.MIN_SIZE);
        const index = Math.floor(normalized * count);

        // Clamp between 0 and 6 (handles exact MAX_SIZE where normalized === 1)
        return Math.max(0, Math.min(count - 1, index));
    }

    soundHit(yVelocity) {
        let intensity = yVelocity / 10;
        let sound = this.sound;
        sound.volume = intensity;
        if (!sound.paused) {
            sound.pause();
            sound.currentTime = 0;
        }
        sound.play();
    }

    move(maxWidth, maxHeight) {
        const restitution = 0.8;

        this.yVelocity += BouncingEllipse.GRAVITY;
        this.y += this.yVelocity;

        if (this.bottom >= maxHeight) {
            this.y = maxHeight - this.height;

            // Only bounce if moving downward fast enough to overcome one frame of gravity
            if (this.yVelocity > BouncingEllipse.GRAVITY * 2) {
                this.soundHit(this.yVelocity);
                this.yVelocity *= -restitution;
            } else {
                this.yVelocity = 0;
                return false;
            }
        } else if (this.top <= 0) {
            this.y = this.height;
            this.yVelocity *= -restitution;
            this.soundHit(this.yVelocity);
        }
        return true;
    }
}