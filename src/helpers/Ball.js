//  define constants in this
import {getRandomIntInclusive} from "@/helpers/utils.js";

export class Ball {
    static BALL_MAX_SIZE = 5;
    static BALL_MIN_SIZE = 2;
    static MAX_VELOCITY = 15;
    static MIN_VELOCITY = 5;
    static MAX_INCREASE_CLOSE_SIZE = 30;
    static DISTANCE_TO_INCREASE_SIZE = 60;
    static CHANGE_SIZE_VELOCITY = 3;
    static VELOCITY_MULTIPLIER = .2
    static colors = [
        '#6F18B8',
        '#18B8AF',
        '#ACB818',
        '#e85408',
        '#b72cd5',
    ]

    constructor(maxXPosition, maxYPosition) {
        this.xVelocity = getRandomIntInclusive(Ball.MIN_VELOCITY, Ball.MAX_VELOCITY) * (Math.random() > .5 ? Ball.VELOCITY_MULTIPLIER : -Ball.VELOCITY_MULTIPLIER);
        this.yVelocity = getRandomIntInclusive(Ball.MIN_VELOCITY, Ball.MAX_VELOCITY) * (Math.random() > .5 ? Ball.VELOCITY_MULTIPLIER : -Ball.VELOCITY_MULTIPLIER);
        this.size = getRandomIntInclusive(Ball.BALL_MIN_SIZE, Ball.BALL_MAX_SIZE);
        this.originalSize = this.size;
        this.x = getRandomIntInclusive(this.size, maxXPosition - this.size);
        this.y = getRandomIntInclusive(this.size, maxYPosition - this.size);
        this.color = Ball.colors[getRandomIntInclusive(0, Ball.colors.length - 1)]
    }

    get top() {
        return this.y;
    }

    get bottom() {
        return this.y + this.size;
    }

    get left() {
        return this.x;
    }

    get right() {
        return this.x + this.size;
    }

    get middleY() {
        return this.y + (this.size / 2);
    }

    get middleX() {
        return this.x + (this.size / 2);
    }

    checkHit(right, bottom) {
        if (this.right >= right || this.left <= 0) {
            this.xVelocity *= -1;
        }
        if (this.top <= 0 || this.bottom >= bottom) {
            this.yVelocity *= -1;
        }
    }

    getDistanceFromPoint(pointX, pointY) {
        if (!pointX || !pointY) {
            return;
        }
        let difX = Math.abs(pointX - this.middleX)
        let difY = Math.abs(pointY - this.middleY)
        let totalDist = difX + difY;
        if (totalDist < Ball.DISTANCE_TO_INCREASE_SIZE) {
            this.size = Math.min(Ball.MAX_INCREASE_CLOSE_SIZE, this.size + Ball.CHANGE_SIZE_VELOCITY);
        } else {
            this.size = Math.max(this.originalSize, this.size - Ball.CHANGE_SIZE_VELOCITY);
        }
    }
}