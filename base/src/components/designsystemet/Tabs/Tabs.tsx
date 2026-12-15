import { Tabs as DsTabs, TabsProps as DsTabsProps } from '@digdir/designsystemet-react';
import { Children, type ComponentProps } from 'react';
import classes from './Tabs.module.scss';

type TabsTabProps = ComponentProps<typeof DsTabs.Tab>;

/**
 * Valgt tab har tykkere tekst enn de andre. Teksten legges i en span med
 * `data-label`, og Tabs.override.scss holder av bredden for den tykke teksten,
 * så tabene ikke flytter seg når en annen velges. Ikoner og andre elementer
 * sendes videre som de er.
 */
const TabsTab = ({ children, ...props }: TabsTabProps) => (
  <DsTabs.Tab {...props}>
    {Children.map(children, (child) =>
      (typeof child === 'string' && child.trim() !== '') || typeof child === 'number' ? (
        <span data-label={child}>{child}</span>
      ) : (
        child
      ),
    )}
  </DsTabs.Tab>
);

export type TabsProps = DsTabsProps & {
  underlined?: boolean;
};

const Tabs = ({ underlined = true, className = '', ...props }: TabsProps) => {
  const classNames = [className];
  if (!underlined) {
    classNames.push(classes.notUnderlined);
  }
  return <DsTabs className={classNames.filter(Boolean).join(' ')} {...props} />;
};

export default Tabs;

Tabs.List = DsTabs.List;
Tabs.Tab = TabsTab;
Tabs.Panel = DsTabs.Panel;
