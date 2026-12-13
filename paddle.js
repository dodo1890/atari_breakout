const r = require("raylib");

const drawPaddle = ({ color, ...rec }) => {
    r.DrawRectangleRec(rec, color);
};

const keepInsideScreen = (paddle, width) => {
    if (paddle.x < 0) {
        paddle.x = 0;
    }
    if (paddle.x > width - paddle.width) {
        paddle.x = width - paddle.width;
    }
};

const movePaddle = (paddle) => {
    if (r.IsKeyDown(r.KEY_LEFT)) {
        paddle.x -= paddle.velocity.x;
    }
    if (r.IsKeyDown(r.KEY_RIGHT)) {
        paddle.x += paddle.velocity.x;
    }
};

const update = (paddle, width) => {
    movePaddle(paddle);
    keepInsideScreen(paddle, width);
};

module.exports = {
    drawPaddle,
    update,
};
