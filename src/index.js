import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

import {Provider} from 'react-redux';
import { legacy_createStore as createStore } from 'redux';
import rootReducer from './reducers/index';


//rootReducer를 이용해서 store를 생성한다.
const store = createStore(
  rootReducer,
  window._REDUX_DEVTOOLS_EXTENSION_&& window._REDUX_DEVTOOLS_EXTENSION_()
);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  //만든 store를 앱 위에 부여
  <Provider store={store}>
    <App />
  </Provider>   
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
