import { CheckCircle2, RotateCcw, Upload, X } from 'lucide-react';
import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CHURCH_BLUEPRINT_GUIDE,
  DEFAULT_CHURCH_CONFIG,
  type ChurchConfig,
  type ChurchNotice,
  type WorshipService,
} from '../data/churchData';

interface NewcomerModalProps {
  open: boolean;
  churchName: string;
  churchEmail: string;
  onClose: () => void;
}

export function NewcomerModal({ open, churchName, churchEmail, onClose }: NewcomerModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [inquiryType, setInquiryType] = useState<'visit' | 'prayer' | 'counsel'>('visit');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('성함을 입력해 주세요.');
      return;
    }
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    if (cleanPhone.length < 9) {
      setError('연락 가능한 전화번호를 정확히 입력해 주세요.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName('');
    setPhone('');
    setMessage('');
    setError('');
    onClose();
  };

  const typeLabel =
    inquiryType === 'visit'
      ? '새가족 방문 안내'
      : inquiryType === 'prayer'
        ? '중보기도 요청'
        : '신앙 및 심방 상담';

  const mailtoHref = `mailto:${churchEmail}?subject=${encodeURIComponent(
    `[${churchName}] ${typeLabel} - ${name}`
  )}&body=${encodeURIComponent(`성함: ${name}\n연락처: ${phone}\n구분: ${typeLabel}\n\n내용:\n${message}`)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="newcomer-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
    >
      <div className="w-full max-w-lg rounded-lg bg-white border border-hairline shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
          <h2 id="newcomer-modal-title" className="font-serif text-lg font-semibold text-ink">
            새가족 방문 · 기도 신청
          </h2>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="창 닫기"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-stone-warm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 text-center">
            <CheckCircle2 className="w-10 h-10 text-sacred mx-auto" />
            <h3 className="mt-4 font-serif text-xl font-semibold text-ink">
              소중한 신청이 접수되었습니다
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {name} 님의 {typeLabel} 내용을 확인했습니다. 교회 담당 교역자가 입력하신 연락처({phone})로 정중히 안내드리겠습니다.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={mailtoHref}
                className="w-full sm:w-auto px-4 py-2.5 text-xs font-medium text-sacred border border-hairline hover:bg-stone-warm rounded-md transition-colors"
              >
                교회 이메일로도 바로 보내기
              </a>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="w-full sm:w-auto px-5 py-2.5 text-xs font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors cursor-pointer"
              >
                확인
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <span className="block text-xs font-medium text-ink-muted mb-2">신청 구분</span>
              <div className="grid grid-cols-3 gap-2 p-1 bg-stone-warm rounded-lg border border-hairline">
                {(
                  [
                    { key: 'visit', label: '새가족 방문' },
                    { key: 'prayer', label: '기도 요청' },
                    { key: 'counsel', label: '심방·상담' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setInquiryType(item.key)}
                    className={`py-2 px-2 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      inquiryType === item.key
                        ? 'bg-white text-ink shadow-xs'
                        : 'text-ink-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="visitor-name" className="block text-xs font-medium text-ink mb-1.5">
                  성함
                </label>
                <input
                  id="visitor-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="홍길동"
                  className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-hairline rounded-md text-ink placeholder:text-ink-muted/60"
                />
              </div>

              <div>
                <label htmlFor="visitor-phone" className="block text-xs font-medium text-ink mb-1.5">
                  연락처
                </label>
                <input
                  id="visitor-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="010-0000-0000"
                  className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-hairline rounded-md text-ink tabular-nums placeholder:text-ink-muted/60"
                />
              </div>
            </div>

            <div>
              <label htmlFor="visitor-message" className="block text-xs font-medium text-ink mb-1.5">
                남기실 말씀 또는 기도 제목 (선택)
              </label>
              <textarea
                id="visitor-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="방문 예정 주일이나 기도 제목을 편하게 적어주세요."
                className="w-full px-3.5 py-2.5 text-sm bg-alabaster border border-hairline rounded-md text-ink placeholder:text-ink-muted/60 resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors cursor-pointer"
              >
                신청 남기기
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

interface NoticeDetailModalProps {
  notice: ChurchNotice | null;
  onClose: () => void;
}

export function NoticeDetailModal({ notice, onClose }: NoticeDetailModalProps) {
  if (!notice) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="notice-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
    >
      <div className="w-full max-w-lg rounded-lg bg-white border border-hairline shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between gap-4">
          <div className="text-xs text-ink-muted">
            <span className="font-medium text-bronze">{notice.category}</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>{notice.date}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="공지 닫기"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-stone-warm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          <h2 id="notice-modal-title" className="font-serif text-xl font-semibold text-ink">
            {notice.title}
          </h2>
          <p className="mt-4 text-sm leading-[1.8] text-ink-muted whitespace-pre-line">
            {notice.body}
          </p>
        </div>

        <div className="px-6 py-4 bg-alabaster border-t border-hairline flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

interface BlueprintGuideModalProps {
  open: boolean;
  onClose: () => void;
  onOpenEditor: () => void;
}

export function BlueprintGuideModal({ open, onClose, onOpenEditor }: BlueprintGuideModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-lg bg-white border border-hairline shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
          <h2 id="guide-modal-title" className="font-serif text-lg font-semibold text-ink">
            초간결 교회 홈페이지 추천 구성 안내
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="안내 닫기"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-stone-warm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6">
          <p className="text-sm leading-relaxed text-ink-muted">
            최근 건강하고 정갈한 교회 홈페이지들은 복잡한 게시판이나 배너를 줄이고, 새신자와 성도가 가장 자주 찾는 <strong className="font-semibold text-ink">4가지 핵심 정보</strong>에 집중하는 추세입니다. 현재 부개제일교회 기본 화면도 아래 구조로 설계되었습니다.
          </p>

          <div className="border-t border-hairline divide-y divide-hairline">
            {CHURCH_BLUEPRINT_GUIDE.map((item) => (
              <div key={item.step} className="py-4">
                <h3 className="text-sm font-semibold text-ink">
                  <span className="font-serif text-bronze mr-2">{item.step}.</span>
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{item.purpose}</p>
                <p className="mt-1 text-xs text-ink">
                  <span className="text-ink-muted">포함 항목: </span>
                  {item.essentialItems}
                </p>
              </div>
            ))}
          </div>

          <div className="p-4 rounded-md bg-alabaster border border-hairline text-xs leading-relaxed text-ink-muted">
            <strong className="text-ink font-medium">운영 팁:</strong> 설교 영상이나 주보는 홈페이지 서버에 무겁게 직접 올리지 않고 기존 <strong className="text-ink">유튜브 채널 링크</strong>만 연결해 두면 관리 부담 없이 항상 최신 상태를 유지할 수 있습니다.
          </div>
        </div>

        <div className="px-6 py-4 bg-alabaster border-t border-hairline flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenEditor();
            }}
            className="px-4 py-2 text-xs font-medium text-sacred border border-hairline bg-white hover:bg-stone-warm rounded-md transition-colors cursor-pointer"
          >
            교회 정보 바로 수정해보기
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-xs font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
}

