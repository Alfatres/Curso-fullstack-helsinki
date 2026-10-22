const Total = ({partss}) => {
    const total = partss.reduce((sum, part) => sum + part.exercices,0)

    return ( 
        <div>
            <strong>Total: {total} exercices</strong>
        </div>
     );
}
 
export default Total;