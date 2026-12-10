"use strict";

const place = document.getElementById("place");
const title = document.getElementById("title");
const prose = document.getElementById("prose");
const choices = document.getElementById("choices");

function showScene(id, focusTitle = true) {
  const scene = story[id];
  place.textContent = scene.place;
  title.textContent = scene.title;
  prose.replaceChildren();
  choices.replaceChildren();
  for (const line of scene.lines) {
    const paragraph = document.createElement("p");
    paragraph.textContent = line;
    prose.append(paragraph);
  }
  for (const [label, next] of scene.choices || [["Baştan oyna", "start"]]) {
    const button = document.createElement("button");
    button.textContent = label;
    button.addEventListener("click", () => showScene(next));
    choices.append(button);
  }
  if (focusTitle) title.focus();
}

showScene("start", false);
