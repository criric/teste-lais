export const Card = ({data}) => {
  return (
    <div className="card">
      <h4 className="card-title">CEP: {data.cep}</h4>
      <p className="card-info">Logradouro: {data.logradouro}</p>
      <p className="card-info">Bairro: {data.bairro}</p>
      <p className="card-info">Localidade: {data.localidade} - {data.uf}</p>
    </div>
  )
}