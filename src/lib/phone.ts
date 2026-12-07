export function toInternationalPakistaniNumber(phone: string): string {
  const digits = phone.replace(/\D/g, '')
  if (digits.startsWith('0092')) return digits.slice(2)
  if (digits.startsWith('92')) return digits
  if (digits.startsWith('0') && digits.length === 11) {
    return `92${digits.slice(1)}`
  }
  return digits
}
