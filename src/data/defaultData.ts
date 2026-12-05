import { PartyInfo, FilmPhoto, RsvpRecord } from '../types';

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
  avatarUrl: '/images/avatar.jpg',
  avatarCutoutUrl: '/images/avatar-cutout.png',
};

export const FILM_PHOTOS: FilmPhoto[] = [
  {
    id: '1',
    imageUrl: '/images/photo-1.jpg',
    caption: 'Nụ cười ngày trưởng thành cùng đóa hoa yêu thương 🌸',
    frameNumber: 'EXP 01',
    tag: 'PORTRAIT',
  },
  {
    id: '2',
    imageUrl: '/images/photo-2.jpg',
    caption: 'Tung mũ tốt nghiệp bay cao cùng những ước mơ tuổi 21 🎓',
    frameNumber: 'EXP 02',
    tag: 'MOMENT',
  },
  {
    id: '3',
    imageUrl: '/images/photo-3.jpg',
    caption: 'Tấm bằng cử nhân và những bông hoa rực rỡ nhất 💐',
    frameNumber: 'EXP 03',
    tag: 'MEMORIES',
  },
  {
    id: '4',
    imageUrl: '/images/photo-4.jpg',
    caption: 'Từng góc giảng đường xanh mát gắn liền thanh xuân ✨',
    frameNumber: 'EXP 04',
    tag: 'CAMPUS',
  },
  {
    id: '5',
    imageUrl: '/images/photo-5.jpg',
    caption: 'Bàn tiệc ngọt ngào sẵn sàng đón bạn đến chung vui 🍰',
    frameNumber: 'EXP 05',
    tag: 'PARTY',
  },
  {
    id: '6',
    imageUrl: '/images/photo-6.jpg',
    caption: 'Lưu giữ trọn vẹn những nụ cười và kỷ niệm rực rỡ nhất 💖',
    frameNumber: 'EXP 06',
    tag: 'MEMORIES',
  },
];

export const INITIAL_RSVP_LIST: RsvpRecord[] = [];

