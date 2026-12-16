import { useContext } from 'react';
import { delImg, editImg } from '../../assets/image'
import './notes.css'
import { NotesContext } from '../../store/NotesProvider';

const NotesItem = ({grid, note}) => {
    const {id, title, desc, date} = note;
    const {delNote, getNote, words, lang} = useContext(NotesContext)
    // console.log(note);
  return (
    <div className="card">
        <div className={ grid ? '' : "card__content"}>
            <h3 className="card__title">{title}</h3>
            <p className="card__date">{date}</p>
        </div>
        <p className="card__desc">{desc}</p>
        <div className="card__controls">
            <button onClick={()=>{getNote(id)}} className="btn">
                <img src={editImg} alt="" />
                {words.editbtn[lang]}
            </button>
            <button onClick={()=>{delNote(id)}} className="btn btn_red">
                <img src={delImg} alt="" />
                {words.deledit[lang]}
            </button>
        </div>
    </div>
  )
}

export default NotesItem