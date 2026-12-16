import { useContext, useEffect, useState } from 'react'
import './modal.css'
import { NotesContext } from '../../store/NotesProvider'
import Transition from '../Transition/Transition'

const Modal = () => {
    const { modal, setModal, currentId, addNote, noteInfo, editNote, closeModal, words, lang } = useContext(NotesContext);
    const [input, setInput] = useState('');
    const [textarea, setTextarea] = useState('');
    const addHandle = () => {
        let title = input.trim();
        let desc = textarea.trim()
        if (title.length > 0 && desc.length > 0) {
            const item = {
                id: currentId + 1,
                title,
                date: new Date().toLocaleDateString(),
                desc
            }
            addNote(item);            
        }
    }
    
    const editHandle = ()=>{
        let title = input.trim();
        let desc = textarea.trim()
        if (title.length > 0 && desc.length > 0) {
            const item = {
                id: noteInfo.id,
                title,
                date: new Date().toLocaleDateString(),
                desc
            }
            editNote(item);            
        }
    }
    
    useEffect(()=>{
        if (noteInfo) {
            setInput(noteInfo.title);
            setTextarea(noteInfo.desc);
        } else {
            setInput('');
            setTextarea('');            
        }
    }, [modal])
    return (
        <Transition onClick={() => { setModal(false) }} className="modal" show={modal}>
            <div className="modal__form" onMouseDown={(event) => { event.stopPropagation() }}>
                <h3 className="modal__title">
                    { noteInfo ? words.titlewindowedit[lang] : words.titlewindow[lang]}
                </h3>
                <div className="modal__content">
                    <label>
                        <span>Title</span>
                        <input
                            value={input}
                            type="text"
                            placeholder='Title'
                            onChange={(event) => { setInput(event.target.value); }}
                        />
                    </label>
                    <label>
                        <span>Content</span>
                        <textarea
                            value={textarea}
                            rows={1}
                            placeholder='Content'
                            onChange={(event) => { setTextarea(event.target.value); }}
                        ></textarea>
                    </label>
                </div>
                <div className="modal__controls">
                    <button onClick={closeModal} className='btn btn_red'>{words.closebtn[lang]}</button>
                    {
                        noteInfo 
                        ?
                        <button onClick={editHandle} className='btn'>{words.editwindowbtn[lang]}</button>
                        :
                        <button onClick={addHandle} className='btn'>{words.addbtn[lang]}</button>
                    }
                </div>
            </div>
        </Transition>
    )
}

export default Modal