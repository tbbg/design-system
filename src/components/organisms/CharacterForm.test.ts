import { mount } from "@vue/test-utils";
import { it, expect } from "vitest";
import CharacterEditor from "../../stories/CharacterEditor.vue";
it("rejects whitespace, saves a draft and restores the local snapshot", async () => {
  const page = mount(CharacterEditor);
  const name = page.get("input[type=text]");
  await name.setValue("  ");
  await page.get("form").trigger("submit");
  expect(page.get("[role=alert]").text()).toContain("imię");
  await name.setValue(" Astra ");
  await page.get("input[value=ranger]").setValue();
  expect(page.get("aside h2").text()).toBe("Astra");
  await page.get("form").trigger("submit");
  expect(page.get("h1").text()).toContain("Edytuj");
  await name.setValue("Jan");
  await page.get("button[type=button]").trigger("click");
  expect(page.get("aside h2").text()).toBe("Astra");
  expect(page.get("aside h3").text()).toBe("Płomykówka");
});
it("previews edits and cancels changes to an existing character", async () => {
  const page = mount(CharacterEditor, { props: { edit: true } });
  await page.get("textarea").setValue("Opis po zmianie");
  expect(page.get("aside").text()).toContain("Opis po zmianie");
  await page.get("button[type=button]").trigger("click");
  expect(page.get("aside").text()).toContain("mosiężny liść");
});
