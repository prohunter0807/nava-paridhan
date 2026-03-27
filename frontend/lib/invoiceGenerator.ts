import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

interface InvoiceData {
  orderId: string;
  orderDate: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  subtotal: number;
  shipping: number;
  tax: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
}

export function generateInvoicePDF(data: InvoiceData): jsPDF {
  const doc = new jsPDF();
  
  const primaryColor: [number, number, number] = [249, 115, 22];
  const textColor: [number, number, number] = [0, 0, 0];
  const lightGray: [number, number, number] = [240, 240, 240];

  // HEADER
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('NAVA PARIDHAN', 105, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'italic');
  doc.text('Divine Elegance', 105, 28, { align: 'center' });

  // INVOICE TITLE
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', 20, 55);

  // Invoice Details Box
  doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.roundedRect(20, 60, 170, 25, 3, 3, 'F');
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(`Invoice Number: ${data.orderId}`, 25, 68);
  doc.text(`Date: ${new Date(data.orderDate).toLocaleDateString('en-IN')}`, 25, 74);
  doc.text(`Payment Method: ${data.paymentMethod}`, 25, 80);
  
  doc.setFont('helvetica', 'bold');
  const statusColor = data.paymentStatus === 'paid' ? [34, 197, 94] : [239, 68, 68];
  doc.setTextColor(statusColor[0], statusColor[1], statusColor[2]);
  doc.text(`Status: ${data.paymentStatus.toUpperCase()}`, 130, 74);
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);

  // CUSTOMER DETAILS
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('BILL TO:', 20, 95);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text(data.customerName, 20, 102);
  doc.text(data.address.line1, 20, 108);
  if (data.address.line2) {
    doc.text(data.address.line2, 20, 114);
  }
  doc.text(`${data.address.city}, ${data.address.state}`, 20, 120);
  doc.text(`PIN: ${data.address.pincode}`, 20, 126);
  doc.text(`Phone: ${data.customerPhone}`, 20, 132);
  doc.text(`Email: ${data.customerEmail}`, 20, 138);

  // COMPANY DETAILS
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('FROM:', 130, 95);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Nava Paridhan', 130, 102);
  doc.text('123, Divine Plaza', 130, 108);
  doc.text('MG Road, Bangalore', 130, 114);
  doc.text('Karnataka - 560001', 130, 120);
  doc.text('Phone: +91 (555) 123-4567', 130, 126);
  doc.text('GST: 29XXXXX1234X1Z5', 130, 132);

  // ORDER ITEMS TABLE
  autoTable(doc, {
    startY: 150,
    head: [['Item', 'Qty', 'Price', 'Total']],
    body: data.items.map(item => [
      item.name,
      item.quantity.toString(),
      `₹${item.price.toLocaleString('en-IN')}`,
      `₹${(item.price * item.quantity).toLocaleString('en-IN')}`
    ]),
    theme: 'grid',
    headStyles: {
      fillColor: primaryColor,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 11
    },
    bodyStyles: {
      fontSize: 10
    },
    columnStyles: {
      0: { cellWidth: 90 },
      1: { cellWidth: 20, halign: 'center' },
      2: { cellWidth: 40, halign: 'right' },
      3: { cellWidth: 40, halign: 'right' }
    }
  });

  // PAYMENT SUMMARY
  const finalY = (doc as any).lastAutoTable.finalY + 10;
  
  doc.setFillColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.roundedRect(120, finalY, 70, 35, 3, 3, 'F');
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Subtotal:', 125, finalY + 7);
  doc.text(`₹${data.subtotal.toLocaleString('en-IN')}`, 185, finalY + 7, { align: 'right' });
  
  doc.text('Shipping:', 125, finalY + 14);
  doc.setTextColor(34, 197, 94);
  doc.text(data.shipping === 0 ? 'FREE' : `₹${data.shipping.toLocaleString('en-IN')}`, 185, finalY + 14, { align: 'right' });
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  
  doc.text('Tax (Included):', 125, finalY + 21);
  doc.text(`₹${data.tax.toLocaleString('en-IN')}`, 185, finalY + 21, { align: 'right' });
  
  doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setLineWidth(0.5);
  doc.line(125, finalY + 24, 185, finalY + 24);
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Total:', 125, finalY + 32);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(`₹${data.total.toLocaleString('en-IN')}`, 185, finalY + 32, { align: 'right' });
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);

  // FOOTER
  doc.setFontSize(8);
  doc.setFont('helvetica', 'italic');
  doc.setTextColor(128, 128, 128);
  doc.text('Thank you for shopping with Nava Paridhan!', 105, 270, { align: 'center' });
  doc.text('For support: support@navaparidhan.com | +91 (555) 123-4567', 105, 275, { align: 'center' });
  doc.text('www.navaparidhan.com', 105, 280, { align: 'center' });

  // Border
  doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.setLineWidth(1);
  doc.rect(10, 45, 190, 245);

  return doc;
}

export function downloadInvoice(data: InvoiceData) {
  const doc = generateInvoicePDF(data);
  doc.save(`Invoice_${data.orderId}.pdf`);
}

export function getInvoiceBlob(data: InvoiceData): Blob {
  const doc = generateInvoicePDF(data);
  return doc.output('blob');
}