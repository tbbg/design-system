import { mount } from "@vue/test-utils";
import { it, expect } from "vitest";
import ForumEntry from "./ForumEntry.vue";
import SessionScene from "../../stories/SessionScene.vue";
it("changes the selected character and profile without editing the posts", async () => {
  const scene = mount(SessionScene);
  expect(scene.get("aside").text()).toContain("Płomykówka");
  const authors = scene.findAll("article button");
  await authors[2].trigger("click");
  expect(scene.get("aside").text()).toContain("Kael Varn");
  expect(scene.get("aside").text()).toContain("Północnik");
  expect(authors[1].attributes("aria-pressed")).toBe("false");
  await authors[2].trigger("click");
  expect(scene.find("aside").exists()).toBe(false);
  expect(scene.findAll("article")).toHaveLength(3);
});
it("supports a byline without a portrait", () => {
  const entry = mount(ForumEntry, {
    props: { author: "Mira", role: "Tropicielka", time: "18:00" },
    slots: { default: "Witaj" },
  });
  expect(entry.get("button").text()).toContain("Mira");
  expect(entry.text()).toContain("Witaj");
});
