export default function Casa(props) {
  return (
    <button
      onClick={props.clicar}
      style={{
        width: '50px',
        height: '50px',
        fontSize: '20px',
        margin: '2px',
      }}
    >
      {props.valor}
    </button>
  )
}
