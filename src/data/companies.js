// Companies for the logo marquee. `icon` names a react-icons/si export when a
// brand glyph is available; otherwise the component falls back to a clean
// wordmark. `color` tints the glyph/name on hover.
export const companies = [
  { name: 'Google', icon: 'SiGoogle', color: '#4285F4' },
  { name: 'Microsoft', icon: null, color: '#5E5E5E' },
  { name: 'Amazon', icon: null, color: '#FF9900' },
  { name: 'Meta', icon: 'SiMeta', color: '#0866FF' },
  { name: 'Apple', icon: 'SiApple', color: '#A2AAAD' },
  { name: 'Netflix', icon: 'SiNetflix', color: '#E50914' },
  { name: 'Infosys', icon: 'SiInfosys', color: '#007CC3' },
  { name: 'TCS', icon: 'SiTcs', color: '#EB1C2D' },
  { name: 'Wipro', icon: 'SiWipro', color: '#341C53' },
  { name: 'Accenture', icon: 'SiAccenture', color: '#A100FF' },
  { name: 'IBM', icon: null, color: '#1F70C1' },
  { name: 'Oracle', icon: null, color: '#C74634' },
  { name: 'Adobe', icon: null, color: '#FF0000' },
  { name: 'Intel', icon: 'SiIntel', color: '#0071C5' },
  { name: 'Cisco', icon: 'SiCisco', color: '#1BA0D7' },
  { name: 'Samsung', icon: 'SiSamsung', color: '#1428A0' },
  { name: 'Salesforce', icon: 'SiSalesforce', color: '#00A1E0' },
  { name: 'Nvidia', icon: 'SiNvidia', color: '#76B900' },
]

// Split into two rows that scroll in opposite directions.
const mid = Math.ceil(companies.length / 2)
export const companiesRowOne = companies.slice(0, mid)
export const companiesRowTwo = companies.slice(mid)
