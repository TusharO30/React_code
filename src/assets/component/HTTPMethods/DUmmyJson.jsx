import React,{ useState } from 'react';

const DUmmyJson = () => {
  const [dummy, setDummy] = useState([]);

  const fetchData = () => {
    fetch("https://dummyjson.com/users")
      .then(res => res.json())
      .then(data => {
        console.log(data.users);
        setDummy(data.users);
      })
  };

  return (
    <div>
      <button onClick={fetchData}>Fetch Data</button>

      <ul>
        {dummy.map((item) => (
          <li key={item.id}>
            FirstName: {item.firstName} <br/>
            LastName: {item.lastName} <br/>
            Age: {item.age} <br/><br/>
            Gender: {item.gender}<br/><br/>
            Email: {item.email}<br/><br/>
            Phone: {item.phone}<br/><br/>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default DUmmyJson;
