const r = require("raylib");

const drawBall = ({ x, y, radius, color }) => {
    r.DrawCircleV({ x: x, y: y }, radius, color);
};

module.exports = {
    drawBall,
};
