const MessageExito = ({message}) => {
    if (message === null) {
        return null;
    }
    return ( 
    <div className='exito'>
        {message}
    </div>
    );
}
 
export default MessageExito;