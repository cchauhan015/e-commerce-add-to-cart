import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const generateInvoicePDF = ({
    orderId,
    cartItems,
    subTotal,
    taxAmount,
    discount,
    grandTotal
}) => {
    const doc = new jsPDF("p", "mm", "a4");

    /* ================= HEADER ================= */
    doc.setFontSize(18);
    doc.text("PRODUCT STORE", 14, 20);

    doc.setFontSize(11);
    doc.text("INVOICE", 170, 20);

    doc.setFontSize(10);
    doc.text(`Order ID: ${orderId}`, 14, 30);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 14, 36);

    doc.line(14, 40, 196, 40);

    /* ================= PRODUCT TABLE ================= */
    const tableBody = cartItems.map((item, index) => [
        index + 1,
        item.title,
        item.quantity,
        `$${Number(item.price).toFixed(2)}`,
        `$${(Number(item.price) * Number(item.quantity)).toFixed(2)}`
    ]);

    autoTable(doc, {
        startY: 45,
        head: [["#", "Product", "Qty", "Price", "Total"]],
        body: tableBody,
        theme: "striped",
        headStyles: {
            fillColor: [33, 150, 243],
            textColor: 255,
            fontSize: 10
        },
        bodyStyles: {
            fontSize: 9
        },
        columnStyles: {
            0: { cellWidth: 10 },
            1: { cellWidth: 80 },
            2: { cellWidth: 20, halign: "center" },
            3: { cellWidth: 30, halign: "right" },
            4: { cellWidth: 30, halign: "right" }
        }
    });

    /* ================= TOTALS ================= */
    const finalY = doc.lastAutoTable.finalY + 10;

    doc.setFontSize(10);

    doc.text("Subtotal:", 140, finalY);
    doc.text(`$${Number(subTotal).toFixed(2)}`, 195, finalY, { align: "right" });

    doc.text("Tax (18%):", 140, finalY + 6);
    doc.text(`$${Number(taxAmount).toFixed(2)}`, 195, finalY + 6, { align: "right" });

    doc.text("Discount:", 140, finalY + 12);
    doc.text(`- $${Number(discount).toFixed(2)}`, 195, finalY + 12, { align: "right" });

    doc.line(140, finalY + 15, 195, finalY + 15);

    doc.setFontSize(12);
    doc.text("Grand Total:", 140, finalY + 22);
    doc.text(
        `$${Number(grandTotal).toFixed(2)}`,
        195,
        finalY + 22,
        { align: "right" }
    );

    /* ================= FOOTER ================= */
    doc.setFontSize(9);
    doc.text(
        "Thank you for shopping with Product Store!",
        105,
        285,
        { align: "center" }
    );

    /* ================= SAVE ================= */
    doc.save(`Invoice_${orderId}.pdf`);
};
