import { createContext, useEffect, useState } from "react"
export const NotesContext = createContext(null)
import words from "../assets/lang"

const NotesProvider = ({children}) => {
    const [notes, setNotes] = useState([
    {
      id: 1,
      title: 'React',
      date: '07.03.2022',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor'
    },
    {
      id: 2,
      title: 'Vue.js',
      date: '15.08.2023',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor'
    },
    {
      id: 3,
      title: 'Angular',
      date: '21.12.2025',
      desc: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor'
    },
  ])
  const [modal, setModal] = useState(false);
  const [currentId, setCurrentId] = useState(0);
  const [noteInfo, setNoteInfo] = useState(null)
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState('ru');
  
  const addNote = (item)=>{
    setNotes([...notes, item])
    setModal(false)
    setCurrentId(item.id)
  }
  
  const delNote = (id)=>{
    const newNotes = notes.filter((elem)=> elem.id != id)
    setNotes(newNotes);
  }
  
  const getNote = (id)=>{
    const item = notes.find((elem)=> elem.id == id)
    setNoteInfo(item);
    setModal(true)
  }
  
  const editNote = (item)=>{
    const newNotes = notes.map((elem)=>{
      if (elem.id == item.id) {
        elem.title = item.title;
        elem.desc = item.desc;
        elem.date = item.date;
      }
      return elem
    })
    setNotes(newNotes)
    setNoteInfo(null);
    setModal(false);
  }
  
  const closeModal = ()=>{
    setNoteInfo(null);
    setModal(false);
  }
  
  useEffect(()=>{
    let localNotes = localStorage.getItem('notes');
    localNotes = JSON.parse(localNotes);
    if (localNotes) {
      setNotes(localNotes); 
      const lastIndex = localNotes.length - 1;
      const id = lastIndex >=0 ? localNotes[lastIndex].id : 0;
      setCurrentId(id);     
    }
    let localLang = localStorage.getItem('lang');
    if (localLang) {
      setLang(localLang)
    }
  }, [])
  
  useEffect(()=>{
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])
  
  useEffect(()=>{
    localStorage.setItem('lang', lang)
  }, [lang])
  
  return (
    <NotesContext value={
        {notes, modal, setModal, currentId, addNote, delNote, getNote, noteInfo, editNote, closeModal, search, setSearch, words, lang, setLang}
    }>
        {children}
    </NotesContext>
  )
}

export default NotesProvider