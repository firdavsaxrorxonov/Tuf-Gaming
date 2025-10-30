"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class CSVWriter {
    constructor(PaymentColumn) {
        this.PaymentColumn = PaymentColumn;
        this.csv = PaymentColumn.join(",") + "\n";
    }
    save() { }
    addRows(paymenets) {
        const cvs = paymenets.map((payment) => this.formatRow(payment)).join('');
        this.csv += cvs;
        console.log(this.csv);
    }
    formatRow(payment) {
        return this.PaymentColumn.map((col) => payment[col]).join(",") + '\n';
    }
}
const file1 = new CSVWriter(["id", "amount", "to", "notes"]);
file1.addRows([
    { id: 1, amount: 500, notes: "for dinner", to: "John" },
    { id: 2, amount: 1600, notes: "for lunch", to: "Steve" },
]);
