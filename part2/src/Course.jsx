const Header = ({header})=>{
  return <h1>{header}</h1>
}
const Course = ({course})=>{
  // console.log('course',course)
  const sum = course.parts.reduce((s,p)=>s+p.exercises,0);
  return <>
    <Header header={course.name}/>
    {course.parts.map(part=><p>{part.name} {part.exercises}</p>)}
    <strong>Total of {sum} exercises</strong>
  </>
}

export default Course;