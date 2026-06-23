import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Industries from "./Pages/Industries";
import Pentakuhl from "./Pages/Pentakuhl";
import PalletShippers from "./Pages/PalletShippers";
import ParcelShippers from "./Pages/ParcelShippers";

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