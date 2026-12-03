import { UIProvider } from './UIContext';
import { FiltersProvider } from './FiltersContext';
import { DeliveriesProvider } from './DeliveriesContext';

export const AppProvider = ({ children }) => {
  return (
    <UIProvider>
      <FiltersProvider>
        <DeliveriesProvider>{children}</DeliveriesProvider>
      </FiltersProvider>
    </UIProvider>
  );
};

export default AppProvider;
