import { render } from '@react-email/render'

import Email from './email'

export function renderEmail(message: string) {
  return render(Email({ message }))
}
