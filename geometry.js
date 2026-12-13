const r = require("raylib");

const createObstacles = () => {
    const result = [];
    const rows = 3;
    const coloums = 6;
    const width = 1000 / coloums;
    const height = 80;

    for (let row = 0; rows < 5; row++) {
        for (let coloum = 0; coloum < coloums; coloum++) {
            const x = coloum * width;
            const y = row * height;
            const color = r.RED;
            result.push({ x, y, width, height, color });
        }
    }
    return result;
};

const obstacles = createObstacles();
const draw = () => {
    obstacles.forEach((obst) => {
        const { x, y, width, height, color } = obst;
        r.DrawRectangle(x, y, width - 20, height - 30, color);
    });
};
module.exports = {
    draw,
};
r;
