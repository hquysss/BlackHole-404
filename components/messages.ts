const vi = {
  "notFound.errorLabel": "LỖI / 404",
  "notFound.signalLabel": "MẤT TÍN HIỆU // VŨ TRỤ SÂU",
  "notFound.copyIndex": "BẤT THƯỜNG / 404",
  "notFound.title": "LẠC NGOÀI CHÂN TRỜI SỰ KIỆN",
  "notFound.description": "Trang bạn tìm đã biến mất vào khoảng không.",
  "notFound.returnHome": "VỀ TRANG CHỦ",
  "notFound.goBack": "QUAY LẠI",
  "notFound.sceneStatus": "HỐ ĐEN // ĐANG HOẠT ĐỘNG",
  "notFound.fallbackStatus": "HỐ ĐEN // ẢNH TĨNH",
  "notFound.a11y": "Lỗi 404. Không tìm thấy trang bạn yêu cầu.",
  "notFound.playAudio": "Bật nhạc",
  "notFound.muteAudio": "Tắt nhạc",
  "notFound.audioOn": "NHẠC // BẬT",
  "notFound.audioOff": "NHẠC // TẮT",
};
const en = {
  "notFound.errorLabel": "ERROR / 404",
  "notFound.signalLabel": "SIGNAL LOST // DEEP SPACE",
  "notFound.copyIndex": "ANOMALY / 404",
  "notFound.title": "LOST BEYOND THE EVENT HORIZON",
  "notFound.description": "The page you’re looking for has vanished into the void.",
  "notFound.returnHome": "RETURN HOME",
  "notFound.goBack": "GO BACK",
  "notFound.sceneStatus": "GRAVITY WELL // ONLINE",
  "notFound.fallbackStatus": "GRAVITY WELL // STILL IMAGE",
  "notFound.a11y": "Error 404. The page you are looking for has vanished into the void.",
  "notFound.playAudio": "Play soundtrack",
  "notFound.muteAudio": "Mute soundtrack",
  "notFound.audioOn": "AUDIO // ON",
  "notFound.audioOff": "AUDIO // OFF",
};

export function messages(locale: "vi" | "en") {
  const copy = locale === "en" ? en : vi;
  return (key: keyof typeof vi) => copy[key];
}
