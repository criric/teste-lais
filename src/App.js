import './App.css';
import { Card } from './components/Card';
import { SearchCEPForm } from './components/SearchCEPForm';
import { useState } from 'react';

/*
    {
      "cep": "01001-000",
      "logradouro": "Praça da Sé",
      "complemento": "lado ímpar",
      "unidade": "",
      "bairro": "Sé",
      "localidade": "São Paulo",
      "uf": "SP",
      "estado": "São Paulo",
      "regiao": "Sudeste",
      "ibge": "3550308",
      "gia": "1004",
      "ddd": "11",
      "siafi": "7107"
    }
      */

function App() {
  const [data, setData] = useState([]);
  return (
    <div className="App">
      <SearchCEPForm setData={setData} />
      <Card data={data} />
    </div>
  );
}

export default App;
