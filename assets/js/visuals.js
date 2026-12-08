(()=>{
 const definitionsKo={"map-view": {"title": "조감도 모드란?", "paragraphs": ["건물 도면 위에 장치와 제어 대상을 배치하고 위치를 보면서 선택·제어하는 관리 화면입니다. 제품 내부 명칭은 Birdview입니다.", "도면 편집, 장치·채널 선택 검사, 장치 제어 화면과 파일 전송 연결을 다룹니다."]}, "file-routes": {"title": "직접 전송과 서버 중계 전송", "paragraphs": ["직접 전송은 브라우저가 대상 장치에 파일을 바로 보내는 방식이고, 서버 중계 전송은 브라우저가 PHP 서버로 보낸 뒤 서버가 대상 장치로 다시 전달하는 방식입니다.", "장치의 지원 기능을 확인해 경로를 선택하며, 기존 코드의 Direct와 Legacy가 각각 이 두 경로를 가리킵니다."]}, "device-api": {"title": "외부 장치 연동 API", "paragraphs": ["외부 프로그램이 HTTP 요청으로 장치 정보·설정을 조회하고 제품 기능을 호출하는 인터페이스입니다. 한화향 코드에서는 SUNAPI라는 이름을 사용합니다.", "한 요청 안에서 같은 데이터를 두 번 조회하던 경로를 찾아 첫 조회 결과를 재사용하도록 개선했습니다."]}, "product-api": {"title": "명세 기반 REST API", "paragraphs": ["JSON 명세에 정의된 URL·요청 방식·입력값·지원 조건을 읽어 제품 기능을 호출하는 API 계층입니다. 제품 내부 경로명은 interm-api입니다.", "명세 해석, 공통 정책 검사, 실제 DB·장치 처리 로직을 계층별로 나눠 관리합니다."]}, "messaging": {"title": "발행·구독 방식 메시지 통신", "paragraphs": ["보내는 쪽이 주제별 메시지를 발행하고 받는 쪽이 필요한 주제를 구독해 정보를 주고받는 방식입니다. 사용 기술은 MQTT입니다.", "관련 설정을 SQLite에 저장할 때 여러 행을 트랜잭션으로 묶어 처리 속도와 실패 응답을 함께 개선했습니다."]}, "audio-samples": {"title": "오디오 샘플 변환", "paragraphs": ["장치에서 받은 정수 형태의 오디오 샘플 값을 브라우저 재생용 부동소수점 값으로 바꾸는 처리입니다. 샘플 형식은 PCM입니다.", "음수·양수의 나눗셈 기준과 시작 오프셋에 따른 출력 인덱스를 바로잡아 기대값과 일치시켰습니다."]}, "binary-message": {"title": "길이 정보를 가진 바이너리 메시지", "paragraphs": ["유형·길이·값을 순서대로 담는 형식(TLV)이나 고정 길이 헤더 뒤에 본문을 붙이는 메시지를 해석합니다.", "최소 헤더 크기와 선언한 본문 길이를 먼저 검사해 비정상 입력이 업무 로직으로 넘어가지 않게 막았습니다."]}, "device-process": {"title": "장치 측 프로세스", "paragraphs": ["장치 내부에서 실제 설정 적용, 제어, 파일 변환을 수행하는 실행 프로그램입니다. 코드에서는 native라는 표현을 사용합니다.", "웹 요청과 DB 저장 이후 장치 측 프로세스로 명령이 전달되어 실제 동작이 반영됩니다."]}};
 const dialog=document.getElementById('term-dialog');
 const title=document.getElementById('term-dialog-title');
 const body=document.getElementById('term-dialog-body');
 let opener=null,activeKey=null;
 function getDefs(){
  const lang=document.documentElement.lang==='en'?'en':'ko';
  return (lang==='en'&&window.portfolioI18n?.termsEn)?window.portfolioI18n.termsEn:definitionsKo;
 }
 function render(key){
  const item=getDefs()[key];if(!item)return false;
  title.textContent=item.title;body.replaceChildren();
  item.paragraphs.forEach(text=>{const p=document.createElement('p');p.textContent=text;body.append(p)});
  return true;
 }
 document.querySelectorAll('[data-term]').forEach(button=>button.addEventListener('click',()=>{
  const key=button.dataset.term;if(!render(key))return;
  activeKey=key;opener=button;dialog.showModal();
 }));
 document.getElementById('term-dialog-close').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('close',()=>{activeKey=null;if(opener)opener.focus()});
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close()});
 window.addEventListener('portfolio:langchange',()=>{if(dialog.open&&activeKey)render(activeKey)});
})();
