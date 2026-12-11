import { FeatureCollection, Geometry } from "geojson";
import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { GeoJsonAnnotater, GeoJsonAnnotaterProps } from "~/main";
import StyrbordDecorator from "../../../storybook/styrbordDecorator";

const Wrapper = (props: GeoJsonAnnotaterProps) => {
  const [data, setData] = useState<FeatureCollection<Geometry>>(
    structuredClone(props.data),
  );

  const onChange = (d: FeatureCollection<Geometry>) => {
    setData(d);
    props.onChange(d);
  };

  return (
    <>
      <GeoJsonAnnotater
        data={data}
        onChange={onChange}
        annotations={props.annotations}
        getError={props.getError}
      />
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  );
};

const meta = {
  title: "Kart/GeoJsonAnnotater",
  component: Wrapper,
  decorators: [StyrbordDecorator],
  tags: ["autodocs"],
  argTypes: {},
} satisfies Meta<typeof Wrapper>;

export default meta;

type Story = StoryObj<typeof meta>;

const defaultProps: GeoJsonAnnotaterProps = {
  data: {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {
          nummer: 1,
          beskrivelse: "Dette er en beskrivelse",
        },
        geometry: {
          type: "Point",
          coordinates: [10.0, 10.0],
        },
      },
    ],
  },
  onChange: () => console.log("clicked onChange"),
  annotations: [{ name: "beskrivelse", type: "text", label: "Beskrivelse" }],
};

/** Feltet heter «Beskrivelse, markering #1» for skjermlesere; bare nummeret vises. */
export const Default: Story = {
  args: defaultProps,
};

/** Uten `label` heter feltet «Markering #1». */
export const WithoutLabel: Story = {
  args: {
    ...defaultProps,
    annotations: [{ name: "beskrivelse", type: "text" }],
  },
};

/** Feilen vises under feltet og er koblet til det med `aria-describedby`. */
export const WithError: Story = {
  args: {
    ...defaultProps,
    getError: (key) =>
      key === "features[0].properties.beskrivelse"
        ? "Beskrivelsen er for kort"
        : null,
  },
};
