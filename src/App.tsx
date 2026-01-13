import Counter from "./components/Counter/Counter";
import IdealWeightCalculator from "./components/IdealWeightCalculator/IdealWeightCalculator";
import SpaceMissionForm from "./components/SpaceMissionForm/SpaceMissionForm";
import GenderReveal from "./components/GenderReveal/GenderReveal";
import Nationalize from "./components/Nationalize/Nationalize";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/pages/Home/Home";
import NotFound from "./components/pages/NotFound/NotFound";
import Layout from "./Layout/Layout";
import About from "./components/pages/About/About";
import Contact from "./components/pages/Contact/Contact";
import Account from "./components/pages/Account/Account";
import UserInfo from "./components/pages/Account/AccountLayout/UserInfo";
import Settings from "./components/pages/Account/AccountLayout/Settings";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/account/" element={<Account />}>
              <Route path="info" element={<UserInfo/>} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="/gender-reveal" element={<GenderReveal />} />
            <Route path="/nationalize" element={<Nationalize />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/space-mission" element={<SpaceMissionForm />} />
            <Route path="/ideal-weight" element={<IdealWeightCalculator />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
