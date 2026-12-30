import { mount } from "@vue/test-utils";
import { expect, it } from "vitest";
import FirstVisit from "./FirstVisit.vue";

it("reviews a game name before confirming and allows corrections", async () => {
  const w = mount(FirstVisit, { props: { start: "name" } });
  await w.get("input").setValue("  ");
  expect(w.get("button").attributes("disabled")).toBeDefined();
  await w.get("input").setValue("  Mira ");
  await w.get("form").trigger("submit");
  expect(w.get("blockquote").text()).toBe("Mira");
  await w.findAll("button")[1].trigger("click");
  await w.get("input").setValue("Sójka");
  await w.get("form").trigger("submit");
  await w.get("button").trigger("click");
  expect(w.text()).toContain("Sójka");
  expect(w.text()).toContain("Utwórz pierwszą sesję");
});
it("distinguishes a failed lookup from an empty list", async () => {
  const w = mount(FirstVisit, { props: { start: "error" } });
  expect(w.text()).not.toContain("Utwórz pierwszą");
  await w.get("button").trigger("click");
  expect(w.text()).toContain("Otwórz");
});
it("keeps the name when switching languages", async () => {
  const w = mount(FirstVisit, { props: { start: "name" } });
  expect(w.get("h2").text()).toBe("Wybierz swoje imię");
  await w.get("input").setValue("Mira");
  await w.setProps({ locale: "en" });
  expect(w.get("h2").text()).toBe("Choose your name");
  await w.get("form").trigger("submit");
  expect(w.get("blockquote").text()).toBe("Mira");
  expect(w.text()).toContain("permanent");
});
