
import { Provider } from 'react-redux'
import './App.css'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { store } from './app/store'
import AppRoutes from './app/routes/AppRoutes'
import { ThemeProvider } from './context/ThemeContext'
import { ThemeProvider as MuiThemeProvider } from '@mui/material/styles';
import { useTheme } from './context/ThemeContext';
import { getMuiTheme } from './context/MuiTheme';
import { StatusModalProvider } from './context/StatusModalContext';


const AppContent = () => {
  const { theme } = useTheme();
  const muiTheme = getMuiTheme(theme);

  return (
    <MuiThemeProvider theme={muiTheme}>
      <StatusModalProvider>
        <BrowserRouter>
          <ToastContainer
            position="top-right"
            autoClose={2000}
            toastStyle={{ zIndex: 9999 }}
          />
          <AppRoutes />
        </BrowserRouter>
      </StatusModalProvider>
    </MuiThemeProvider>
  );
};

const App = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <AppContent />
      </ThemeProvider>
    </Provider>
  )
}

export default App