import Counter from "./components/Counter/Counter";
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
import ProfileData from "./components/ProfileData/ProfileData";
import Profile from "./components/Profile/Profile";
import ProfileLayout from "./Layout/ProfileLayout";
import ProductPage from "./components/ProductPage/ProductPage";
import CarPage from "./components/CarPage/CarPage";
import UserPage from "./components/UserPage/UserPage";
import UserList from "./components/UsersList/UsersList";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="/account/" element={<Account />}>
              <Route path="info" element={<UserInfo />} />
              <Route path="settings" element={<Settings />} />
            </Route>
            <Route path="/gender-reveal" element={<GenderReveal />} />
            <Route path="/nationalize" element={<Nationalize />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/space-mission" element={<SpaceMissionForm />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/profile" element={<ProfileLayout />}>
              <Route path="/profile/" element={<Profile />} />
              <Route path="/profile/data" element={<ProfileData />} />
              <Route path="/profile/settings" element={<Settings />} />
            </Route>
            <Route path="/products/:id" element={<ProductPage />}></Route>
            <Route path="/cars/:model" element={<CarPage />}></Route>
            <Route path="/users/:id" element={<UserPage />}></Route>
            <Route path="/users" element={<UserList />}></Route>
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
