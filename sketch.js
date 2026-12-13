const r = require("raylib");
const { screen, paddle, ball } = require("./config");
const g = require("./geometry");
const p = require("./paddle");
const b = require("./ball");

const running = function () {
    return !r.WindowShouldClose();
};

const setup = function () {
    const { WIDTH, HEIGHT, FPS, TITLE } = screen;

    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return {
        screen,
        paddle,
        ball,
    };
};

const update = function (world) {
    const { screen, paddle, ball } = world;
    const dt = r.GetFrameTime();

    ball.y -= 5;
    p.update(paddle, screen.WIDTH, dt);
};

const draw = function (world) {
    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    g.draw();
    p.drawPaddle(world.paddle);
    b.drawBall(world.ball);

    r.EndDrawing();
};

const teardown = function () {
    r.CloseWindow();
};

module.exports = { running, setup, update, draw, teardown };
