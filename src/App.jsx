import './index.css'
import Reader from './pages/reader/Reader.jsx';
import {Registration} from "./components/Registration/Registration.jsx"
import HomeP from './pages/home/Home.jsx'
import {CreatorStory} from "./pages/creatorStory/CreatorStory.jsx"
import { Routes, Route } from 'react-router-dom';
import { useModal } from './ModalContext.jsx';
import {FavoriteBooks} from './pages/favoritebooks/FavoriteBooks.jsx'
import HistoryPage from './pages/history/HistoryPage.jsx';
import {ClubPage} from './pages/clubpage/ClubPage.jsx';
function App() {
  const {modalIsOpen} = useModal();
  return (
    <>
      <Routes>
          <Route path={"/"} element={<HomeP/>}/>
          <Route path={"/Home"} element={<HomeP/>}/>
          <Route path={"/CreatorStory"} element={<CreatorStory/>}/>
          <Route path={"/Reader"} element={<Reader/>}/>
          <Route path={"/FavoriteBooks"} element={<FavoriteBooks/>}/>
          <Route path={"/HistoryPage"} element={<HistoryPage/>}/>
          <Route path={"/ClubPage"} element={<ClubPage/>}/>
      </Routes>
      {modalIsOpen && <Registration/>}
    </>
  )
}
export default App