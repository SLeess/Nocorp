"use client";
import Image from "next/image";
import { FormField, TextInput } from '@/Components/modals';
import { useEffect, useMemo, useRef, useState } from "react";

export default function Home() {
  const [form, setForm] = useState({});
  const [items, setItems] = useState([]);

  const handleOnChangeAttr = (e, name) => {
    setForm((f) => ({...f, [name]: e.target.value}));
  }

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    const res = await fetch('/api/items');
    const data = await res.json();
    setItems(data.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/items', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });
      fetchItems();
      setForm({ name: '', description: '' });
    } catch (error) {
      console.log(error);
    }
  };


  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-row gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-xl text-red-800 font-semibold border border-sm border-white px-2 py-3 rounded-sm">Converse com nossa equipe</h1>
        <form onSubmit={handleSubmit}>
          
          <FormField label="Nome Completo" obrigatorio={true}>
            <TextInput value={form.nome} onChange={(e) => handleOnChangeAttr(e, "nome")} placeholder="ex: Leandro Freitas" />
          </FormField>
          <FormField label="Endereço de Email" obrigatorio={true}>
            <TextInput value={form.email} onChange={(e) => handleOnChangeAttr(e, "email")} placeholder="ex: seuemail@seudominio.com" />
          </FormField>
          <FormField label="Empresa Atual" obrigatorio={true}>
            <TextInput value={form.empresa} onChange={(e) => handleOnChangeAttr(e, "empresa")} placeholder="ex: Nocorp" />
          </FormField>
          <FormField label="Cargo Atual" obrigatorio={true}>
            <TextInput value={form.cargo} onChange={(e) => handleOnChangeAttr(e, "cargo")} placeholder="ex: Desenvolvedor Full-Stack" />
          </FormField>
          <button type="submit" className="bg-red-700 text-white px-4 py-2 mt-2 mx-auto rounded-sm text-center">Enviar</button>
        </form>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <ul>
         {items.map((item) => (
           <li key={item._id}>
             {item.nome} - {item.email} - {item.empresa} - {item.cargo}
           </li>
         ))}
       </ul>
      </footer>
    </div>
  );
}
// import { useState, useEffect } from 'react';

// export default function Home() {
//   const [items, setItems] = useState([]);
//   const [form, setForm] = useState({ name: '', description: '' });

//   useEffect(() => {
//     fetchItems();
//   }, []);

//   const fetchItems = async () => {
//     const res = await fetch('/api/items');
//     const data = await res.json();
//     setItems(data.data);
//   };

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await fetch('/api/items', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(form),
//       });
//       fetchItems();
//       setForm({ name: '', description: '' });
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div>
//       <h1>Items</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           name="name"
//           placeholder="Item name"
//           value={form.name}
//           onChange={handleChange}
//         />
//         <input
//           name="description"
//           placeholder="Item description"
//           value={form.description}
//           onChange={handleChange}
//         />
//         <button type="submit">Add Item</button>
//       </form>

//       <ul>
//         {items.map((item) => (
//           <li key={item._id}>
//             {item.name} - {item.description}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }