// 영문 Contact: 네이버 지도(임시)
// [data-naver-map-key]에 NCP Maps Client ID가 있으면 지도를 불러와 이미지 대신 표시합니다.
// 키가 없거나 스크립트·인증에 실패하면 기존 이미지를 그대로 둡니다.
(function () {
  const box = document.querySelector('[data-naver-map]');
  const key = box && box.getAttribute('data-naver-map-key');
  if (!key) return;

  const lat = parseFloat(box.getAttribute('data-lat'));
  const lng = parseFloat(box.getAttribute('data-lng'));
  const image = box.querySelector('img');

  // 인증 실패 시 네이버 지도가 호출하는 전역 함수: 지도를 지우고 이미지 복구
  window.navermap_authFailure = () => {
    box.querySelector('.en-contact__naver')?.remove();
    if (image) image.style.display = '';
  };

  const script = document.createElement('script');
  script.src = 'https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=' + encodeURIComponent(key) + '&language=en';
  script.onload = () => {
    if (!window.naver?.maps) return;
    const map = document.createElement('div');
    map.className = 'en-contact__naver';
    map.setAttribute('role', 'region');
    map.setAttribute('aria-label', 'Map: Korean Dental Hygienists Association, 566 Gosanjaro, Dongdaemun-gu, Seoul');
    box.prepend(map);
    if (image) image.style.display = 'none';

    const position = new naver.maps.LatLng(lat, lng);
    const naverMap = new naver.maps.Map(map, {
      center: position,
      zoom: 17,
      zoomControl: true,
      zoomControlOptions: { position: naver.maps.Position.TOP_RIGHT, style: naver.maps.ZoomControlStyle.SMALL },
    });
    new naver.maps.Marker({ position, map: naverMap, title: 'Korean Dental Hygienists Association' });
  };
  document.head.appendChild(script);
})();
