import { CityPreview } from "@labor-city/city-renderer/src/react/index.js";

export default function CityPreviewIsland() {
  return (
    <div data-testid="city-preview">
      <CityPreview width={560} height={350} className="h-auto w-full rounded-xl" />
    </div>
  );
}
