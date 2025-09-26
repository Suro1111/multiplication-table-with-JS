const borderColors = [
  "#F99A90",
  "#F8AA38",
  "#F0D85E",
  "#9FC470",
  "#A8E3D1",
  "#28C5F0",
  "#2B6CA1",
  "#A180C0",
  "#EACAF9",
  "#EAC0D3",
];
const bgColors = [
  "#FFBBAF",
  "#FFC46F",
  "#FFF9B0",
  "#BDDE95",
  "#B6F6DE",
  "#8FE2F9",
  "#66AFE3",
  "#C0A7D8",
  "#EDC1FF",
  "#FFD2E6",
];

document.write("<div class='block'>");
for (let i = 1; i <= 10; i++) {
  document.write(
    `<div class='box' style='border: 5px solid ${borderColors[i - 1]}'>`
  );
  document.write(
    `<span style="width: 100%; text-align: center; background-color: ${
      bgColors[i - 1]
    };">${i}x</span>`
  );
  for (let j = 1; j <= 10; j++) {
    document.write(`<span>${j} x ${i} = ${j * i}</span>`);
  }
  document.write("</div>");
}
document.write("</div>");
