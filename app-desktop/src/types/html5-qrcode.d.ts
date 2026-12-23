declare module 'html5-qrcode' {
  export class Html5Qrcode {
    constructor(elementId: string, options?: { verbose?: boolean });
    getCameras(): Promise<any[]>;
    start(cameraConfig: any, config: any, onSuccess: (decodedText: string) => void, onError: (error: any) => void): Promise<void>;
    stop(): Promise<void>;
    clear(): Promise<void>;
    isScanning: boolean;
  }
}
