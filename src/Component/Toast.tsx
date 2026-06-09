
interface ToastProps{
  message: string;
};



const Toast = ({message}:ToastProps) => {
  if (!message) return null;
  return (
    <div className="fixed top right-5 bg-black text-white px-5 py-3 shadow-xl animate-pulse rounded">{message}</div>
  )
}

export default Toast