import { useState } from "react";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    feedback: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target; // Destructure name and value from the event
    console.log(`Updating ${name}:`, value);
    setFormData((prevData) => ({
      ...prevData,
      [name]: value, // Update only the field that matches the input's name
    }));
  };

  return (
    <div className="form-container">
      <h1>Feedback Form</h1>
      <form>
        <label>
          Name:
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Email:
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        <br />
        <label>
          Feedback:
          <textarea
            type="feedback"
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            maxLength={200}
            placeholder="Please write your comments here..."
          />
        </label>
        <p className="char-count">
        {formData.feedback.length}/200 characters
        </p>
        <button
        type="submit"
        disabled={!formData.name || !formData.email || !formData.feedback}>Submit</button>

      </form>
    <div className="preview">
      <h2>Live Preview</h2>
      <p>Name: {formData.name}</p>
      <p>Email: {formData.email}</p>
      <p>Feedback: {formData.feedback}</p>
    </div>
    </div>
  );
}

export default FeedbackForm;