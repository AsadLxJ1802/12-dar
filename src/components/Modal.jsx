


function Modal({ children, showModal, setShowModal, extraStyle }) {
    if (!showModal) return null;
  
    return (
      <div  id="wrapper" onClick={(e) => e.target.id === "wrapper" && setShowModal(false)} className="fixed inset-0 bg-black/60 duration-300  backdrop-blur flex items-center justify-center z-50">
        <div className={`bg-white rounded-2xl p-5 w-150 h-100  duration-300 ${extraStyle}`}>{children}</div>
      </div>
    )
  }
  
  export default Modal;
  