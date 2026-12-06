import { PartyInfo, FilmPhoto, RsvpRecord } from '../types';

export const OPENING_CARD_IMAGE = '/images/opening-card.png';

export const OPENING_PHOTOS: [string, string] = [
  '/images/photo-1.jpg',
  '/images/photo-2.jpg',
];

export const ILY_PHOTOS: [string, string] = [
  '/images/ily-1.jpg',
  '/images/ily-2.jpg',
];

export const DEFAULT_PARTY_INFO: PartyInfo = {
  graduateName: 'Hà Thị Thu Phương',
  nickname: 'Thu Phương',
  schoolName: 'Trường Đại học CMC',
  major: 'Công nghệ Thông tin & Thiết kế Sáng tạo',
  classYear: 'Niên khóa 2023 - 2026',
  partyTitle: 'Graduation Party',
  quote: 'Sự hiện diện của bạn là niềm vui to lớn dành cho mình',
  dateStr: 'Chủ Nhật, ngày 13 tháng 12, 2026',
  timeStr: '12:00 - 17:00',
  ceremonyTimeStr: '15:10 - 16:40: Trao bằng tốt nghiệp',
  targetDateIso: '2026-12-13T12:00:00',
  venueName: 'Phòng Khánh tiết, Trung tâm Hội nghị Quốc gia',
  venueAddress: 'Đường Phạm Hùng, Hà Nội',
  // Direct Google Maps navigation URL with directions mode
  mapsUrl: 'https://www.google.com/maps/dir/?api=1&destination=Trung+t%C3%A2m+H%E1%BB%99i+ngh%E1%BB%8B+Qu%E1%BB%91c+gia,+%C4%90%C6%B0%E1%BB%9Dng+Ph%E1%BA%A1m+H%C3%B9ng,+H%C3%A0+N%E1%BB%99i',
  contactPhone: '0325 706 636',
  dressCode: 'Pastel hồng, trắng kem, be nhạt hoặc trang phục bạn yêu thích nhất ✨',
  avatarUrl: '/images/hero-avatar-popout.png',
};

export const FILM_PHOTOS: FilmPhoto[] = [
  {
    id: '1',
    imageUrl: '/images/film-1.jpg',
    caption: 'Khoảnh khắc rực rỡ trước cổng Trường Đại học CMC 🎓🔥',
    frameNumber: 'EXP 01',
    tag: 'PORTRAIT',
  },
  {
    id: '2',
    imageUrl: '/images/film-2.jpg',
    caption: 'Nụ cười ngày trưởng thành cùng sắc xanh CMC University 🌸',
    frameNumber: 'EXP 02',
    tag: 'MOMENT',
  },
  {
    id: '3',
    imageUrl: '/images/film-3.jpg',
    caption: 'Bùng nổ hết mình cho chặng đường thanh xuân tuổi 21 ✨',
    frameNumber: 'EXP 03',
    tag: 'MEMORIES',
  },
  {
    id: '4',
    imageUrl: '/images/film-4.jpg',
    caption: 'Ánh nắng sân trường và những kỷ niệm chẳng thể nào quên 💖',
    frameNumber: 'EXP 04',
    tag: 'CAMPUS',
  },
  {
    id: '5',
    imageUrl: '/images/film-5.jpg',
    caption: 'Khoảnh khắc tốt nghiệp thật chất cùng đồng đội thân thương 🎉',
    frameNumber: 'EXP 05',
    tag: 'PARTY',
  },
  {
    id: '6',
    imageUrl: '/images/film-6.jpg',
    caption: 'Lưu giữ trọn vẹn thanh xuân rực rỡ tuổi 21 💐',
    frameNumber: 'EXP 06',
    tag: 'MEMORIES',
  },
  {
    id: '7',
    imageUrl: '/images/film-7.jpg',
    caption: 'Sẵn sàng bước sang chương mới rực rỡ phía trước 🌟',
    frameNumber: 'EXP 07',
    tag: 'FOREVER',
  },
  {
    id: '8',
    imageUrl: '/images/film-8.jpg',
    caption: 'Khoác áo cử nhân rạng rỡ tại CMC University 🎓💙',
    frameNumber: 'EXP 08',
    tag: 'GRADUATE',
  },
  {
    id: '9',
    imageUrl: '/images/film-9.jpg',
    caption: 'Dấu ấn tuổi 21 tự hào dưới mái trường CMC ✨📸',
    frameNumber: 'EXP 09',
    tag: 'CMC 2026',
  },
];

export const INITIAL_RSVP_LIST: RsvpRecord[] = [];
