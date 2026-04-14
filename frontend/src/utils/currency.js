const rwfFormatter = new Intl.NumberFormat('en-RW', {
  style: 'currency',
  currency: 'RWF',
  maximumFractionDigits: 0,
})

const formatRwf = (value) => rwfFormatter.format(Number(value) || 0)

export default formatRwf
