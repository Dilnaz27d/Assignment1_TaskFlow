import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store';
import { ThemeProvider } from '../shared/theme/ThemeProvider';
import { AppRouter } from './router/AppRouter';

// Root component: connects the global providers in one place.
//   Provider      -> Redux store (domain data: user, tasks, notifications)
//   ThemeProvider -> Context API (UI setting: light / dark theme)
//   BrowserRouter -> page navigation
export function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
}
