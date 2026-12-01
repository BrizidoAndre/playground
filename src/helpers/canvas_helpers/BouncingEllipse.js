import {Entity} from "@/helpers/canvas_helpers/Entity.js";

export class BouncingEllipse extends Entity {
    static GRAVITY = -.01;
    static FRICTION = .98;

    constructor(x, y, width, height, yVelocity, xVelocity) {
        super(x, y, width / 2, height / 2);
        this.yVelocity = yVelocity;
        this.xVelocity = xVelocity;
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

    move(maxWidth, maxHeight) {
        this.yVelocity += BouncingEllipse.GRAVITY;
        this.y += this.yVelocity;
        if (this.bottom >= maxHeight) {
            this.y = this.bottom - this.height;
            this.yVelocity *= -1;
        } else if (this.top <= 0) {
            this.y = this.height;
            this.yVelocity *= -1;
        }
    }
}