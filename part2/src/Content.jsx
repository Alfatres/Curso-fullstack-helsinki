import Part from "./Part";

const Content = ({parts}) => {
    return ( <div>
            {parts.map(part => (
                <Part key={part.id} name={part.name} exercices={part.exercices}  />
            ))}

            </div>
        );
}
 
export default Content;