import React from 'react';
import UserList from './UserList'; // Import the component from the other file
import userData from './userData.json'; // Import the actual JSON data

function App() {
  // 'userData' is now a JavaScript array in this scope
  
  return (
    <div>
      <h1>List of Users</h1>
      {/* Iterate over the data and pass the 'user' object as a prop */}
      {userData.map((user) => (
      
        <UserList 
          key={user.id} 
          user={user} // Pass the single user object via the 'user' prop
        />
      ))}
    </div>
  );
}

export default App;

    


