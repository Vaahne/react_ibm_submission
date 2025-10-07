import { useState } from 'react'
import Filter from './components/Filter'
import PersonForm from './components/PersonForm'
import Persons from './components/Persons'

const App = () => {
  const [persons, setPersons] = useState([
    { name: 'Arto Hellas', number: '040-123456', id: 1 },
    { name: 'Ada Lovelace', number: '39-44-5323523', id: 2 },
    { name: 'Dan Abramov', number: '12-43-234345', id: 3 },
    { name: 'Mary Poppendieck', number: '39-23-6423122', id: 4 },
    { name: 'Arto Hellas' ,number: '129-21-3111'}
  ])

  const [newName, setNewName] = useState('')
  const [newNumber,setNewNumber] = useState('')
  const [filter,setFilter] = useState('')

  const handleNameChange = (e)=>{
    console.log("value ",e.target.value )
    setNewName(e.target.value)
  }

  const handleNumberChange = (e)=>{
    console.log("value ",e.target.value )
    setNewNumber(e.target.value)
  }

  const handleFilter = (e)=>{
    setFilter(e.target.value)
  }

  const personsToShow = persons.filter(p=> p.name.toLowerCase().includes(filter.toLowerCase()))


  const addName = (e)=>{
    e.preventDefault()

    const exists = persons.some(p=>p.name.toLocaleLowerCase() == newName.toLowerCase())

    if(exists){
        alert("Name already found")
        return
    }

    setPersons([...persons,{name:newName,number:newNumber}]);
    // console.log('persons',persons)
    setNewName('')
    setNewNumber('')
    // console.log('button clicked',e.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>
      {/* <div>
        Filter show with: <input onChange={handleFilter}/>
      </div> */}
      <Filter handleFilter={handleFilter}/>
      
      <h2>Add a new</h2>
       <PersonForm addName={addName} newName={newName} handleNameChange={handleNameChange} newNumber={newNumber} handleNumberChange={handleNumberChange}/>
    
      <h2>Numbers</h2>
      <Persons personsToShow={personsToShow}/>
      {/* <div>{personsToShow.map((p,i)=><p key={i}>{p.name} {p.number}</p>)}</div> */}
    </div>
  )
}

export default App