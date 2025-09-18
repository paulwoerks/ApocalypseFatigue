import { Routes, Route } from "react-router-dom";
import { Routes as Pages } from "./routes";
import Header from "@/components/Header/Header.jsx";
import Footer from "@/components/Footer/Footer.jsx";
import Sidecar from "@/components/Sidecar/Sidecar";
import LanguageSelect from "@/components/LanguageSelect/LanguageSelect";
import LegalNotice from "@/pages/Legal/LegalNotice.jsx";
import PrivacyPolicy from "@/pages/Legal/PrivacyPolicy.jsx";
import Contact from "@/pages/Contact/Contact.jsx";
import Exhibition from "@/pages/Exhibition/Exhibition.jsx";
import NotFound from "@/pages/NotFound/NotFound.jsx";
import '@/styles/globals.css'
import '@/styles/layouts.css'

export default function App() {
  return (
    <>
      <Header />
      <Sidecar position="left">
        <LanguageSelect />
      </Sidecar>
      <main>
        <Routes>
          <Route path={Pages.HOME} element={<Exhibition />} />
          <Route path={Pages.EXHIBITION} element={<Exhibition />} />
          <Route path={Pages.CONTACT} element={<Contact />} />
          <Route path={Pages.LEGALNOTICE} element={<LegalNotice />} />
          <Route path={Pages.PRIVACY} element={<PrivacyPolicy />} />
          <Route path={Pages.NOTFOUND}element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}