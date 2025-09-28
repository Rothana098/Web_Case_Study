import { useState } from "react";

function UserFrom() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subscribe: false,
  });

  const handleChange = (e) => {
    const {name, value, type, checked} = e.target;
    setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = (e) => {
    alert(`Form Summited: ${JSON.stringify(formData, null, 2)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <h2>User Form</h2>
      <div>
        <label htmlFor="">Name</label>
        <input 
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
         />
        <label htmlFor="">Email</label> 
        <input 
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
         />
        <label htmlFor="">Subscribe To NewsLetter</label> 
        <input 
            type="checkbox"
            name="subscribe"
            checked={formData.subscribe}
            onChange={handleChange}
         />
      </div>
      <button type="submit"> Submit</button>
      <div className="form-preview">
        <h3>Live Preview:</h3>
        <p>Name: {formData.name || 'Not Previded'}</p>
        <p>Name: {formData.email || 'Not Previded'}</p>
        <p>Name: {formData.subscribe ? 'Yes' : 'No'}</p>
      </div>
    </form>
  );
}

export default UserFrom;
