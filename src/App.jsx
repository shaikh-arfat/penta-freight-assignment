import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Industries from "./pages/Industries";
import Pentakuhl from "./pages/Pentakuhl";
import PalletShippers from "./pages/PalletShippers";
import ParcelShippers from "./pages/ParcelShippers";

function App() {

return (

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>


<Route path="/industries" element={<Industries/>}/>

<Route path="/pentakuhl" element={<Pentakuhl/>}/>

<Route
          path="/parcel-shippers"
          element={<ParcelShippers />}
        />

        <Route
          path="/pallet-shippers"
          element={<PalletShippers />}
        />

</Routes>

</BrowserRouter>

);

}

export default App;