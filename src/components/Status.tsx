export interface StatusProps {
  status: string
}

export default function Status({ status }: StatusProps): JSX.Element {
  return <div className="status">{status}</div>
}