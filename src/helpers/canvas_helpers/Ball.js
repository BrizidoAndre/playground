//  define constants in this
import {getRandomIntInclusive} from "@/helpers/utils.js";
import {Entity} from "@/helpers/canvas_helpers/Entity.js";

export class Ball extends Entity {
    static BALL_MAX_SIZE = 5;
    static BALL_MIN_SIZE = 2;
    static MAX_VELOCITY = 15;
    static MIN_VELOCITY = 5;
    static MAX_INCREASE_CLOSE_SIZE = 15;
    static DISTANCE_TO_INCREASE_SIZE = 50;
    static CHANGE_SIZE_VELOCITY = 3;
    static VELOCITY_MULTIPLIER = .2;
    static colors = [
        '#6F18B8',
        '#18B8AF',
        '#ACB818',
        '#e85408',
        '#b72cd5',
    ]

    constructor(maxXPosition, maxYPosition) {
        const size = getRandomIntInclusive(Ball.BALL_MIN_SIZE, Ball.BALL_MAX_SIZE);
        super(getRandomIntInclusive(size, maxXPosition - size), getRandomIntInclusive(size, maxYPosition - size), size, size);
        this.originalSize = size;
        this.xVelocity = getRandomIntInclusive(Ball.MIN_VELOCITY, Ball.MAX_VELOCITY) * (Math.random() > .5 ? Ball.VELOCITY_MULTIPLIER : -Ball.VELOCITY_MULTIPLIER);
        this.yVelocity = getRandomIntInclusive(Ball.MIN_VELOCITY, Ball.MAX_VELOCITY) * (Math.random() > .5 ? Ball.VELOCITY_MULTIPLIER : -Ball.VELOCITY_MULTIPLIER);
        this.color = Ball.colors[getRandomIntInclusive(0, Ball.colors.length - 1)]
    }

    get isCoordinatesInMiddle() {
        return true;
    }

    get size() {
        return this.width;
    }

    set size(value) {
        this.width = value;
        this.height = value;
    }

    get left() {
        return this.x - this.width;
    }

    get top() {
        return this.y - this.height;
    }

    checkHit(right, bottom) {
        if (this.right >= right) {
            this.x = right - this.size;
            this.xVelocity *= -1;
        } else if (this.left <= 0) {
            this.x = 0 + this.width;
            this.xVelocity *= -1;
        }
        if (this.bottom >= bottom) {
            this.yVelocity *= -1;
            this.y = bottom - this.size;
        } else if (this.top <= 0) {
            this.y = 0 + this.height;
            this.yVelocity *= -1;
        }
    }

    getDistanceFromPoint(pointX, pointY) {
        if (pointX === null || pointY === null) {
            return;
        }
        let difX = Math.abs(pointX - this.middleX)
        let difY = Math.abs(pointY - this.middleY)
        let totalDist = Math.hypot(difX, difY);
        if (totalDist < Ball.DISTANCE_TO_INCREASE_SIZE) {
            this.width = Math.min(Ball.MAX_INCREASE_CLOSE_SIZE, this.width + Ball.CHANGE_SIZE_VELOCITY);
        } else {
            this.width = Math.max(this.originalSize, this.width - Ball.CHANGE_SIZE_VELOCITY);
        }
    }
}