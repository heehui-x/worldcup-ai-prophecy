import { I18nProvider } from './i18n';
import { HomePage } from './pages/HomePage';
import './styles/global.css';

function App() {
  return (
    <I18nProvider>
      <HomePage />
    </I18nProvider>
  );
}

export default App;
