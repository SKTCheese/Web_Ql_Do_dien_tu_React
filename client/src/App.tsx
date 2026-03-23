import React, { Fragment, useReducer } from "react";
import { SnackbarProvider } from "notistack";
import Routes from "./routes";
import { LayoutContext, layoutState, layoutReducer } from "./components/shop";

function App(): JSX.Element {
  const [data, dispatch] = useReducer(layoutReducer, layoutState);
  return (
    <Fragment>
      <SnackbarProvider maxSnack={3}>
        <LayoutContext.Provider value={{ data, dispatch }}>
          <Routes />
        </LayoutContext.Provider>
      </SnackbarProvider>
    </Fragment>
  );
}

export default App;

