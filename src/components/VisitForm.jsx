// src/components/VisitForm.jsx
import React, { useState, useEffect } from "react";
import { supabase } from "../supabaseClient";


const VisitForm = ({ onSuccess }) => {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState("");
  const [newCustomerName, setNewCustomerName] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    const { data, error } = await supabase
      .from("customers")
      .select("id, name")
      .order("name");
    if (error) console.error(error);
    else setCustomers(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    let customerId = selectedCustomer;

    // If "Other" is selected, create a new customer first
    if (selectedCustomer === "other" && newCustomerName.trim()) {
      const { data: newCustomer, error: customerError } = await supabase
        .from("customers")
        .insert([{ name: newCustomerName }])
        .select()
        .single();

      if (customerError) {
        console.error(customerError);
        setLoading(false);
        return;
      }
      customerId = newCustomer.id;
    }

    // Insert visit
    const { error: visitError } = await supabase.from("visits").insert([
      {
        customer: customerId,
        date,
        location,
        purpose,
        notes,
      },
    ]);

    if (visitError) {
      console.error(visitError);
    } else {
      if (onSuccess) onSuccess();
      resetForm();
    }

      setTimeout(() => {
      window.location.href = "/employee-dashboard"; // or the correct route
      }, 1500);

    setLoading(false);
  };

  const resetForm = () => {
    setSelectedCustomer("");
    setNewCustomerName("");
    setDate("");
    setLocation("");
    setPurpose("");
    setNotes("");
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow-md max-w-md mx-auto">
      <h2 className="text-xl font-bold mb-4">Add Visit</h2>

      {/* Customer Select */}
      <label className="block mb-2">Customer</label>
      <select
        value={selectedCustomer}
        onChange={(e) => setSelectedCustomer(e.target.value)}
        className="border p-2 w-full mb-3"
        required
      >
        <option value="">Select a customer</option>
        {customers.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
        <option value="other">Other</option>
      </select>

      {selectedCustomer === "other" && (
        <input
          type="text"
          placeholder="Enter new customer name"
          value={newCustomerName}
          onChange={(e) => setNewCustomerName(e.target.value)}
          className="border p-2 w-full mb-3"
          required
        />
      )}

      {/* Date */}
      <label className="block mb-2">Date</label>
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border p-2 w-full mb-3"
        required
      />

      {/* Location */}
      <label className="block mb-2">Location</label>
      <input
        type="text"
        placeholder="Visit location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="border p-2 w-full mb-3"
      />

      {/* Purpose */}
      <label className="block mb-2">Purpose</label>
      <input
        type="text"
        placeholder="Purpose of visit"
        value={purpose}
        onChange={(e) => setPurpose(e.target.value)}
        className="border p-2 w-full mb-3"
        required
      />

      {/* Notes */}
      <label className="block mb-2">Notes</label>
      <textarea
        placeholder="Additional notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        className="border p-2 w-full mb-3"
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        {loading ? "Saving..." : "Save Visit"}
      </button>
    </form>
  );
};

export default VisitForm;
