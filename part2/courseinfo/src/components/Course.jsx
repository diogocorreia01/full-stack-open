const Course = ({course}) => {
  const parts = course.parts

  const total = parts.reduce((s, p) => {
    console.log('what is happening', s, p)
    return s + p.exercises
  }, 0)

  console.log('Total final:', total)

  return (
    <div>
      <h1>{course.name}</h1>

      {course.parts.map(parts => 
        <p key={parts.id}>{parts.name} {parts.exercises}</p>
      )}

      <p><b>total of {total} exercises</b></p>
    </div>
  )
}

export default Course