import "jspdf";
import "jspdf-autotable";
import { UserOptions } from "jspdf-autotable";

declare module "jspdf" {
  interface jsPDF {
    autoTable: (options: UserOptions) => jsPDF;
    // the plugin also exposes previous table state:
    lastAutoTable?: { finalY: number };
    // in newer versions:
    previousAutoTable?: { finalY: number };
  }
}
