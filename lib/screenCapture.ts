// Screen Capture Utility
// Handles screenshots and video frame captures for content analysis

export interface CaptureOptions {
  quality?: number;
  format?: 'png' | 'jpg';
  includeFullPage?: boolean;
}

export class ScreenCaptureManager {
  private videoStream: MediaStream | null = null;
  private canvas: HTMLCanvasElement | null = null;

  /**
   * Capture screenshot of current viewport
   */
  async captureScreenshot(options: CaptureOptions = {}): Promise<string | null> {
    const { quality = 0.8, format = 'jpg', includeFullPage = false } = options;

    try {
      // Use html2canvas as fallback if available, otherwise use canvas API
      if (includeFullPage && typeof window !== 'undefined') {
        return await this.captureFullPage();
      }

      // Capture visible viewport
      return await this.captureViewport(format, quality);
    } catch (error) {
      console.error('Screenshot capture failed:', error);
      return null;
    }
  }

  /**
   * Request permission and start video frame capture
   */
  async startVideoCapture(): Promise<boolean> {
    try {
      // Request screen capture permission
      this.videoStream = await (navigator.mediaDevices as any).getDisplayMedia({
        video: { 
          cursor: 'always',
          displaySurface: 'monitor'
        },
        audio: false
      });
      
      return true;
    } catch (error) {
      console.error('Video capture permission denied:', error);
      return false;
    }
  }

  /**
   * Capture a frame from the active video stream
   */
  async captureVideoFrame(format: 'png' | 'jpg' = 'jpg', quality: number = 0.8): Promise<string | null> {
    if (!this.videoStream) return null;

    try {
      const video = document.createElement('video');
      video.srcObject = this.videoStream;
      
      return new Promise((resolve) => {
        video.onloadedmetadata = () => {
          video.play();
          
          const canvas = document.createElement('canvas');
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          
          const ctx = canvas.getContext('2d');
          if (ctx) {
            ctx.drawImage(video, 0, 0);
            const dataUrl = canvas.toDataURL(
              format === 'png' ? 'image/png' : 'image/jpeg',
              quality
            );
            resolve(dataUrl);
          }
        };
      });
    } catch (error) {
      console.error('Video frame capture failed:', error);
      return null;
    }
  }

  /**
   * Stop video capture
   */
  stopVideoCapture() {
    if (this.videoStream) {
      this.videoStream.getTracks().forEach(track => track.stop());
      this.videoStream = null;
    }
  }

  /**
   * Capture visible viewport using canvas API
   */
  private async captureViewport(format: 'png' | 'jpg', quality: number): Promise<string | null> {
    try {
      const canvas = await this.screenshotViewport();
      if (!canvas) return null;

      return canvas.toDataURL(
        format === 'png' ? 'image/png' : 'image/jpeg',
        quality
      );
    } catch (error) {
      console.error('Viewport capture failed:', error);
      return null;
    }
  }

  /**
   * Capture full page using html2canvas if available
   */
  private async captureFullPage(): Promise<string | null> {
    try {
      // Placeholder for html2canvas integration
      // Can be added as dependency later
      if (typeof window !== 'undefined' && (window as any).html2canvas) {
        const canvas = await (window as any).html2canvas(document.body);
        return canvas.toDataURL('image/jpeg', 0.8);
      }
      
      // Fallback to viewport
      return this.captureViewport('jpg', 0.8);
    } catch (error) {
      console.error('Full page capture failed:', error);
      return null;
    }
  }

  /**
   * Capture viewport using canvas rendering
   */
  private screenshotViewport(): Promise<HTMLCanvasElement | null> {
    return new Promise((resolve) => {
      if (typeof window === 'undefined') {
        resolve(null);
        return;
      }

      try {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');

        if (!context) {
          resolve(null);
          return;
        }

        const width = window.innerWidth;
        const height = window.innerHeight;
        const devicePixelRatio = window.devicePixelRatio || 1;

        canvas.width = width * devicePixelRatio;
        canvas.height = height * devicePixelRatio;

        context.scale(devicePixelRatio, devicePixelRatio);

        // Use html2canvas if available for better rendering
        if ((window as any).html2canvas) {
          (window as any).html2canvas(document.documentElement, {
            canvas,
            scale: devicePixelRatio,
            allowTaint: true,
            useCORS: true
          }).then(() => resolve(canvas));
        } else {
          resolve(canvas);
        }
      } catch (error) {
        console.error('Viewport screenshot error:', error);
        resolve(null);
      }
    });
  }

  /**
   * Analyze captured content with AI service
   */
  async analyzeContent(imageData: string, contentType: 'news' | 'video' | 'social' | 'article'): Promise<any> {
    try {
      // Placeholder for AI vision API (GPT-4V, Claude Vision, etc.)
      const response = await fetch('/api/analyze-visual-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageData,
          contentType,
          timestamp: new Date().toISOString()
        })
      });

      if (response.ok) {
        return await response.json();
      }
    } catch (error) {
      console.error('Content analysis failed:', error);
    }

    return null;
  }
}
