const r = require("raylib");

const createBricks = (screen, rows, coloums) => {
  const { WIDTH, HEIGHT } = screen;
  const bricks = [];
  const width = WIDTH / coloums;
  const height = (HEIGHT / rows) * 2;

  for (let row = 0; rows < 5; row++) {
    for (let coloum = 0; coloum < coloums; coloum++) {
      const x = coloum * width;
      const y = row * height;
      const color = r.RED;
      bricks.push({ x, y, width, height, color });
    }
  }
  return bricks;
};

const draw = (bricks) => {
  bricks.forEach((brick) => {
    const { x, y, width, height, color } = brick;
    r.DrawRectangle(x, y, width - 20, height - 30, color);
  });
};
module.exports = {
  draw,
  createBricks,
};
