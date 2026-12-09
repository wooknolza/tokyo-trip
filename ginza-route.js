// Day 2: Ginza architecture buildings + free shopping merged into ONE walking route (order only, no times).
// Replaces the separate shopping list (.ginza-shops) and architecture section. Numbers continue the Day 2 numbering.
(function () {
  const DET = {
    '샤넬 긴자':['2004년에 문을 연 샤넬의 일본 대표 매장입니다. 설계는 미국 건축가 피터 마리노입니다.','외벽은 샤넬 트위드 천의 짜임을 유리 패널과 LED 조명으로 옮긴 것입니다. 낮에는 은은한 망사처럼, 밤에는 움직이는 화면처럼 보입니다.','길 건너편에서 외벽 전체를 올려다보세요. 매장에 들어가지 않아도 건축은 충분히 볼 수 있습니다. 10층 레스토랑은 별도 예약이 필요합니다.'],
    '미키모토 긴자 2':['2005년에 완공된 진주 브랜드 미키모토의 건물입니다. 설계한 이토 도요오는 2013년 건축계 최고 상인 프리츠커상을 받았습니다.','철판 두 장 사이에 콘크리트를 채운 벽이 건물을 지탱합니다. 기둥이 없어서 창을 자유로운 모양으로 뚫을 수 있었습니다.','해 질 무렵 창마다 불이 켜질 때 가장 예쁩니다. 사진은 건물 정면 대각선에서 찍으면 창 모양이 잘 보입니다.'],
    '메종 에르메스':['2001년에 문을 연 에르메스 일본 본점입니다. 설계한 렌초 피아노는 파리의 퐁피두 센터를 함께 설계한 건축가로, 1998년 프리츠커상을 받았습니다.','특수 제작한 유리블록 1만 3천여 장을 겹쳐 외벽을 만들었습니다. 낮에는 부드럽게 빛을 받고, 밤에는 안쪽 조명이 번져 큰 등불처럼 보입니다.','8층 갤러리 르 포럼은 무료이고 전시는 시기마다 바뀝니다. 입구는 건물 옆쪽에 따로 있고 수요일은 쉽니다.'],
    '긴자 소니 파크':['소니빌딩이 있던 자리에 지은 건물입니다. 한동안 낮은 공원으로 쓰다가 지금의 모습으로 다시 열었습니다.','일부러 주변 건물보다 낮게 짓고 빈 공간을 남겨, 전시와 팝업 행사를 하는 열린 마당처럼 만들었습니다. 층마다 높이와 모양이 달라 걸어 올라가는 재미가 있습니다.','전시는 시기마다 바뀌므로 가기 전에 공식 사이트에서 확인하세요. 입장은 무료이고, 옥상에서 잠깐 쉬어 가기 좋습니다.'],
    '긴자노보 (옛 도큐플라자 긴자)':['2016년에 도큐플라자 긴자로 문을 열었고, 지금은 긴자노보라는 이름을 씁니다. 설계는 닛켄설계입니다.','일본 전통 유리공예인 에도 기리코의 잘린 면을 본떠 유리 외벽을 만들었습니다. 빛이 닿는 각도에 따라 반짝임이 달라집니다.','면세 카운터와 식당가가 있어서 걷다가 쉬어 가기에 좋습니다. 입점 매장은 바뀔 수 있으니 공식 안내를 확인하세요.'],
    '루이비통 긴자 나미키':['2021년에 새로 연 루이비통 긴자 매장입니다. 아오키 준과 피터 마리노가 함께 설계했습니다.','진주빛 외벽이 물결처럼 겹쳐 있어서 시간과 날씨에 따라 색이 달라 보입니다. 건물 안에는 카페와 초콜릿 가게도 있습니다.','길 건너편에서 보면 물결 모양이 한눈에 들어옵니다. 아침 햇빛과 흐린 날의 색이 다르니 지나가며 한 번 더 올려다보세요.'],
    '니콜라스 G. 하이에크 센터':['2007년에 완공된 스와치 그룹의 긴자 건물입니다. 설계한 반 시게루는 종이로 만든 임시 건물로 유명하고 2014년 프리츠커상을 받았습니다.','1층부터 위층까지 천장이 높게 뚫려 있고, 오메가와 브레게 같은 브랜드마다 전용 유리 엘리베이터가 매장으로 곧장 올라갑니다. 엘리베이터가 움직이는 모습이 건물의 볼거리입니다.','유리 엘리베이터가 오르내리는 모습을 로비에서 올려다보세요. 매장에 가지 않아도 1층은 둘러볼 수 있습니다.'],
    '긴자 식스':['2017년에 문을 연 긴자 최대 규모 쇼핑몰입니다. 설계는 다니구치 요시오로, 뉴욕 현대미술관 신관을 설계한 건축가입니다.','건물 정면을 긴자의 옛 상점들 폭에 맞춰 나눠서, 큰 건물이 거리의 크기를 해치지 않게 했습니다. 안쪽에는 가운데가 크게 뚫린 공간이 있습니다.','6층 츠타야 서점은 책과 문구를 구경하기 좋고, 옥상 정원은 무료입니다. 쇼핑을 하지 않아도 로비와 옥상 정원만 보고 나올 수 있습니다.'],
    '가부키자':['2013년에 새로 지은 가부키 전용 극장입니다. 설계한 구마 겐고는 오전에 보는 아사쿠사 문화관광센터와 같은 건축가입니다.','옛 극장의 기와지붕 정면을 되살리고, 그 뒤로 29층 업무 타워를 세웠습니다. 전통 건물과 현대 건물을 한 부지에 함께 둔 방식입니다.','건물 앞 계단에서 정면 지붕을 올려다보세요. 한 막만 보는 당일권이 있어서 시간이 맞으면 짧게 관람해도 됩니다.']
  };
  const SDET = {"무인양품 긴자": ["무인양품의 세계 최대급 플래그십 매장입니다. 옷·가구·생활용품·식품이 한 건물에 모여 있어서 무인양품을 좋아하면 긴자에서 가장 오래 머물 곳입니다.","1층 식품 코너와 베이커리, 식당 카페&밀 무지를 먼저 보세요. 6층 위는 무지 호텔이라 투숙하지 않아도 6층 로비까지는 구경할 수 있습니다.","일본 매장에서만 파는 식품(카레·과자)과 문구는 가볍게 사 가기 좋습니다. 면세 가능 여부와 조건은 매장 안내를 확인하세요."],"마로니에게이트 긴자 2 (유니클로 도쿄·GU·다이소)": ["무인양품 바로 옆 건물로, 유니클로 도쿄와 GU, 다이소가 층별로 들어 있습니다. 한 건물에서 세 브랜드를 다 볼 수 있다는 점이 장점입니다.","유니클로 도쿄는 도쿄 한정 디자인 상품과 협업 상품을 보기 좋습니다. 다이소는 일본 생활잡화를 100엔대로 고를 수 있어 선물용 소품이 많습니다.","같은 건물이라 비 오는 날에도 이동이 편합니다. 유니클로는 뒤에 나오는 긴자 플래그십과 겹치므로 한 곳만 가도 됩니다."],"긴자 로프트": ["문구·뷰티·생활잡화·여행용품을 한 번에 구경하는 일본의 잡화 전문점입니다. 값이 부담 없는 아이디어 상품이 많습니다.","층별로 문구, 화장품, 주방·생활용품이 나뉘어 있습니다. 일본 문구(펜·노트·마스킹테이프)와 작은 선물용 소품이 구경하기 좋습니다.","선물 몇 개만 가볍게 고를 때 들르기 좋은 곳입니다. 쇼핑 시간이 부족하면 건너뛰어도 큰 아쉬움은 없습니다."],"긴자 이토야": ["1904년에 문을 연 긴자의 문구 전문점입니다. 빨간 클립이 상징이고, 12층 본관과 별관으로 나뉩니다.","층마다 주제가 달라서 편지지·엽서·노트·만년필·종이류를 층별로 구경할 수 있습니다. 일본 종이 제품과 우체국 엽서류는 선물로 인기가 많습니다.","본관과 별관이 길을 사이에 두고 떨어져 있으니 가기 전에 어느 쪽을 볼지 정하면 시간을 아낄 수 있습니다. 20시에 닫습니다."],"마쓰야 긴자": ["긴자에서 오래된 백화점 중 하나로, 비교적 조용하고 여유 있게 구경하기 좋습니다.","지하 식품 매장에서 과자와 도시락을 고를 수 있고, 1층에는 디자인 상품을 모아 둔 공간이 있습니다. 8층 테라스에서는 사 온 음식을 먹으며 쉴 수 있습니다.","미쓰코시보다 한적한 편이라 지하 식품 매장을 천천히 보고 싶을 때 좋습니다. 20시에 닫습니다."],"긴자 미쓰코시": ["1673년 에도 시대의 포목점 에치고야에서 시작한 미쓰코시의 긴자점입니다. 정문 앞 사자상이 상징이라 약속 장소로 많이 쓰입니다.","지하 2~3층 식품 매장에서 과자·도시락·디저트를 고르기 좋고, 위층에는 식당가가 있습니다. 4초메 교차로 앞이라 건물 외관과 거리 풍경도 함께 보기 좋습니다.","일본 백화점 지하 식품 매장은 선물용 과자를 고르기에 가장 편한 곳입니다. 20시에 닫으니 늦지 않게 가세요."],"와코 · 기무라야 총본점": ["와코는 긴자 4초메 교차로의 시계탑으로 유명한 건물입니다. 1932년에 완공됐고 지금은 세이코가 운영합니다. 옆 기무라야는 팥빵(안빵)이 시작된 빵집으로 알려져 있습니다.","와코 안에는 시계와 보석 매장이 있어 쇼윈도만 구경해도 좋습니다. 시계탑은 정각마다 종이 울리니 시간이 맞으면 교차로 맞은편에서 들어 보세요.","기무라야는 오후에 줄이 길어질 수 있습니다. 와코는 19시에 닫으니 앞쪽 순서에서 들르세요."],"오니츠카타이거 긴자 옐로 콘셉트 스토어": ["일본 스포츠 브랜드 오니츠카타이거의 콘셉트 매장입니다. 노란색 외관이 눈에 띕니다.","일반 매장에서 보기 어려운 컬렉션과 한정 모델을 위주로 진열합니다. 클래식 스니커즈와 가방, 의류가 있습니다.","매장이 좁은 편이라 사람이 많으면 오래 머물기 어렵습니다. 운동화를 사려면 사이즈 표기(일본 cm 기준)를 미리 확인하세요."],"규쿄도": ["1663년에 시작한 향과 일본 종이 전문점입니다. 일본다운 선물을 찾을 때 많이 가는 곳입니다.","엽서·편지지·붓·향을 살 수 있습니다. 향은 가격대가 다양하고 부피가 작아 선물로 고르기 쉽습니다.","19시에 닫습니다. 와코·미쓰코시와 가까워서 같이 묶어 보면 좋습니다."],"유니클로 긴자 플래그십": ["12층 규모로 일본 유니클로 매장 중 손꼽히는 큰 매장입니다. 아래층은 여성복, 위층은 남성복과 키즈가 중심입니다.","층마다 상품이 잘 정리되어 있어 한 곳에서 다 고르기 좋습니다. 12층에는 카페가 있다고 안내되어 있습니다.","앞에서 본 마로니에게이트의 유니클로 도쿄와 같은 브랜드라 하나만 가도 충분합니다. 일본 매장은 가격과 상품이 한국과 다를 수 있습니다."],"도버 스트리트 마켓 긴자": ["꼼데가르송의 가와쿠보 레이가 기획한 편집 매장입니다. 여러 디자이너 브랜드와 꼼데가르송 라인이 층별로 들어 있습니다.","상품보다 인테리어와 전시 같은 진열 자체가 볼거리입니다. 층마다 분위기가 달라 구경하는 재미가 있습니다.","가격대가 높은 편이라 구경 위주로 보기 좋습니다. 촬영이 금지된 구역이 있으니 안내를 확인하세요."],"긴자 나쓰노 (젓가락)": ["젓가락 전문점입니다. 일본 젓가락은 길이와 굵기, 재질이 다양해서 구경만 해도 재미있습니다.","가격대가 넓고 이름을 새겨 주는 서비스가 있다고 안내되어 있습니다. 부모님 선물이나 기념품으로 인기가 많습니다.","각인은 시간이 걸릴 수 있으니 일정이 빠듯하면 미리 해당 여부를 물어보세요. 19시 30분에 닫습니다."],"시세이도 파라 긴자 (살롱 드 카페)": ["1902년에 소다 가게로 시작한 시세이도 계열의 양식당·카페입니다. 건물 3층 카페에서 쉬어 가기 좋습니다.","계절 과일을 쓴 파르페와 케이크가 대표 메뉴로 알려져 있습니다. 1층 매장에서는 쿠키 등 선물용 과자를 팝니다.","예약이 안 되어 대기가 생길 수 있습니다. 걷다가 다리가 아플 때 쉬는 곳으로 정해 두면 좋습니다."],"하쿠힌칸 토이파크": ["긴자 중앙대로에 있는 오래된 장난감 가게입니다. 건물 여러 층이 장난감과 캐릭터 상품으로 채워져 있습니다.","일본 캐릭터 상품과 완구, 기념품이 많아서 어른이 구경해도 재미있습니다. 아이 선물이나 가볍게 살 소품을 찾기 좋습니다.","짧게 훑어보기만 해도 충분합니다. 20시에 닫으니 앞쪽에서 들르세요."],"돈키호테 긴자 본관": ["과자·화장품·잡화·가방까지 파는 일본의 잡화 할인점입니다. 24시간 열려 있어 다른 매장이 닫은 뒤에도 쇼핑할 수 있습니다.","과자와 화장품, 건강식품이 한곳에 모여 있어 선물을 한꺼번에 채우기 좋습니다. 면세 카운터가 있는 매장이라 여권을 챙기면 좋습니다.","통로가 좁고 물건이 빽빽하게 쌓여 있어 사람이 많을 땐 복잡합니다. 순서를 뒤로 미뤄도 되는 곳입니다."]};
  const SHOPS = [
    {n:'무인양품 긴자', j:'MUJI Ginza', k:'가기로 한 곳', ll:[35.673214,139.7653677], id:'ChIJfc-uOKqLGGAR-bVyIUWjtQo', h:'11:00–21:00',
     w:'생활용품·식품·가구·옷까지 있는 세계 플래그십입니다. 1층 베이커리와 식품 코너부터 보면 가볍게 시작하기 좋습니다.', tp:'6층 아틀리에 무지에서는 전시도 볼 수 있어요', url:'https://shop.muji.com/jp/ginza/en/'},
    {n:'마로니에게이트 긴자 2 (유니클로 도쿄·GU·다이소)', j:'UNIQLO TOKYO', k:'가기로 한 곳', ll:[35.673763,139.7651281], id:'ChIJ4USUrOWLGGARi1DaZsGw4Ts', h:'11:00–21:00',
     w:'무인양품 바로 옆 건물입니다. 1~4층 유니클로 도쿄, 5층 GU, 6층 다이소가 한 건물에 모여 있어 한 번에 둘러보기 좋습니다.', tp:'6층 다이소는 규모가 큰 편이에요', url:'https://www.marronniergate.com/shop/index/232'},
    {n:'긴자 로프트', j:'Ginza Loft', k:'취향 따라', ll:[35.6741115,139.766261], id:'ChIJqdKZXOSLGGARTJzuDTGhPjI', h:'11:00–21:00',
     w:'문구·화장품·생활잡화·여행용품을 한꺼번에 보는 잡화점입니다. 가볍고 값이 부담 없는 선물 고르기에 좋습니다.'},
    {n:'긴자 이토야', j:'Ginza Itoya', k:'취향 따라', ll:[35.6731273,139.7672138], id:'ChIJKQAKAOSLGGARwGhpOXWgfYo', h:'10:00–20:00',
     w:'12층 규모의 문구 전문점입니다. 일본 종이·편지지·엽서와 만년필을 볼 수 있고 층마다 테마가 다릅니다.', tp:'본관과 별관이 나뉘어 있어요', url:'https://www.ito-ya.co.jp/store/ginza/ginza/index.html'},
    {n:'마쓰야 긴자', j:'Matsuya Ginza', k:'취향 따라', ll:[35.6720816,139.7666576], id:'ChIJ5UsboeaLGGARV2ODxt0ic1I', h:'11:00–20:00',
     w:'긴자의 오래된 백화점입니다. 지하 식품 매장이 볼 만하고, 8층 테라스에서 사 온 음식을 먹으며 쉴 수 있습니다.'},
    {n:'긴자 미쓰코시', j:'Mitsukoshi Ginza', k:'취향 따라', ll:[35.6712864,139.7657382], id:'ChIJX9MhjuaLGGARvoMvduRK-5E', h:'10:00–20:00',
     w:'긴자 4초메 교차로의 대표 백화점입니다. 지하 2~3층 식품 매장에서 과자·도시락·디저트 선물을 고르기 좋습니다.', tp:'9층 식당가도 있어요'},
    {n:'와코 · 기무라야 총본점', j:'Ginza Wako / Kimuraya', k:'구경만', ll:[35.671735,139.7650442], id:'ChIJnZsHf-aLGGARad4SY5hAv2U', h:'와코 11:00–19:00 · 기무라야 10:00–20:00',
     w:'시계탑이 있는 4초메 교차로의 상징입니다. 와코는 시계·보석 매장이라 건물 외관과 쇼윈도를 구경하기만 해도 좋습니다. 옆 기무라야는 팥빵(안빵)이 시작된 빵집입니다.', tp:'기무라야는 오후에 줄이 길어질 수 있어요', url:'https://www.seiko.co.jp/seiko_house_ginza/'},
    {n:'오니츠카타이거 긴자 옐로 콘셉트 스토어', j:'Onitsuka Tiger Yellow Concept Store', k:'취향 따라', ll:[35.6715318,139.7643241], id:'ChIJY66tmGyLGGARs7Gkr0o8518', h:'11:00–20:00',
     w:'노란 외벽의 콘셉트 매장입니다. 일반 매장에 없는 컬렉션과 한정 모델을 위주로 팝니다.', tp:'매장이 좁은 편이에요', url:'https://www.onitsukatiger.com/jp/en-gl/brand/yellow-collection/store'},
    {n:'규쿄도', j:'Kyukyodo', k:'취향 따라', ll:[35.6710891,139.7646112], id:'ChIJ_bJzcOaLGGARRuKxKriDhUs', h:'11:00–19:00',
     w:'1663년에 시작한 향과 일본 종이 전문점입니다. 엽서·편지지·붓·향을 살 수 있어 가볍고 일본다운 선물을 찾기 좋습니다.', tp:'19시에 닫으니 앞쪽 순서에 들르세요'},
    {n:'유니클로 긴자 플래그십', j:'UNIQLO Ginza', k:'취향 따라', ll:[35.6702448,139.7634686], id:'ChIJb9MHbuaLGGAR0xi-noU25UU', h:'11:00–21:00',
     w:'12층 규모의 유니클로 최대급 매장입니다. 아래층은 여성복, 위층은 남성복 중심이고 12층에 카페가 있습니다. 앞에서 본 마로니에게이트와 같은 브랜드라 한 곳만 가도 됩니다.'},
    {n:'도버 스트리트 마켓 긴자', j:'Dover Street Market Ginza', k:'취향 따라', ll:[35.6704316,139.763143], id:'ChIJCyrxGuaLGGARJWVsJlwEERU', h:'11:00–20:00',
     w:'꼼데가르송 계열의 편집 매장입니다. 여러 층에 디자이너 브랜드가 모여 있고 인테리어 자체가 볼거리입니다.', tp:'촬영이 금지된 곳이 있어요'},
    {n:'긴자 나쓰노 (젓가락)', j:'Ginza Natsuno', k:'취향 따라', ll:[35.6707212,139.7630356], id:'ChIJQz-yBuaLGGARmbzImywP0qk', h:'10:30–19:30',
     w:'젓가락 전문점입니다. 가격대가 넓고 이름을 새겨 주는 서비스가 있어 기념품으로 좋습니다.', tp:'각인은 시간이 걸릴 수 있어요'},
    {n:'긴자 식스 · 긴자 츠타야 서점', j:'GINZA SIX / GINZA TSUTAYA BOOKS', k:'구경만', ll:[35.66977,139.76418], id:'ChIJH6YwSOaLGGAR_LGfsNivcXE', h:'츠타야 10:30–21:00 · 층별 영업시간은 다름',
     w:'긴자 최대 쇼핑몰입니다. 6층 츠타야 서점은 책과 전시를 함께 보는 서점이라 구경만 해도 좋고, 옥상 정원은 무료입니다.', tp:'건축 구경과 쇼핑을 한 번에 할 수 있어요'},
    {n:'시세이도 파라 긴자 (살롱 드 카페)', j:'Shiseido Parlour', k:'쉬어 가기', ll:[35.6685624,139.7618816], id:'ChIJu8gHW7GLGGAR_48neC0uQdg', h:'11:00–21:00',
     w:'1902년에 소다 가게로 시작한 시세이도의 카페입니다. 3층 카페에서 제철 과일 파르페를 먹기 좋고, 1층에서는 쿠키 같은 선물을 팝니다.', tp:'예약이 안 되어 대기할 수 있어요', url:'https://parlour.shiseido.co.jp/shoplist/ginzashop/'},
    {n:'하쿠힌칸 토이파크', j:'Hakuhinkan Toy Park', k:'구경만', ll:[35.6677914,139.7611249], id:'ChIJ3YrfXuiLGGARBY7VHh2WK9g', h:'11:00–20:00',
     w:'긴자 중앙대로의 장난감 가게입니다. 4층 규모로 캐릭터·완구·기념품이 많아 어른이 구경해도 재미있습니다.'},
    {n:'돈키호테 긴자 본관', j:'Don Quijote Ginza Honkan', k:'24시간', ll:[35.667122,139.7618936], id:'ChIJE1wGD-iLGGARyisyYKXJcV8', h:'24시간',
     w:'과자·화장품·잡화·가방까지 파는 잡화 할인점입니다. 24시간 열려 있어서 다른 매장이 닫은 뒤에도 선물을 채우기 좋습니다.', tp:'순서를 뒤로 미뤄도 되는 곳이에요'}
  ];
  // Photos for shops: local files, or Wikimedia Commons (credit shown under the photo in the panel).
  const CM = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/'+encodeURIComponent(f)+'?width=800';
  const PHOTO = {
    '무인양품 긴자':{img:'img/g/muji0.jpg'},
    '마로니에게이트 긴자 2 (유니클로 도쿄·GU·다이소)':{img:'img/g/uniqlo0.jpg'},
    '긴자 로프트':{img:CM('Loft in Ginza 201912.jpg'), cap:'사진: Wpcpey · CC BY 4.0 · Wikimedia Commons'},
    '긴자 이토야':{img:'img/itoya.jpg'},
    '마쓰야 긴자':{img:CM('Matsuya Ginza 20170311.jpg'), cap:'사진: ITA-ATU · CC BY-SA 4.0 · Wikimedia Commons'},
    '긴자 미쓰코시':{img:'img/g/mitsukoshi1.jpg'},
    '와코 · 기무라야 총본점':{img:CM('Ginza Wako 20241021.jpg'), cap:'사진: Supanut Arunoprayote · CC BY 4.0 · Wikimedia Commons'},
    '규쿄도':{img:CM('Tokyo Kyukyodo, Ginza - Nov 1, 2017.jpg'), cap:'사진: gonzo honma · CC BY 2.0 · Wikimedia Commons'},
    '유니클로 긴자 플래그십':{img:CM('Uniqlo Ginza 2018.jpg'), cap:'사진: Wpcpey · CC BY-SA 4.0 · Wikimedia Commons'},
    '시세이도 파라 긴자 (살롱 드 카페)':{img:CM('Shiseido Parlour 2019.jpg'), cap:'사진: 毒島みるく · CC0 · Wikimedia Commons'},
    '하쿠힌칸 토이파크':{img:CM('Ginza hakuhinkan 2014.jpg'), cap:'사진: Kentin · CC BY-SA 4.0 · Wikimedia Commons'},
    '돈키호테 긴자 본관':{img:CM('Don Quijote Ginza -01.jpg'), cap:'사진: Aimaimyi · CC BY-SA 3.0 · Wikimedia Commons'}
  };
  const ORDER = [['s',0],['s',1],['a','미키모토 긴자 2'],['s',2],['s',3],['a','샤넬 긴자'],['s',4],['s',5],['s',6],['s',7],['s',8],
    ['a','메종 에르메스'],['a','긴자 소니 파크'],['a','긴자노보 (옛 도큐플라자 긴자)'],['s',11],['s',10],['s',9],['a','루이비통 긴자 나미키'],
    ['s',14],['s',15],['s',13],['a','니콜라스 G. 하이에크 센터'],['s',12],['a','가부키자']];
  const START = {n:'긴자역 (긴자선)', ll:[35.67168,139.76497]};
  const GOLD = '#7a5a12', TEAL = '#0f6b66';
  const tagColor = {'가기로 한 곳':'#a70024','취향 따라':TEAL,'구경만':'#6b5b2a','쉬어 가기':'#8a4b13','24시간':'#334155','건축':GOLD};
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const meters = (a,b) => {
    const r=6371000, p=Math.PI/180, dl=(b[0]-a[0])*p, dg=(b[1]-a[1])*p;
    const h=Math.sin(dl/2)**2+Math.cos(a[0]*p)*Math.cos(b[0]*p)*Math.sin(dg/2)**2;
    return 2*r*Math.asin(Math.sqrt(h));
  };
  // Straight-line distance x1.3 for streets, 75 m per minute for an easy pace.
  const walk = (a,b) => { const m=meters(a,b)*1.3; return {m:Math.round(m/10)*10, min:Math.max(1,Math.round(m/75))}; };
  const short = n => n.replace(/ [·(].*$/,'');
  const gmap = s => 'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.j)+'&query_place_id='+s.id;

  document.head.insertAdjacentHTML('beforeend','<style>'+
    '.gz-list{list-style:none;margin:14px 0 0;padding:0}'+
    '.gz-item{display:grid;grid-template-columns:minmax(0,1fr);gap:14px;padding:12px 14px;border:1px solid var(--rule,#e4e7ea);border-left:4px solid var(--gz,#0f6b66);border-radius:12px;background:var(--card,#fff);cursor:pointer;scroll-margin-top:130px}'+
    '.gz-item.gz-photo{grid-template-columns:120px minmax(0,1fr)}'+
    '.gz-item.gz-on{box-shadow:0 4px 18px color-mix(in srgb,var(--gz) 22%,transparent);border-color:var(--gz)}'+
    '.gz-item img{width:120px;height:90px;object-fit:cover;border-radius:8px;display:block}'+
    '.gz-item h3{margin:0;font-size:17px;line-height:1.35;display:flex;align-items:center;gap:8px;flex-wrap:wrap}'+
    '.gz-no{display:inline-grid;place-items:center;min-width:26px;height:26px;padding:0 4px;border-radius:13px;background:var(--gz);color:#fff;font-weight:800;font-size:13px;flex:none}'+
    '.gz-tag{display:inline-block;padding:1px 8px;border-radius:99px;color:#fff;font-size:11px;font-weight:700}'+
    '.gz-j{margin:2px 0 4px;font-size:13px;color:var(--soft)}.gz-item p{margin:0;font-size:14px;line-height:1.55}'+
    '.gz-h{margin-top:4px;font-size:13px;font-weight:700;color:'+TEAL+'}.gz-tip{margin-top:4px;font-size:13px;color:'+GOLD+'}'+
    '.gz-links{margin-top:6px;display:flex;gap:12px;flex-wrap:wrap;align-items:center;font-size:13px}'+
    '.gz-links .day2-open-detail{margin:0}'+
    '.gz-hop{margin:0 0 0 18px;padding:7px 0 7px 18px;border-left:2px dashed #94a3b8;font-size:13px;color:var(--soft)}'+
    '.gz-pp img{max-height:380px;object-fit:cover}'+
    '.gz-legend{display:flex;gap:14px;flex-wrap:wrap;margin:10px 0 0;font-size:13px}.gz-legend i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:5px;vertical-align:-1px}'+
    '.gz-pin{display:grid;place-items:center;border:2px solid #fff;border-radius:50%;color:#fff;font-weight:800;font-size:11px;box-shadow:0 1px 4px #0005}'+
    '.gz-pin.gz-pin-on{background:#111!important;box-shadow:0 0 0 4px #7a5a1266,0 2px 6px #0006}'+
    '@media(max-width:600px){.gz-item.gz-photo{grid-template-columns:88px minmax(0,1fr)}.gz-item img{width:88px;height:70px}}'+
    '</style>');

  document.addEventListener('DOMContentLoaded', () => {
    const section = document.getElementById('v-day2');
    const box = section && section.querySelector('.ginza-shops');
    if (!box || typeof WALK === 'undefined' || typeof D === 'undefined') return;
    const first = D[1].s.length + 1;
    const no = i => first + i;

    const stops = ORDER.map(([k, key]) => {
      if (k === 'a') { const w = WALK.find(x => x.n === key); return w && Object.assign({}, w, {kind:'a', tags:['건축']}); }
      const sh = SHOPS[key];
      if (sh.n.indexOf('긴자 식스') === 0) {
        const w = WALK.find(x => x.n === '긴자 식스') || {};
        return Object.assign({}, w, sh, {kind:'a', tags:['건축', sh.k], det:'긴자 식스'});
      }
      return Object.assign({}, sh, PHOTO[sh.n] || {}, {kind:'s', tags:[sh.k]});
    }).filter(Boolean);
    stops.forEach(s => { s.det = s.det || s.n; s.d = DET[s.det] || SDET[s.n]; s.c = s.kind === 'a' ? GOLD : TEAL; });

    let prev = START.ll, total = 0;
    const items = stops.map((p, i) => {
      const leg = walk(prev, p.ll); prev = p.ll; total += leg.m;
      const from = i === 0 ? START.n : short(stops[i-1].n);
      const tags = p.tags.map(t => '<span class="gz-tag" style="background:'+(tagColor[t]||'#475569')+'">'+esc(t)+'</span>').join('');
      const sub = p.kind === 'a' && p.a ? '<div class="gz-j">'+esc(p.j)+' · 설계 '+esc(p.a)+'</div>' : '<div class="gz-j">'+esc(p.j)+'</div>';
      const links = (p.url ? '<a href="'+esc(p.url)+'" target="_blank" rel="noopener">공식 안내 ↗</a>' : '')+
        (p.id && p.kind === 's' || p.id && p.url ? '<a href="'+esc(gmap(p))+'" target="_blank" rel="noopener">구글 지도 ↗</a>' : '');
      return '<li class="gz-hop">'+esc(from)+' → 도보 약 '+leg.min+'분 (약 '+leg.m+'m)</li>'+
        '<li class="gz-item'+(p.img?' gz-photo':'')+'" data-gz="'+i+'" tabindex="0" style="--gz:'+p.c+'">'+
        (p.img?'<img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" loading="lazy">':'')+
        '<div><h3><span class="gz-no">'+no(i)+'</span>'+esc(p.n)+tags+'</h3>'+sub+
        '<p>'+esc(p.w)+'</p>'+(p.h?'<div class="gz-h">금요일 '+esc(p.h)+'</div>':'')+(p.tp?'<div class="gz-tip">'+esc(p.tp)+'</div>':'')+
        (links?'<div class="gz-links">'+links+'</div>':'')+'</div></li>';
    }).join('');

    // Google Maps walking links: at most 8 stops per link so every stop is kept.
    const seg = [];
    for (let a = 0; a < stops.length; a += 8) {
      const part = stops.slice(a, a + 8), org = a ? stops[a-1].ll : START.ll;
      seg.push('<a href="https://www.google.com/maps/dir/?api=1&travelmode=walking&origin='+org.join(',')+'&destination='+part[part.length-1].ll.join(',')+
        (part.length>1?'&waypoints='+part.slice(0,-1).map(p=>p.ll.join(',')).join('%7C'):'')+'" target="_blank" rel="noopener">구글 지도 '+no(a)+'~'+no(a+part.length-1)+'번 ↗</a>');
    }

    box.innerHTML = '<h2>오후 · 긴자 걷는 순서 (건축 + 쇼핑)</h2>'+
      '<p>아사쿠사에서 긴자선을 타면 약 17분 만에 긴자역입니다. 긴자의 건축물과 쇼핑할 곳을 한 줄로 이어 걷는 순서대로 섞어 두었으니, 당일에 가고 싶은 곳만 고르세요. 시간은 정하지 않았고, 건너뛰어도 길이 이어집니다. 카드를 누르면 상세 설명이 열립니다. 건축물만 보면 "건축" 표시가 있는 곳을 이어 가면 됩니다. 전체 약 '+(Math.round(total/100)/10)+'km이고 도보 시간은 직선거리로 계산한 대략치입니다.</p>'+
      '<p><b>시간 주의:</b> 대부분 19~21시에 닫습니다. 와코·규쿄도는 19시, 나쓰노는 19시 30분에 닫으니 앞쪽 순서에서 들르세요. 돈키호테만 24시간입니다. 영업시간은 구글 지도 기준이라 당일에 한 번 더 확인하세요.</p>'+
      '<div class="gz-legend"><span><i style="background:'+GOLD+'"></i>건축물</span><span><i style="background:'+TEAL+'"></i>쇼핑</span></div>'+
      '<div class="day2-links">'+seg.join('')+'</div>'+
      '<ol class="gz-list">'+items+'</ol>';

    const cards = [...box.querySelectorAll('.gz-item')];
    const pins = []; let map = null;
    function on(i, pan) {
      cards.forEach((c,k)=>c.classList.toggle('gz-on', k===i));
      pins.forEach((m,k)=>m.getElement()?.classList.toggle('gz-pin-on', k===i));
      if (map && pins[i]) { pins[i].setZIndexOffset(1000); if (pan) { map.setView(pins[i].getLatLng(), Math.max(map.getZoom(), 17)); pins[i].openPopup(); } }
    }
    section.addEventListener('itinerary-map-ready', e => {
      map = e.detail;
      L.polyline([START.ll, ...stops.map(p=>p.ll)], {color:'#475569', weight:3, opacity:.65, dashArray:'3 7'}).addTo(map);
      stops.forEach((p, i) => {
        const icon = L.divIcon({className:'gz-pin', html:String(no(i)), iconSize:[28,28]});
        const m = L.marker(p.ll, {icon, title:no(i)+'. '+p.n}).addTo(map).bindPopup('<b>'+no(i)+'. '+esc(p.n)+'</b><br>'+esc(p.tags.join(' · ')));
        m.getElement && m.on('add', () => { const el = m.getElement(); if (el) el.style.background = p.c; });
        const el = m.getElement(); if (el) el.style.background = p.c;
        m.on('click', () => { on(i, false); cards[i].scrollIntoView({block:'start'}); });
        pins.push(m);
      });
    });

    const panel = section.querySelector('.day2-detail-panel');
    function openPanel(i) {
      const p = stops[i], d = p.d; if (!panel || !d) return;
      const next = stops[i+1], leg = next && walk(p.ll, next.ll);
      const hop = next ? short(p.n)+' → '+short(next.n)+' · 도보 약 '+leg.min+'분(약 '+leg.m+'m)' : '긴자 걷는 순서의 마지막 지점입니다';
      panel.querySelector('h2').textContent = no(i)+'. '+p.n;
      panel.querySelector('.day2-panel-content').innerHTML =
        '<p class="day2-panel-meta">긴자 걷는 순서 · '+(p.kind==='a'?'건축':'쇼핑')+' · 시간 미정</p>'+
        '<p class="jp" lang="en">'+esc(p.j)+'</p>'+
        (p.img?'<figure class="day2-panel-photo gz-pp"><img src="'+esc(p.img)+'" alt="'+esc(p.n)+'" referrerpolicy="no-referrer"><figcaption>'+esc(p.cap||p.n)+'</figcaption></figure>':'')+
        '<section><h3>어떤 곳인가요?</h3><p>'+esc(d[0])+'</p></section>'+
        '<section><h3>'+(p.kind==='a'?'건물은 어떤 모양인가요?':'가서 뭘 보면 좋나요?')+'</h3><p>'+esc(d[1])+'</p></section>'+
        '<section><h3>'+(p.kind==='a'?'가서 뭘 보면 좋나요?':'알아두면 좋아요')+'</h3><p>'+esc(d[2])+'</p></section>'+
        (p.kind==='a'&&window.ARCH_HTML_OR_NOTE?window.ARCH_HTML_OR_NOTE(p.det==='긴자 식스'?'긴자 식스':p.n):'')+
        '<section><h3>방문 정보</h3><dl class="day2-facts">'+(p.a?'<div><dt>설계</dt><dd>'+esc(p.a)+'</dd></div>':'')+(p.h?'<div><dt>금요일 영업</dt><dd>'+esc(p.h)+'</dd></div>':'')+'<div><dt>다음 이동</dt><dd>'+esc(hop)+'</dd></div></dl></section>'+
        '<div class="day2-links">'+(p.url?'<a href="'+esc(p.url)+'" target="_blank" rel="noopener">공식 안내 ↗</a>':'')+'<a href="'+esc(gmap(p))+'" target="_blank" rel="noopener">구글 지도 ↗</a></div>';
      panel.showModal(); panel.querySelector('.day2-panel-content').scrollTop = 0;
    }
    // Clicking a card opens its detail panel and moves the map to its pin.
    box.addEventListener('click', e => {
      const c = e.target.closest('.gz-item'); if (!c || e.target.closest('a')) return;
      e.stopPropagation();
      const i = Number(c.dataset.gz);
      on(i, true); openPanel(i);
    });
    box.addEventListener('keydown', e => {
      const c = e.target.closest && e.target.closest('.gz-item');
      if (c && e.target === c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); c.click(); }
    });
    window.addEventListener('scroll', () => {
      if (!map || !section.classList.contains('on')) return;
      const r = box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight * 0.6) { cards.forEach(c=>c.classList.remove('gz-on')); return; }
      const top = window.innerWidth <= 900 ? (section.querySelector('#day2-route-map')?.getBoundingClientRect().bottom || 0) + 20 : 125;
      const i = cards.findIndex(c => c.getBoundingClientRect().bottom > top);
      if (i >= 0 && !cards[i].classList.contains('gz-on')) {
        on(i, false);
        const ll = pins[i]?.getLatLng();
        if (ll && (map.getZoom() < 15 || !map.getBounds().pad(-0.15).contains(ll))) map.flyTo(ll, 16, {duration:.5});
      }
    }, {passive:true});
  });
})();
