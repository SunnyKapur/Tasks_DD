import { useParams } from 'react-router'

const Clients = () => {
  let data = useParams()
  console.log(data)
  return (
    <div>Clients</div>
  )
}

export default Clients