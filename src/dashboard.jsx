import React from 'react'
import {Link} from 'react-router-dom'

// Child Component
const Child = ({ name, index }) => {
  return (
    <div style={{ border: '2px solid #333', margin: '10px', padding: '20px', borderRadius: '8px' }}>
      <h3>Child {index}</h3>
      <p><strong>Name:</strong> {name}</p>
    </div>
  )
}

// Parent Component
const Dashboard = () => {
  // 4 children names
  const childrenNames = ['Rahul', 'Priya', 'Amit', 'Sneha']

  return (
    <div>
      <header>
        <h1>Parent Component - Dashboard</h1>
      </header>
      <nav>
        <Link to='/profile'>Profile</Link>
        <Link to='/setting'>Setting</Link>
      </nav>
      <main>
        <h2>Parent to Child Communication</h2>
        <p>Parent component passing names to 4 child components:</p>
        
        <div>
          {childrenNames.map((name, index) => (
            <Child 
              key={index} 
              name={name} 
              index={index + 1} 
            />
          ))}
        </div>
      </main>
    </div>
  )
}

export default Dashboard
