import React from 'react';

const UserList = ({ user }) => {
  console.log(user);
  return (
    <div style={{ padding: '10px', border: '1px solid #ccc', margin: '5px' }}>
      <strong>{user.name}</strong>
      <p>Status: {user.id}</p>
      <p>title: {user.title}</p>
      <p>price: {user.price}</p>
      <p>Catogory: {user.category}</p>
      <div>
        <img style={{ padding: '10px', border: '1px solid #ccc', margin: '5px', width:'80px' }}
         src={user.image}alt="book" />
      </div>
    </div>
  );
};

export default UserList;