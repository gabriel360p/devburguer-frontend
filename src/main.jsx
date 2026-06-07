import { StrictMode } from 'react'

//tradução das mensagens de validação do Yup
import './configs/YupTranslate.js'

import { createRoot } from 'react-dom/client'
import GlobalStyles from './styles/globalStyles'
import { ToastContainer } from 'react-toastify'

import AppProvider from './hooks/index.jsx'

import { Elements } from '@stripe/react-stripe-js'
import stripePromise from './configs/StripeConfig.js'
import { ThemeProvider } from 'styled-components'
import { BrowserRouter } from 'react-router-dom'
import { Router } from './routes/index.jsx'
import { standardTheme } from './styles/themes/standart.js'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={standardTheme}>
      <AppProvider>
        <Elements stripe={stripePromise}>
          <GlobalStyles />
          <ToastContainer theme='colored' />

          {/* <RouterProvider router={routesApp} /> */}

          <BrowserRouter>
            <Router />
          </BrowserRouter>

        </Elements>
      </AppProvider>
    </ThemeProvider>

  </StrictMode>,
)
