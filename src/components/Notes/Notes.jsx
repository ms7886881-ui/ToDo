import { useContext, useState } from 'react';
import { gridImg, listImg } from '../../assets/image';
import './notes.css';
import NotesItem from './NotesItem';
import { NotesContext } from '../../store/NotesProvider';
// import { NotesContext } from '../../App';

const Notes = () => {
  const [grid, setGrid] = useState(true);
  const {notes, search, words, lang} = useContext(NotesContext)
  const list = notes.filter((elem)=>{
    const result = elem.title.concat(elem.desc).concat(elem.date).toLowerCase().includes(search.toLowerCase());
    return result;
  })
  // console.log(notes);
  return (
    <div className="notes container">
        <div className="notes__top">
            <h2 className="notes__title">
              { list.length > 0 ? words.infobar[lang] : words.noinfobar[lang]}
            </h2>
            <button onClick={()=>{setGrid(!grid)}} className="notes__btn">
                <img src={ grid ? listImg : gridImg} alt="" />
                <span>{ grid ? words.list[lang] : words.grid[lang] }</span>
            </button>
        </div>
        <div className={`notes__list ${ grid ? '' : 'active' }`}>
          {
            list.map((elem)=>(
              <NotesItem key={elem.id} grid={grid} note={elem}/>
            ))
          }
                 
        </div>
    </div>
  )
}

export default Notes