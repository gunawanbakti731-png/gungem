import { BookOpen, ImageIcon, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STAGES } from '../data/curriculum';
import { StageId, StageMeta } from '../types/game';
import { StudyVisualDiagram } from './StudyVisualDiagram';

interface StudyNotesModalProps {
  isOpen: boolean;
  activeStageId: StageId;
  stages?: StageMeta[];
  moduleTitle?: string;
  moduleSubtitle?: string;
  onClose: () => void;
  onSelectStageTab: (id: StageId) => void;
}

export function StudyNotesModal({
  isOpen,
  activeStageId,
  stages = STAGES,
  moduleTitle = 'Catatan Materi Basis Data',
  moduleSubtitle = 'Bab 4 · Dasar-Dasar Pengembangan Perangkat Lunak dan Gim',
  onClose,
  onSelectStageTab,
}: StudyNotesModalProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentStage = stages.find((s) => s.id === activeStageId) ?? stages[0];
  const imgUrl = currentStage.studyVisual?.imageUrl;
  const imgFailed = imgUrl ? Boolean(failedImages[imgUrl]) : false;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="study-notes-title"
    >
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <h2 id="study-notes-title" className="text-lg font-semibold text-slate-900">
                {moduleTitle}
              </h2>
              <p className="text-xs text-slate-600">{moduleSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="Tutup catatan materi"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-white px-6 py-2">
          {stages.map((stage) => {
            const selected = stage.id === activeStageId;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStageTab(stage.id)}
                className={`whitespace-nowrap shrink-0 rounded-md px-3 py-2 text-xs font-medium transition-colors ${
                  selected
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {stage.code}
              </button>
            );
          })}
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div className="border-b border-slate-100 pb-4">
            <p className="text-xs font-medium text-blue-700">
              {currentStage.code} · {currentStage.location}
            </p>
            <h3 className="mt-1 text-xl font-semibold text-slate-900">{currentStage.title}</h3>
          </div>

          {currentStage.studyVisual && (
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
              {!imgFailed ? (
                <img
                  src={currentStage.studyVisual.imageUrl}
                  alt={currentStage.studyVisual.alt}
                  referrerPolicy="no-referrer"
                  onError={() => {
                    if (imgUrl) {
                      setFailedImages((prev) => ({ ...prev, [imgUrl]: true }));
                    }
                  }}
                  className="max-h-64 w-full bg-white object-contain"
                />
              ) : (
                <div className="flex h-40 flex-col items-center justify-center gap-2 bg-slate-100 p-4 text-slate-500">
                  <ImageIcon className="h-8 w-8 text-blue-600" />
                  <span className="text-xs font-medium">{currentStage.title}</span>
                </div>
              )}
              <figcaption className="border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-slate-600">
                {currentStage.studyVisual.caption}
              </figcaption>
            </figure>
          )}

          <StudyVisualDiagram diagramKey={currentStage.diagramKey} />

          {currentStage.studyNotes.map((section, idx) => (
            <section key={idx} className="space-y-3">
              <h4 className="text-base font-semibold text-slate-900">{section.heading}</h4>
              <ul className="space-y-2 text-sm leading-relaxed text-slate-700">
                {section.points.map((point, pIdx) => (
                  <li key={pIdx} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              {section.codeSnippet && (
                <pre className="overflow-x-auto rounded-lg border border-slate-200 bg-slate-900 p-4 font-mono text-xs leading-relaxed text-slate-100">
                  <code>{section.codeSnippet}</code>
                </pre>
              )}
            </section>
          ))}
        </div>

        <div className="flex items-center justify-end border-t border-slate-200 bg-slate-50 px-6 py-3">
          <button
            type="button"
            onClick={onClose}
            className="whitespace-nowrap shrink-0 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            Kembali ke Misi
          </button>
        </div>
      </div>
    </div>
  );
}
