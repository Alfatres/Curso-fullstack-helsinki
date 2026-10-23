
import Course from "./Course";


const App = () => {
    const course = [
{
  id: 1,
  name: 'Half Stack application development',
  parts: [
    {
      name:'Fundamentals of React',
      exercices: 10,
      id: 1
    },
    {
      name:'Using props to pass date',
      exercices: 7,
      id: 2
    },
    {
      name:'State of a component',
      exercices: 14,
      id: 3
    },
    {
      name: 'Redux',
      exercices: 11,
      id: 4
    }
  ]
},
{
  id: 2,
  name: 'Node.js',
  parts: [
    {
      name:'Routing',
      exercices: 3,
      id: 1
    },
    {
      name: 'Middlewares',
      exercices: 7,
      id: 2
    }
  ]
}
];

    return ( <div>
              <h1>Web development curriculum</h1>
              {course.map(course => (
                <Course key={course.id} course={course} />
              ))}
            </div> );
}
 
export default App;