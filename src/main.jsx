import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import Tog from './toggle.jsx';
// import ControlledComponent from "./FormHandling/ControlledComponent.jsx";
// import FunctionControlledComponent from "./FormHandling/FunctionControlledComponent.jsx";
import Practice from './useMemo.jsx';
import ContextProvider from './AppContext.jsx';
import Location from './Location.jsx';
import College from './assets/component/College.jsx';
import Server from './useReducer.jsx';
import UseReducerExample from './UseReducerExample.jsx';
import UseRefExample from './UseRefExample.jsx';
import UseEffectExamples from './UseEffectExamples.jsx';
import UncontrolledComponent from './assets/component/UncontrolledComponent.jsx';
import FormValidation from './assets/component/FormValidation.jsx';
import HTTPRequestComp from './assets/component/HTTPMethods/HTTPRequestComp.jsx';
import DUmmyJson from './assets/component/HTTPMethods/DUmmyJson.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    
    {/* <ControlledComponent /> */}
    {/* <firstname/> */}
    {/* <FunctionControlledComponent/> */}
    
    <HTTPRequestComp/>
    <FormValidation/>
    <DUmmyJson/>
  </StrictMode>,
);
