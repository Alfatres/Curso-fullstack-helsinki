const Notificacion = ({message}) => {
    if (message === null) {
        return null;
    }
    return ( 
    <div className='exito'>
        {message}
    </div>
    );
}
 
export default Notificacion;