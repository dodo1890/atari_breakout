const r = require("raylib");
const choseColor = (number) => {
  const color = [r.RED, r.YELLOW, r.BLUE, r.GREEN];
  return color[number];
};

const createBricks = (screen, rows, coloums) => {
  const { WIDTH, HEIGHT } = screen;
  console.log(WIDTH, HEIGHT, rows, coloums);
  const bricks = [];
  const width = WIDTH / coloums;
  const height = HEIGHT / (rows * 2);

  for (let row = 0; row < rows - 1; row++) {
    for (let coloum = 1; coloum < coloums - 1; coloum++) {
      const x = coloum * width;
      const y = row * height;
      const color = choseColor(row);
      console.log(color);

      bricks.push({ x, y, width: width - 15, height: height - 15, color });
    }
  }

  return bricks;
};

const draw = (bricks) => {
  bricks.forEach((brick) => {
    const { x, y, width, height, color } = brick;
    r.DrawRectangle(x, y, width, height, color);
  });
};
module.exports = {
  draw,
  createBricks,
};
