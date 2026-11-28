
const Practise = () => {
    const arr =["John","Mike","Henry"];
  return (
    <div>
        {arr.map((name,index) =>(
       <h1 key={index}>{name}</h1>
        ))}

    </div>
  )
}

export default Practise
