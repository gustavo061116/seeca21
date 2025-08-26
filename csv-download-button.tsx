"use client"

export function CSVDownloadButton() {
  const downloadCSV = () => {
    const csvHeader = "Data/Hora,Nome,Email,Telefone,Fonte"
    const csvContent = `${csvHeader}\n`

    const blob = new Blob([csvContent], { type: "text/csv" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "leads-seca21.csv"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)
  }

  return (
    <button
      onClick={downloadCSV}
      className="fixed bottom-4 right-4 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg shadow-lg transition-colors z-50"
    >
      📊 Baixar Template CSV
    </button>
  )
}
