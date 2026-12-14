import { Chip as DsChip } from '@digdir/designsystemet-react';
import { Chip, Paragraph, Surface } from '~/main';

const valg = ['Fiskeoppdrett', 'Skalldyrhøsting', 'Tareskog', 'Havbunnsmineraler'];

/**
 * Samme chips to ganger: øverst Designsystemets rene Chip, som ikke holder av bredden, nederst
 * Styrbords. Begge får vektene fra Chip.override.scss. Velg noen og se at chipene øverst skyver
 * på naboene, mens de nederst står stille.
 *
 * `sb-unstyled` og Styrbords skrift: en MDX-side bruker ellers Storybooks egen skrift og
 * typografi, og den har ikke vekt 500, så forskjellen ville ikke synes.
 */
export const TekstvektDemo = () => (
  <Surface
    gap={4}
    className="sb-unstyled"
    style={{ fontFamily: 'var(--ds-font-family)', marginBlock: 'var(--ds-size-6)' }}
  >
    <Surface gap={2}>
      <Paragraph data-size="sm">Uten: chipene blir bredere når de velges, og naboene flytter seg</Paragraph>
      <Surface horizontal gap={2}>
        {valg.map((navn) => (
          <DsChip.Checkbox key={navn} name="uten" value={navn}>
            {navn}
          </DsChip.Checkbox>
        ))}
      </Surface>
    </Surface>
    <Surface gap={2}>
      <Paragraph data-size="sm">Med: bredden er holdt av, ingenting flytter seg</Paragraph>
      <Surface horizontal gap={2}>
        {valg.map((navn) => (
          <Chip.Checkbox key={navn} name="med" value={navn}>
            {navn}
          </Chip.Checkbox>
        ))}
      </Surface>
    </Surface>
  </Surface>
);
