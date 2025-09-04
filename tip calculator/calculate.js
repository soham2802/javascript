 function IN() {
        let name = document.getElementById("name").value ;
        let ptype = document.getElementById("ptype").value;
        let pname = document.getElementById("pname").value;
        let pquality = document.getElementById("pquality").value;
        let pprize = document.getElementById("pprize").value;
        let pcgst = document.getElementById("pcgst").value;
        let psgst = document.getElementById("psgst").value;

        // Calculate total
        let total = (parseFloat(pprize) * parseInt(pquality)) + parseFloat(pcgst) + parseFloat(psgst);

        // Create PDF
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text("Invoice", 90, 20);

        doc.setFontSize(12);
        doc.text(`Customer Name: ${name}`, 20, 40);
        doc.text(`Product Type: ${ptype}`, 20, 50);
        doc.text(`Product Name: ${pname}`, 20, 60);
        doc.text(`Quantity: ${pquality}`, 20, 70);
        doc.text(`Price (₹): ${pprize}`, 20, 80);
        doc.text(`CGST (₹): ${pcgst}`, 20, 90);
        doc.text(`SGST (₹): ${psgst}`, 20, 100);

        doc.setFontSize(14);
        doc.text(`Total Amount (₹): ${total}`, 20, 120);

        // Download PDF
        doc.save("invoice.pdf");
    }