import { Html } from '@react-email/components'

const previewProps = {
  message: 'hello world',
}

export default function Email(props = previewProps) {
  return (
    <Html>{props.message}</Html>
  )
}
