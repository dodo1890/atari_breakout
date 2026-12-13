const r = require("raylib");
const g = require("./geometry");

const screen = {
  WIDTH: 1000,
  HEIGHT: 1000,
  FPS: 60,
  TITLE: "ATARI",
};

const paddle = {
  width: 100,
  height: 20,
  x: screen.WIDTH / 2 - 50,
  y: screen.HEIGHT - 20,
  color: r.WHITE,
  velocity: { x: 10, y: 0 },
};

const ball = {
  radius: 10,
  x: paddle.x + paddle.width / 2,
  y: screen.HEIGHT - 30,
  velocity: { x: 30, y: 10 },
  color: r.WHITE,
};

const checkColide = (circle, rectagle) => {
  r.CheckCollisionCircleRec(circle, rec);
};
const bricks = g.createBricks(screen, 5, 9, 5, 50, 5);

module.exports = {
  screen,
  paddle,
  ball,
  bricks,
};
