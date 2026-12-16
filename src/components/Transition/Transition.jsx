import { useEffect, useRef } from "react";

const Transition = ({className, children, show, onClick}) => {
    const elem = useRef(null);
    useEffect(()=>{
        if (elem.current && show) {
            elem.current.classList.add('active')
        }
        else if(elem.current && !show) {
            elem.current.classList.remove('active')
        }
    })
    // console.log(onClick);
  return (
    <div onMouseDown={onClick} ref={elem} className={className}>
        {children}
    </div>
  )
}

export default Transition