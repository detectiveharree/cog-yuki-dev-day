import Papa from 'papaparse'
import { saveAs } from 'file-saver'

export function exportToCsv(data: Record<string, unknown>[], filename: string): void {
  const csv = Papa.unparse(data, { delimiter: ';', header: true })
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' })
  saveAs(blob, filename)
}

export function parseCsv<T>(file: File): Promise<T[]> {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      delimiter: ';',
      skipEmptyLines: true,
      complete: (results) => resolve(results.data as T[]),
      error: (error) => reject(error),
    })
  })
}
