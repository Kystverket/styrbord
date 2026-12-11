"use client";

import { Surface, TextInput, useIdProvider } from "@kystverket/styrbord";
import { FeatureCollection, Geometry } from "geojson";
import { useTranslation } from "~/translations";
import styles from "./GeoJsonAnnotater.module.css";

export interface GeoJsonAnnotaterProps {
  data: FeatureCollection<Geometry>;
  onChange: (geojson: FeatureCollection<Geometry>) => void;
  annotations: [
    {
      name: string;
      type: "text";
      /**
       * What the field asks for, e.g. «Beskrivelse». Screen readers hear it
       * together with the feature number («Beskrivelse, markering #2»); it is
       * visually hidden, since only the number shows next to the field.
       * Without it the field is named «Markering #2».
       */
      label?: string;
    },
  ];
  getError?: (key: string) => string | null;
}

export const GeoJsonAnnotater = ({
  data,
  onChange,
  annotations,
  getError = undefined,
}: GeoJsonAnnotaterProps) => {
  const { getId } = useIdProvider();
  const { t } = useTranslation();
  const onFeatureChange = (index: number, name: string, value: string) => {
    const newFeatures = [
      ...data.features.slice(0, index),
      {
        ...data.features[index],
        properties: { ...data.features[index].properties, [name]: value },
      },
      ...data.features.slice(index + 1),
    ];
    onChange({ ...data, features: newFeatures });
  };

  const getAnnotationError = (index: number, key: string) =>
    getError?.(`features[${index}].properties.${key}`);

  return data.features.map((feature, index) => {
    const number = String(feature.properties?.nummer ?? index + 1);
    return (
      <Surface key={index}>
        {annotations.map((annotation) => (
          <Surface
            key={annotation.name}
            horizontal
            width="full"
            align="start"
            gap={2}
          >
            {/* The field's label already says the number to screen readers. */}
            <span className={styles.number} aria-hidden>
              #{number}
            </span>
            <Surface grow>
              {/* The label is visually hidden by the CSS module; base's
                  TextInput has no prop for that yet (#471). */}
              <TextInput
                id={getId("features", index, "properties", annotation.name)}
                className={styles.field}
                label={
                  annotation.label
                    ? t("annotations.fieldLabel", {
                        label: annotation.label,
                        number,
                      })
                    : t("annotations.fieldLabelFallback", { number })
                }
                value={feature.properties?.[annotation.name]}
                width="full"
                error={getAnnotationError(index, annotation.name)}
                onChange={(value) => {
                  onFeatureChange(index, annotation.name, value);
                }}
              />
            </Surface>
          </Surface>
        ))}
      </Surface>
    );
  });
};