interface QuickEditModalProps {
  open: boolean;
  config: ChurchConfig;
  onSave: (next: ChurchConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

export function QuickEditModal({ open, config, onSave, onReset, onClose }: QuickEditModalProps) {
  const [draft, setDraft] = useState<ChurchConfig>(config);

  if (!open) return null;

  const handleImageUpload = (
    e: ChangeEvent<HTMLInputElement>,
    target: 'heroImageUrl' | 'pastorImageUrl' | 'sermonImageUrl'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, [target]: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleServiceChange = (index: number, field: keyof WorshipService, value: string) => {
    setDraft((prev) => {
      const updated = [...prev.services];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, services: updated };
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(draft);
    onClose();
  };

  const handleReset = () => {
    setDraft(DEFAULT_CHURCH_CONFIG);
    onReset();
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45"
    >
      <div className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-lg bg-white border border-hairline shadow-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-hairline flex items-center justify-between">
          <h2 id="edit-modal-title" className="font-serif text-lg font-semibold text-ink">
            교회 기본 정보 수정
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="수정 창 닫기"
            className="w-9 h-9 inline-flex items-center justify-center rounded-md text-ink-muted hover:text-ink hover:bg-stone-warm cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="edit-church-name" className="block text-xs font-medium text-ink mb-1">
                교회명
              </label>
              <input
                id="edit-church-name"
                type="text"
                value={draft.churchName}
                onChange={(e) => setDraft({ ...draft, churchName: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
              />
            </div>

            <div>
              <label htmlFor="edit-pastor-name" className="block text-xs font-medium text-ink mb-1">
                담임목사 성함
              </label>
              <input
                id="edit-pastor-name"
                type="text"
                value={draft.pastorName}
                onChange={(e) => setDraft({ ...draft, pastorName: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
              />
            </div>
          </div>

          <div>
            <label htmlFor="edit-motto" className="block text-xs font-medium text-ink mb-1">
              교회 표어 (줄바꿈 가능)
            </label>
            <textarea
              id="edit-motto"
              rows={2}
              value={draft.motto}
              onChange={(e) => setDraft({ ...draft, motto: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="edit-address" className="block text-xs font-medium text-ink mb-1">
                도로명 주소
              </label>
              <input
                id="edit-address"
                type="text"
                value={draft.addressRoad}
                onChange={(e) => setDraft({ ...draft, addressRoad: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
              />
            </div>

            <div>
              <label htmlFor="edit-phone" className="block text-xs font-medium text-ink mb-1">
                대표 전화번호
              </label>
              <input
                id="edit-phone"
                type="text"
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink tabular-nums"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="edit-sermon" className="block text-xs font-medium text-ink mb-1">
                최근 주일 설교 제목
              </label>
              <input
                id="edit-sermon"
                type="text"
                value={draft.latestSermonTitle}
                onChange={(e) => setDraft({ ...draft, latestSermonTitle: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
              />
            </div>
            <div>
              <label htmlFor="edit-youtube" className="block text-xs font-medium text-ink mb-1">
                유튜브 채널 주소
              </label>
              <input
                id="edit-youtube"
                type="url"
                value={draft.youtubeUrl}
                onChange={(e) => setDraft({ ...draft, youtubeUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="edit-form-label" className="block text-xs font-medium text-ink mb-1">
                우측 하단 탭 이름
              </label>
              <input
                id="edit-form-label"
                type="text"
                value={draft.formLabel}
                onChange={(e) => setDraft({ ...draft, formLabel: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
              />
            </div>
            <div>
              <label htmlFor="edit-form-url" className="block text-xs font-medium text-ink mb-1">
                우측 하단 신청 폼 링크
              </label>
              <input
                id="edit-form-url"
                type="url"
                value={draft.formUrl}
                onChange={(e) => setDraft({ ...draft, formUrl: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
              />
            </div>
          </div>

          <div>
            <label htmlFor="edit-daum-cafe" className="block text-xs font-medium text-ink mb-1">
              교회 소식 다음카페 링크
            </label>
            <input
              id="edit-daum-cafe"
              type="url"
              value={draft.daumCafeUrl}
              onChange={(e) => setDraft({ ...draft, daumCafeUrl: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-alabaster border border-hairline rounded-md text-ink"
            />
          </div>

          <div className="pt-2 border-t border-hairline">
            <span className="block text-xs font-medium text-ink mb-2">예배 시간 수정</span>
            <div className="space-y-2">
              {draft.services.map((service, idx) => (
                <div key={service.id} className="grid grid-cols-12 gap-2 items-center">
                  <input
                    type="text"
                    aria-label={`${service.name} 예배명`}
                    value={service.name}
                    onChange={(e) => handleServiceChange(idx, 'name', e.target.value)}
                    className="col-span-5 px-2.5 py-1.5 text-xs bg-alabaster border border-hairline rounded-md text-ink"
                  />
                  <input
                    type="text"
                    aria-label={`${service.name} 요일`}
                    value={service.day}
                    onChange={(e) => handleServiceChange(idx, 'day', e.target.value)}
                    className="col-span-2 px-2.5 py-1.5 text-xs bg-alabaster border border-hairline rounded-md text-ink"
                  />
                  <input
                    type="text"
                    aria-label={`${service.name} 시간`}
                    value={service.time}
                    onChange={(e) => handleServiceChange(idx, 'time', e.target.value)}
                    className="col-span-2 px-2.5 py-1.5 text-xs bg-alabaster border border-hairline rounded-md text-ink tabular-nums"
                  />
                  <input
                    type="text"
                    aria-label={`${service.name} 장소`}
                    value={service.place}
                    onChange={(e) => handleServiceChange(idx, 'place', e.target.value)}
                    className="col-span-3 px-2.5 py-1.5 text-xs bg-alabaster border border-hairline rounded-md text-ink"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-hairline">
            <span className="block text-xs font-medium text-ink mb-2">교회 사진 직접 교체 (선택)</span>
            <div className="flex flex-wrap gap-3">
              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink bg-alabaster border border-hairline hover:bg-stone-warm rounded-md cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                본당/외관 대표 사진 올리기
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'heroImageUrl')}
                  className="hidden"
                />
              </label>
              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink bg-alabaster border border-hairline hover:bg-stone-warm rounded-md cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                소개 섹션 사진 올리기
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'pastorImageUrl')}
                  className="hidden"
                />
              </label>
              <label className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-ink bg-alabaster border border-hairline hover:bg-stone-warm rounded-md cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                말씀 영상 대표 사진 올리기
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, 'sermonImageUrl')}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="pt-4 border-t border-hairline flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              기본값으로 되돌리기
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-xs font-medium text-ink-muted hover:text-ink cursor-pointer"
              >
                취소
              </button>
              <button
                type="submit"
                className="px-5 py-2 text-xs font-medium text-white bg-sacred hover:bg-sacred-hover rounded-md transition-colors cursor-pointer"
              >
                저장하기
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
