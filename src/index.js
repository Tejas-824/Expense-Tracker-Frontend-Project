import { createRoot } from "react-dom/client";

import { Provider } from "./Context/Context";
import App from "./App";
import "./index.css";

const root = createRoot(document.getElementById("root"));
root.render(
  <Provider>
    <App />
  </Provider>
);


