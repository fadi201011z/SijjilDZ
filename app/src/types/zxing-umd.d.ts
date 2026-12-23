declare module 'html5-qrcode/third_party/zxing-js.umd.js' {
  export const BarcodeFormat: { QR_CODE: number };
  export const EncodeHintType: { CHARACTER_SET: number; MARGIN: number };
  export class QRCodeWriter {
    encode(
      contents: string,
      format: number,
      width: number,
      height: number,
      hints?: Map<number, unknown>,
    ): {
      getWidth(): number;
      getHeight(): number;
      get(x: number, y: number): boolean;
    };
  }
}
