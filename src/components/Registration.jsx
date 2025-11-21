import { useState } from "react";

export default function Registration() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    retype: "",
    buy: false,
    sell: false,
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  return (
    <div className="registration">
      <h2>Registration</h2>

      <div className="row">
        <label className="labelText">Name:</label>
        <input
          className="inputText"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label className="labelText">Email:</label>
        <input
          className="inputText"
          name="email"
          value={form.email}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label className="labelText">Password:</label>
        <input
          className="inputText"
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <label className="labelText">Re-type Password:</label>
        <input
          className="inputText"
          type="password"
          name="retype"
          value={form.retype}
          onChange={handleChange}
        />
      </div>

      <div className="checkbox-group">
        <label>
          <input
            type="checkbox"
            name="buy"
            checked={form.buy}
            onChange={handleChange}
          />{" "}
          I want to buy produce directly from allotment owners.
        </label>

        <label>
          <input
            type="checkbox"
            name="sell"
            checked={form.sell}
            onChange={handleChange}
          />{" "}
          I want to sell produce from my allotment.
        </label>

        <label>
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
          />{" "}
          I agree to the Terms of Use and Privacy Policy.
        </label>
      </div>

      <button className="submitBtn">Submit</button>
    </div>
  );
}
