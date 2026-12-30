import { mount } from "@vue/test-utils";
import { afterEach, expect, it, vi } from "vitest";
import { nextTick } from "vue";
import NarrativeEditor from "./NarrativeEditor.vue";
const launch = async (scenario: "empty" | "writing" | "retry") => {
  const wrapper = mount(NarrativeEditor, { props: { scenario } });
  await nextTick();
  await nextTick();
  return wrapper;
};
afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  localStorage.clear();
});
it("restores rich content and retains the draft until a successful retry", async () => {
  vi.useFakeTimers();
  const first = await launch("retry");
  expect(localStorage.length).toBe(1);
  first.unmount();
  const second = await launch("retry");
  expect(second.get("[role=status]").text()).toContain("Przywrócono");
  expect(second.get("blockquote").text()).toContain("przewoźnik");
  expect(second.get("strong").text()).toContain("dzwon");
  await second.get("footer button").trigger("click");
  expect(second.get("footer button").attributes("disabled")).toBeDefined();
  await vi.advanceTimersByTimeAsync(700);
  expect(second.get("[role=alert]").text()).toContain("pozostał");
  expect(localStorage.length).toBe(1);
  await second.get("footer button").trigger("click");
  await vi.advanceTimersByTimeAsync(700);
  expect(localStorage.length).toBe(0);
  expect(second.get("em").text()).toContain("Co robicie");
  second.unmount();
});
it("blocks empty posts", async () => {
  const wrapper = await launch("empty");
  expect(wrapper.get("footer button").attributes("disabled")).toBeDefined();
  wrapper.unmount();
});
it("warns when persistence is unavailable", async () => {
  vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw new Error("quota");
  });
  const wrapper = await launch("writing");
  expect(wrapper.get("[role=alert]").text()).toContain("Skopiuj");
  expect(wrapper.find("[role=status]").exists()).toBe(false);
  wrapper.unmount();
});
