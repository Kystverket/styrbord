import type { Meta, StoryObj } from "@storybook/react-vite";
import type { LayerSpecification } from "maplibre-gl";
import StyrbordDecorator from "../../../storybook/styrbordDecorator";
import { BaseLayerPicker } from "./BaseLayerPicker";
import { LayerToggle } from "../LayerToggle/LayerToggle";
import { BaseLayersProvider } from "~/utility/baseLayersContext";
import { BuiltInLayersProvider } from "~/utility/builtInLayersContext";
import { CustomLayersProvider } from "~/utility/customLayersContext";
import { ViewBoundsProvider } from "~/utility/viewBoundsContext";
import { useMaplibreMap } from "~/hooks/useMaplibreMap";
import { KARTVERKET_TOPO_BASE_LAYER } from "~/utility/mapStyle";
import type { BaseLayerDefinition } from "~/utility/layers.types";

const meta = {
  title: "Kart/BaseLayerPicker",
  component: BaseLayerPicker,
  decorators: [StyrbordDecorator],
  tags: ["autodocs", "kyv"],
  parameters: {
    layout: "padded",
  },
} satisfies Meta<typeof BaseLayerPicker>;

export default meta;
type Story = StoryObj<typeof meta>;

/** A Kartverket cache layer, as the apps define their own base layers. */
function kartverketCache(
  id: string,
  label: string,
  layer: string,
): BaseLayerDefinition {
  return {
    id,
    label,
    sources: {
      [id]: {
        type: "raster",
        tiles: [
          `https://cache.kartverket.no/v1/wmts/1.0.0/${layer}/default/webmercator/{z}/{y}/{x}.png`,
        ],
        tileSize: 256,
        maxzoom: 18,
        attribution:
          '&copy; <a href="https://www.kartverket.no/">Kartverket</a>',
      },
    },
    layers: [
      { id: `${id}-raster`, type: "raster", source: id } as LayerSpecification,
    ],
  };
}

const BASE_LAYERS: BaseLayerDefinition[] = [
  KARTVERKET_TOPO_BASE_LAYER,
  kartverketCache("kartverket-sea", "Sjøkart", "sjokartraster"),
  kartverketCache("kartverket-graatone", "Gråtone", "topograatone"),
];

function MapWithPicker({
  width,
  height = 500,
}: {
  width?: number;
  height?: number;
}) {
  const { mapContainerRef } = useMaplibreMap({ height: `${height}px` });
  return (
    <div
      ref={mapContainerRef}
      style={{
        position: "relative",
        width: width ?? "100%",
        height,
        overflow: "hidden",
        borderRadius: 8,
        containerType: "inline-size",
      }}
    >
      <LayerToggle showBaseLayers={false} />
      <BaseLayerPicker />
    </div>
  );
}

function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ViewBoundsProvider>
      <BaseLayersProvider baseLayers={BASE_LAYERS}>
        <BuiltInLayersProvider>
          <CustomLayersProvider>{children}</CustomLayersProvider>
        </BuiltInLayersProvider>
      </BaseLayersProvider>
    </ViewBoundsProvider>
  );
}

/** Three base layers, with LayerToggle beside it listing only the overlays. */
export const Default: Story = {
  render: () => (
    <Providers>
      <MapWithPicker />
    </Providers>
  ),
};

/** On a narrow map the row of options wraps. */
export const NarrowMap: Story = {
  render: () => (
    <Providers>
      <MapWithPicker width={320} height={400} />
    </Providers>
  ),
};
