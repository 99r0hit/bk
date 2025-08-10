import React, { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";
import "./OpportunityForm.css"; // Add a CSS file for styling

const OpportunityForm = () => {
  const [customers, setCustomers] = useState([]);
  const [formData, setFormData] = useState({
    selectedCustomer: "",
    newCustomerName: "",
    project: "",
    description: "",
    notes: "",
    stage: "1",
  });
  const [message, setMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    const fetchCustomers = async () => {
      const { data, error } = await supabase.from("customers").select("*");
      if (error) {
        setMessage({ type: "error", text: "Error fetching customers." });
      } else {
        setCustomers(data);
      }
    };

    fetchCustomers();
  }, []);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ type: "", text: "" });

    let customerId = formData.selectedCustomer;

    if (formData.selectedCustomer === "other" && formData.newCustomerName.trim()) {
      const { data: newCustomer, error: customerError } = await supabase
        .from("customers")
        .insert({ name: formData.newCustomerName.trim() })
        .select()
        .single();

      if (customerError) {
        setMessage({ type: "error", text: "Failed to create customer: " + customerError.message });
        return;
      }
      customerId = newCustomer.id;
    }

    const userId = localStorage.getItem("user_id");
    if (!userId) {
      setMessage({ type: "error", text: "User ID not found in localStorage." });
      return;
    }

    const { error: insertError } = await supabase.from("opportunities").insert({
      customer: customerId,
      project: formData.project,
      description: formData.description,
      notes: formData.notes,
      stage: formData.stage,
      user_id: userId,
    });

    if (insertError) {
      setMessage({ type: "error", text: "Failed to save opportunity: " + insertError.message });
    } else {
      setMessage({ type: "success", text: "Opportunity saved successfully!" });
      setFormData({
        selectedCustomer: "",
        newCustomerName: "",
        project: "",
        description: "",
        notes: "",
        stage: "1",
      });

      setTimeout(() => {
      window.location.href = "/employee-dashboard"; // or the correct route
      }, 1500);
    }
  };

  return (
    <div className="opportunity-form-container">
      <h2>Add Opportunity</h2>

      {message.text && (
        <p className={message.type === "error" ? "error-text" : "success-text"}>
          {message.text}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label>Customer:</label>
        <select
          name="selectedCustomer"
          value={formData.selectedCustomer}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Customer --</option>
          {customers.map((cust) => (
            <option key={cust.id} value={cust.id}>
              {cust.name}
            </option>
          ))}
          <option value="other">Other</option>
        </select>

        {formData.selectedCustomer === "other" && (
          <>
            <label>New Customer Name:</label>
            <input
              type="text"
              name="newCustomerName"
              value={formData.newCustomerName}
              onChange={handleChange}
              required
            />
          </>
        )}

        <label>Project:</label>
        <input
          type="text"
          name="project"
          value={formData.project}
          onChange={handleChange}
          required
        />

        <label>Description:</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
        />

        <label>Notes:</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
        />

        <label>Stage:</label>
        <select name="stage" value={formData.stage} onChange={handleChange}>
          {Array.from({ length: 8 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1} - Stage {i + 1}
            </option>
          ))}
        </select>

        <button type="submit">Save Opportunity</button>
      </form>
    </div>
  );
};

export default OpportunityForm;
