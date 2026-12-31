import { flushPromises, mount } from "@vue/test-utils";
import { it, expect, vi } from "vitest";
import CharacterEditor from "../../stories/CharacterEditor.vue";
import { localPortrait } from "./localPortrait";
it("rejects large files and disguised markup before decoding", async () => {
  await expect(
    localPortrait(new File([new Uint8Array(1048577)], "a.png")),
  ).rejects.toThrow("1 MiB");
  await expect(
    localPortrait(new File(["<svg/>"], "a.png", { type: "image/png" })),
  ).rejects.toThrow("JPG");
});
it("previews a dropped portrait and restores the original on cancel", async () => {
  const page = mount(CharacterEditor, { props: { edit: true } });
  const drop = page.get(".drop");
  await drop.trigger("drop", { dataTransfer: { files: [] } });
  expect(page.get("[role=alert]").text()).toContain("jeden");
  const close = vi.fn();
  vi.stubGlobal(
    "createImageBitmap",
    vi.fn().mockResolvedValue({ width: 200, height: 160, close }),
  );
  const drawImage = vi.fn();
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    drawImage,
    fillRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D);
  vi.spyOn(HTMLCanvasElement.prototype, "toDataURL").mockReturnValue(
    "data:image/jpeg;base64,AAAA",
  );
  try {
    await drop.trigger("drop", {
      dataTransfer: {
        files: [
          new File([new Uint8Array([255, 216, 255])], "a.jpg", {
            type: "image/jpeg",
          }),
        ],
      },
    });
    await flushPromises();
    expect(drawImage).toHaveBeenCalledWith(
      expect.anything(),
      20,
      0,
      160,
      160,
      0,
      0,
      160,
      160,
    );
    expect(close).toHaveBeenCalled();
    expect(page.find("input[value=custom]:checked").exists()).toBe(true);
    await page.get("button[type=button]").trigger("click");
    expect(page.find("input[value=ranger]:checked").exists()).toBe(true);
  } finally {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  }
});
