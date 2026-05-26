import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ModalController } from '@ionic/angular';
import { EntryAttachment } from '../../../core/models';

@Component({
  selector: 'app-attachment-list',
  templateUrl: './attachment-list.component.html',
  styleUrls: ['./attachment-list.component.scss']
})
export class AttachmentListComponent {
  @Input() attachments: EntryAttachment[] = [];
  @Input() editable = false;
  @Output() remove = new EventEmitter<string>();

  private safeUrlCache = new Map<string, SafeResourceUrl>();

  constructor(
    private modalCtrl: ModalController,
    private sanitizer: DomSanitizer
  ) {}

  onRemove(id: string, event: Event): void {
    event.stopPropagation();
    this.remove.emit(id);
  }

  getPdfPreviewUrl(att: EntryAttachment): SafeResourceUrl {
    const key = `${att.id}-thumb`;
    if (!this.safeUrlCache.has(key)) {
      const url = `${att.dataUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`;
      this.safeUrlCache.set(key, this.sanitizer.bypassSecurityTrustResourceUrl(url));
    }
    return this.safeUrlCache.get(key)!;
  }

  async openAttachment(att: EntryAttachment): Promise<void> {
    const modal = await this.modalCtrl.create({
      component: AttachmentPreviewModalComponent,
      componentProps: { attachment: att },
      cssClass: att.type === 'pdf' ? 'attachment-preview-modal attachment-preview-modal--pdf' : 'attachment-preview-modal'
    });
    await modal.present();
  }
}

@Component({
  selector: 'app-attachment-preview-modal',
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-title>{{ attachment.name }}</ion-title>
        <ion-buttons slot="end">
          <ion-button (click)="openExternal()" *ngIf="attachment.type === 'pdf'">
            <ion-icon name="open-outline" slot="icon-only"></ion-icon>
          </ion-button>
          <ion-button (click)="dismiss()">
            <ion-icon name="close" slot="icon-only"></ion-icon>
          </ion-button>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
    <ion-content
      [class.preview-modal-content]="attachment.type === 'image'"
      [class.preview-modal-content--pdf]="attachment.type === 'pdf'">
      <img *ngIf="attachment.type === 'image'" [src]="attachment.dataUrl" [alt]="attachment.name" />
      <embed
        *ngIf="attachment.type === 'pdf'"
        [src]="pdfPreviewUrl"
        type="application/pdf"
        class="pdf-preview-embed" />
    </ion-content>
  `,
  styles: [
    `
      .preview-modal-content {
        --background: #000;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .preview-modal-content--pdf {
        --background: #525659;
      }
      img {
        max-width: 100%;
        max-height: 100%;
        object-fit: contain;
      }
      .pdf-preview-embed {
        width: 100%;
        height: 100%;
        min-height: 100%;
        border: none;
      }
    `
  ]
})
export class AttachmentPreviewModalComponent implements OnInit {
  attachment!: EntryAttachment;
  pdfPreviewUrl!: SafeResourceUrl;

  constructor(
    private modalCtrl: ModalController,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    if (this.attachment.type === 'pdf') {
      const url = `${this.attachment.dataUrl}#toolbar=1&navpanes=0`;
      this.pdfPreviewUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
    }
  }

  dismiss(): void {
    this.modalCtrl.dismiss();
  }

  openExternal(): void {
    window.open(this.attachment.dataUrl, '_blank');
  }
}
