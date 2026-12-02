export const isValidPublicId = (value: string): boolean => {
  const id = Number(value)

  return Number.isInteger(id) && id >= 100000 && id <= 999999
}
