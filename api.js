import axios from 'axios';

async function submitFormData(formData) {
  const response = await fetch('http://localhost:8000/api/items', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
  });
  return response.json();
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('your-form-id');
  if (form) {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const formData = {
        id: { type: String, required: true, unique: true },
        name: { type: String, required: true },
        description: { type: String, default: '' },
        price: { type: Number, required: true },
        createdAt: { type: Date, default: Date.now }
      };
      await submitFormData(formData);
    });
  }
});