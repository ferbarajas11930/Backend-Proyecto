import { Injectable } from '@nestjs/common';
import { BufferOptions, TDocumentDefinitions } from 'pdfmake/interfaces';
const PdfPrinter = require('pdfmake');

const fonts = {
  Roboto: {
    normal: 'src/common/assets/fonts/Roboto-Regular.ttf',
    bold: 'src/common/assets/fonts/Roboto-Medium.ttf',
    italics: 'src/common/assets/fonts/Roboto-Italic.ttf',
    bolditalics: 'src/common/assets/fonts/Roboto-MediumItalic.ttf',
  },
};

@Injectable()
export class PrinterService {
  private printer;

  constructor() {
    this.printer = PdfPrinter;
    this.printer.setFonts(fonts);
  }

  async creatPdf(
    docDefinition: TDocumentDefinitions,
    options: BufferOptions = {},
  ): Promise<PDFKit.PDFDocument> {
    const doc = this.printer.createPdf(docDefinition, options);
    return await doc.getStream();
  }
}
