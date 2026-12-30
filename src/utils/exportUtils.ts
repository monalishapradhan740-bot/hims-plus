import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
// import tdccolLogoUrl from '../assets/TDCCOLlogo.png';

/** Load an image URL into a base64 data-URL via HTMLImageElement + canvas */
// const imgToBase64 = (url: string): Promise<{ data: string; format: string; width: number; height: number }> =>
//   new Promise((resolve, reject) => {
//     const img = new Image();
//     // Removed crossOrigin='anonymous' to prevent local dev server CORS blocking for same-origin assets
//     img.onload = () => {
//       const canvas = document.createElement('canvas');
//       canvas.width  = img.naturalWidth;
//       canvas.height = img.naturalHeight;
//       canvas.getContext('2d')!.drawImage(img, 0, 0);
//       const data = canvas.toDataURL('image/png');          // always PNG
//       resolve({ data, format: 'PNG', width: img.naturalWidth, height: img.naturalHeight });
//     };
//     img.onerror = reject;
//     img.src = url;
//   });

/** Format date as DD/MM/YYYY HH:MM:SS */
const formatDateTime = (d: Date) => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}  ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
};

/**
 * Export table data to PDF — A4 portrait, TDCCOL logo, title, date & time.
 * Usage:
 *   onExportPDF={(rows) => exportToPDF(columns, rows, 'staff-list', 'Staff List')}
 */
export const exportToPDF = async (
  columns: any[],
  rows: any[],
  fileName: string = 'table-data',
  title?: string,
) => {
  // A4 portrait: 210 × 297 mm
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth(); // 210
  const now       = new Date();

  // ── Logo (top-left) ───────────────────────────────────────
  // try {
  //   // const { data, format, width, height } = await imgToBase64(tdccolLogoUrl);
  //   const targetHeight = 18;
  //   const targetWidth = (width / height) * targetHeight;
  //   doc.addImage(data, format, 10, 6, targetWidth, targetHeight);
  // } catch (err) {
  //   console.warn('Failed to load logo for PDF export', err);
  // }

  // ── Title (center) ────────────────────────────────────────
  const displayTitle = title ?? fileName;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(36, 92, 145);
  doc.text(displayTitle, pageWidth / 2, 16, { align: 'center' });

  // ── Date & Time (top-right) ───────────────────────────────
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(80, 80, 80);
  doc.text(`Date: ${formatDateTime(now)}`, pageWidth - 10, 10, { align: 'right' });

  // ── Divider ───────────────────────────────────────────────
  doc.setDrawColor(36, 92, 145);
  doc.setLineWidth(0.5);
  doc.line(10, 26, pageWidth - 10, 26);

  // ── Table ─────────────────────────────────────────────────
  const SKIP_IDS = new Set(['mrt-row-actions', 'sino', 'action', 'select', 'appIcon']);
  const exportColumns = columns.filter(
    col => col.accessorKey || (col.id && !SKIP_IDS.has(col.id)),
  );

  const tableHeaders = exportColumns.map(col => col.header ?? col.id ?? '');
  const tableData    = rows.map(row =>
    exportColumns.map(col => {
      const key   = col.accessorKey ?? col.id;
      const value = row.original ? row.original[key] : row[key];
      return value !== undefined && value !== null ? String(value) : '';
    }),
  );

  autoTable(doc, {
    head:               [tableHeaders],
    body:               tableData,
    startY:             30,
    styles:             { fontSize: 8, cellPadding: 3, overflow: 'linebreak' },
    headStyles:         { fillColor: [36, 92, 145], textColor: 255, fontStyle: 'bold', halign: 'center' },
    alternateRowStyles: { fillColor: [240, 248, 255] },
    margin:             { left: 10, right: 10 },
    tableWidth:         'auto',
  });

  const safeDate = formatDateTime(now).replace(/[/: ]/g, '-');
  doc.save(`${fileName}_${safeDate}.pdf`);
};

/**
 * Export table data to Excel (.xlsx).
 * Usage:
 *   onExportExcel={(rows) => exportToExcel(columns, rows, 'staff-list')}
 */
export const exportToExcel = async (
  columns: any[],
  rows: any[],
  fileName: string = 'table-data',
  sheetName: string = 'Data',
) => {
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet(sheetName);

  const exportColumns = columns.filter(col => col.accessorKey || (col.id && col.id !== 'mrt-row-actions' && col.id !== 'sino'));

  worksheet.columns = exportColumns.map(col => ({
    header: col.header ?? col.id ?? '',
    key: col.accessorKey ?? col.id,
    width: 22,
  }));

  rows.forEach(row => {
    const rowData = row.original ?? row;
    worksheet.addRow(rowData);
  });

 
  const headerRow = worksheet.getRow(1);
  headerRow.font = { color: { argb: 'FFFFFFFF' }, bold: true };
  headerRow.fill = {
    type: 'pattern',
    pattern: 'solid',
    fgColor: { argb: 'FF245C91' }, // #245C91
  };
  headerRow.alignment = { vertical: 'middle', horizontal: 'center' };

  const buffer = await workbook.xlsx.writeBuffer();
  const blob = new Blob([buffer], {
    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  });
  saveAs(blob, `${fileName}_${Date.now()}.xlsx`);
};
