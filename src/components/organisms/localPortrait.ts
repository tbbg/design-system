// Send only the cropped preview, never the source file.
export async function localPortrait(file: File) {
  if (!file.size || file.size > 1024 * 1024)
    throw new Error("Wybierz niepusty plik do 1 MiB.");
  const bytes = new Uint8Array(await file.slice(0, 8).arrayBuffer());
  const signature =
    file.type === "image/png"
      ? [137, 80, 78, 71, 13, 10, 26, 10]
      : file.type === "image/jpeg"
        ? [255, 216, 255]
        : null;
  if (!signature || !signature.every((byte, i) => bytes[i] === byte))
    throw new Error("Wybierz obraz JPG lub PNG.");
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) throw new Error("Nie udało się odczytać obrazu.");
  try {
    const { width, height } = bitmap;
    if (Math.max(width, height) > 2048)
      throw new Error("Obraz może mieć najwyżej 2048 × 2048 px.");
    const side = Math.min(width, height);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = Math.min(320, side);
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Podgląd obrazu jest niedostępny.");
    ctx.fillStyle = "#131d22";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      bitmap,
      (width - side) / 2,
      (height - side) / 2,
      side,
      side,
      0,
      0,
      canvas.width,
      canvas.height,
    );
    for (const quality of [0.88, 0.75, 0.6]) {
      const jpeg = canvas.toDataURL("image/jpeg", quality);
      if (jpeg.startsWith("data:image/jpeg;base64,") && jpeg.length <= 87403)
        return jpeg;
    }
    throw new Error("Nie udało się zmniejszyć portretu.");
  } finally {
    bitmap.close();
  }
}
