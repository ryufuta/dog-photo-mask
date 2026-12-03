type Sizes = {
  containerWidth: number;
  containerHeight: number;
  imageWidth: number;
  imageHeight: number;
};

export function calculateImageLayout({
  containerWidth,
  containerHeight,
  imageWidth,
  imageHeight,
}: Sizes) {
  const scale = Math.min(
    containerWidth / imageWidth,
    containerHeight / imageHeight,
  );

  return { width: imageWidth * scale, height: imageHeight * scale, scale };
}
