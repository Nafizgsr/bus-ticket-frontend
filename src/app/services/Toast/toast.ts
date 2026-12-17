import { inject, Service } from '@angular/core';
import { MessageService } from 'primeng/api';

@Service()
export class Toast {
  private messageService = inject(MessageService);

  success(detail: string, summary = 'Success', icon = 'pi pi-check-circle'): void {
    this.messageService.add({ severity: 'success', summary, detail, icon, life: 3000 });
  }

  error(detail: string, summary = 'Error', icon = 'pi pi-times-circle'): void {
    this.messageService.add({ severity: 'error', summary, detail, icon, life: 4000 });
  }

  info(detail: string, summary = 'Info', icon = 'pi pi-info-circle'): void {
    this.messageService.add({ severity: 'info', summary, detail, icon, life: 3000 });
  }

  warn(detail: string, summary = 'Warning', icon = 'pi pi-exclamation-triangle'): void {
    this.messageService.add({ severity: 'warn', summary, detail, icon, life: 4000 });
  }

  clear(): void {
    this.messageService.clear();
  }

  handleResponse(res: any) {
  switch (res.status) {
    case 200:
      this.success(res.message ?? 'Done!', 'Success', 'pi pi-check-circle');
      break;
    case 201:
      this.success(res.message ?? 'Saved successfully', 'Saved', 'pi pi-save');
      break;
    case 202:
      this.info(res.message ?? 'We got your request. Processing...', 'Received', 'pi pi-hourglass');
      break;
    case 204:
      this.success(res.message ?? 'Done!', 'Success', 'pi pi-check');
      break;
    default:
      this.info(res.message ?? 'Request completed', 'Info', 'pi pi-info-circle');
  }
}

handleError(err: any) {
    const message = err.error?.message;

    switch (err.status) {
      case 0:
        this.error('Can’t reach the server. Check your internet and try again.', 'No Connection', 'pi pi-wifi');
        break;
      case 400:
        this.warn(message ?? 'Some information is missing or incorrect. Please check and try again.', 'Check Your Input', 'pi pi-pencil');
        break;
      case 401:
        this.error(message ?? 'Please log in to continue.', 'Login Required', 'pi pi-sign-in');
        break;
      case 403:
        this.error(message ?? 'You don’t have access to this.', 'Access Denied', 'pi pi-ban');
        break;
      case 404:
        this.warn(message ?? 'We couldn’t find what you’re looking for.', 'Not Found', 'pi pi-search');
        break;
      case 405:
        this.error(message ?? 'This action isn’t allowed.', 'Not Allowed', 'pi pi-minus-circle');
        break;
      case 408:
        this.warn(message ?? 'The request took too long. Please try again.', 'Timed Out', 'pi pi-clock');
        break;
      case 409:
        this.warn(message ?? 'This already exists or was just changed by someone else.', 'Already Exists', 'pi pi-clone');
        break;
      case 410:
        this.warn(message ?? 'This is no longer available.', 'Expired', 'pi pi-calendar-times');
        break;
      case 413:
        this.warn(message ?? 'The file is too large.', 'Too Large', 'pi pi-file');
        break;
      case 415:
        this.warn(message ?? 'This file type isn’t supported.', 'Unsupported File', 'pi pi-file-excel');
        break;
      case 422:
        this.warn(message ?? 'Some details aren’t valid. Please check and try again.', 'Invalid Details', 'pi pi-exclamation-circle');
        break;
      case 423:
        this.error(message ?? 'Your account is locked. Please try again later.', 'Account Locked', 'pi pi-lock');
        break;
      case 429:
        this.warn(message ?? 'Too many attempts. Please wait a moment and try again.', 'Slow Down', 'pi pi-stopwatch');
        break;
      case 500:
        this.error(message ?? 'Something went wrong on our side. Please try again later.', 'Oops!', 'pi pi-server');
        break;
      case 502:
      case 503:
        this.error(message ?? 'Service is temporarily unavailable. Please try again shortly.', 'Unavailable', 'pi pi-cloud');
        break;
      case 504:
        this.error(message ?? 'The server took too long to respond. Please try again.', 'Timed Out', 'pi pi-clock');
        break;
      default:
        this.error(message ?? 'Something went wrong. Please try again.', 'Oops!', 'pi pi-times-circle');
    }
  }
}
