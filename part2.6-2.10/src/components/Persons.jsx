const Persons =({personsToShow})=>{
    return <>
        <div>
            {personsToShow.map((p,i)=><p key={i}>{p.name}  {p.number}</p>)}
        </div>
    </>
}

export default Persons