import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx';
import {Provider} from 'react-redux';
import store from './components/redux/store.js';
import {SnackbarProvider} from "notistack";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions:{
    queries:{
      staleTime: 30000,
    }
  }
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
    
  <QueryClientProvider client={queryClient}>
     <SnackbarProvider maxSnack={3} autoHideDuration={2000}
     anchorOrigin={{ vertical: 'top', horizontal: 'right' }}>
    <App />
    </SnackbarProvider>
     {/* <ReactQueryDevtools initialIsOpen={false} /> */}
    </QueryClientProvider>
    </Provider>
  </StrictMode>,
)
