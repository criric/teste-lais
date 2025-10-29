import {useState} from 'react';

export const SearchCEPForm = ({setData}) => {
  const [cep, setCep] = useState('');
  const handleChangeCep = (value) => {
    setCep(value);
  }

  const handleSubmit = async (event) => {
    event.preventDefault();
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`)
    const data = await response.json();
    console.log(data);
    setData(data);
  }

  return (
    <form onSubmit={handleSubmit}>
      <input className='search-input' type="text" placeholder="Enter CEP" onChange={(e) => handleChangeCep(e.target.value)} />
      <button className='search-button' type="submit">Search</button>
    </form>
  )
}