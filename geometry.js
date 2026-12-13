const r = require("raylib");
const choseColor = (number) => {
  const color = [r.RED, r.YELLOW, r.BLUE, r.GREEN];
  return color[number];
};

const createBricks = (
  screen,
  rows,
  coloums,
  gap,
  verticalGap,
  horizontalGap,
) => {
  const { WIDTH, HEIGHT } = screen;
  console.log(WIDTH, HEIGHT, rows, coloums);
  const bricks = [];
  const width = WIDTH / coloums;
  const height = HEIGHT / (rows * 3);

  for (let row = 0; row < rows - 1; row++) {
    for (let coloum = 1; coloum < coloums - 1; coloum++) {
      const x = coloum * width;
      const y = verticalGap + row * height;
      const color = choseColor(row);

      const brickWidth = width - horizontalGap;
      const brickHeight = height - horizontalGap;

      bricks.push({ x, y, width: brickWidth, height: brickHeight, color });
    }
  }

  return bricks;
};

const draw = (bricks) => {
  bricks.forEach((brick) => {
    const { x, y, width, height, color } = brick;
    r.DrawRectangleRounded({ x, y, width, height }, 0.4, 9, color);
  });
};
module.exports = {
  draw,
  createBricks,
};
