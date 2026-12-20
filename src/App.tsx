import { useSyncExternalStore } from "react";
import "./App.css";
import { Header } from "./header/header";
import { siteTheme } from "./header/theme";
import { ProductList } from "./products/product-list";

function App() {
  const weather = useSyncExternalStore(siteTheme.subscribe, siteTheme.getTheme);
  return (
    <div data-theme={weather}>
      <Header></Header>
      <div className="container p-3">
        <ProductList></ProductList>
      </div>
    </div>
  );
}

export default App;
