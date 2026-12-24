import { Maximize2, MessageCircle, Play, ExternalLink, CircleCheck, CircleAlert } from 'lucide-react';
import { ArrowUp, X } from 'lucide-react';

export default function Dialogs() {
  return (
    <>
      <div hidden id="dialog-icons">
        <Maximize2 data-icon="maximize-2" />
        <MessageCircle data-icon="message-circle" />
        <Play data-icon="play" />
        <ExternalLink data-icon="external-link" />
        <CircleCheck data-icon="check-circle-2" />
        <CircleAlert data-icon="alert-circle" />
      </div>
      <a id="return-top" href="#page-start" hidden aria-label="Kembali ke atas" title="Kembali ke atas">
        <ArrowUp />
      </a>
      <dialog id="image-preview" aria-label="Pratinjau proyek">
        <button type="button" aria-label="Tutup">
          <X />
        </button>
        <img alt="" />
      </dialog>
      <dialog
        id="modal-project"
        aria-labelledby="project-title"
        className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      >
        <div className="modal-content-box relative w-full max-w-lg rounded-2xl glass-panel p-4 sm:p-5 bg-[#091226]/98 shadow-2xl my-auto">
          <div className="canva-tape canva-tape-strip canva-tape-lime canva-tape-top-center"></div>
          <button
            id="modal-close-btn"
            className="absolute top-3 right-3 p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white hover:border-[#d7fc04] border border-transparent transition-all cursor-pointer z-30"
            title="Tutup Modal"
            aria-label="Tutup"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div id="modal-detail-content"></div>
        </div>
      </dialog>
    </>
  );
}
