import './navbar.css';
import { backImg, closeImg, searchImg } from "../../assets/image"
import { useContext, useState } from 'react';
import Transition from '../Transition/Transition';
import { NotesContext } from '../../store/NotesProvider';

const Navbar = () => {
    const [show, setShow] = useState(true);
    const {search, setSearch, words, lang, setLang} = useContext(NotesContext)
    const handleShow = ()=>{
        setShow(!show)
        setSearch('')
    }
  return (
    <nav className="nav">
        <Transition show={show} className="nav__content">
            {
                lang == 'ru'
                ? 
                <button onClick={()=>{setLang('uz')}} className="nav__lang">uz</button>
                :
                <button onClick={()=>{setLang('ru')}} className="nav__lang">ru</button>
            }
            <h1 className="nav__title">
                {words.appbartitle[lang]}
            </h1>
            <button onClick={handleShow}>
                <img src={searchImg} alt="" />
            </button>
        </Transition>
        <Transition show={!show} className="nav__form">
            <button onClick={handleShow}>
                <img src={backImg} alt="" />
            </button>
            <input 
                type="text" 
                className="nav__input container" 
                placeholder={words.appbarseacrch[lang]} 
                onChange={(event)=>{ setSearch(event.target.value);}}
                value={search}
            />
            <button onClick={()=>{ setSearch('')}}>
                <img src={closeImg} alt="" />
            </button>
        </Transition>
    </nav>
  )
}

export default Navbar