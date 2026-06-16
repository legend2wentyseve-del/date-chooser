/**
 * Date plan configuration — customize titles, timepoints, and locations here.
 * Each location needs a Google Maps link; embedUrl shows a map preview in the card.
 */
const EMAIL_CONFIG = {
  to: "dongy380@gmail.com",
};

const DATE_PLAN = {
  title: "안녕 이쁜이",
  subtitle: "데이트 코스에 몇개 준비해 봤엉.",

  timepoints: [
    {
      id: "activity",
      label: "액티비티",
      prompt: "첫 코스는 방탈출로 시작해보쟈!",
      locations: [
        {
          id: "arcadia-adventures",
          name: "Arcadia Adventures (Escape Room)",
          description: "방탈출 데이뚜",
          mapsUrl: "https://www.google.com/maps/search/Arcadia+Adventures+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400&h=280&fit=crop",
        },
      ],
    },
    {
      id: "dinner",
      label: "저녁",
      prompt: "맛있는거 먹쟈",
      locations: [
        {
          id: "ke-charcoal-grill-sushi",
          name: "Ke Charcoal Grill & Sushi",
          description: "스시 맛있겠징?",
          mapsUrl: "https://www.google.com/maps/search/Ke+Charcoal+Grill+%26+Sushi+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400&h=280&fit=crop",
        },
        {
          id: "olea-restaurant",
          name: "Olea Restaurant",
          description: "메뉴가 다양하네 ㅎㅎ 괜찮을거 같아!",
          mapsUrl: "https://www.google.com/maps/search/Olea+Restaurant+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=280&fit=crop",
        },
        {
          id: "sumaq",
          name: "SUMAQ",
          description: "이국적인것도 준비해 봤어!",
          mapsUrl: "https://www.google.com/maps/search/SUMAQ+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1544025162-d76694265947?w=400&h=280&fit=crop",
        },
        {
          id: "chez-nguyen",
          name: "Chez Nguyễn - Authentic Vietnamese Kitchen & Bar",
          description: "쌀국수, are you feeling it?",
          mapsUrl:
            "https://www.google.com/maps/search/Chez+Nguy%E1%BB%85n+Authentic+Vietnamese+Kitchen+%26+Bar+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1559847844-5315695dadae?w=400&h=280&fit=crop",
        },
        {
          id: "porch",
          name: "Porch",
          description: "분위기 좋구 인테리어 좋아아",
          mapsUrl: "https://www.google.com/maps/search/Porch+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=280&fit=crop",
        },
        {
          id: "orchard-restaurant",
          name: "Orchard Restaurant",
          description: "식물 주렁주렁~",
          mapsUrl: "https://www.google.com/maps/search/Orchard+Restaurant+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=280&fit=crop",
        },
        {
          id: "ten-foot-henry",
          name: "Ten Foot Henry",
          description: "헨리가 발이 열개래~",
          mapsUrl: "https://www.google.com/maps/search/Ten+Foot+Henry+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=280&fit=crop",
        },
      ],
    },
    {
      id: "dessert",
      label: "디저트",
      prompt: "달달한 분위기에 달달한 디져트 어때?",
      locations: [
        {
          id: "made-by-marc",
          name: "Made by Marcus",
          description: "차도(미)녀가 먹기 딱 좋은 아이쑤크림",
          mapsUrl: "https://www.google.com/maps/search/Made+by+Marcus+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=280&fit=crop",
        },
        {
          id: "village-ice-cream",
          name: "Village Ice Cream ",
          description: "차도(미)녀 인건 변하지 않지지",
          mapsUrl: "https://www.google.com/maps/search/Village+Ice+Cream+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?w=400&h=280&fit=crop",
        },
        {
          id: "phillistines",
          name: "Phillistine's",
          description: "빵 먹구 행복하쟈쟈",
          mapsUrl: "https://www.google.com/maps/search/Phillistine%27s+Calgary",
          imageUrl:
            "https://placehold.co/400x280/c4b7f5/2d1f5d?text=Phillistine%27s",
        },
        {
          id: "le-comptoir-by-francois",
          name: "Le Comptoir by François",
          description: "봉쥬르? 홍홍홍홍",
          mapsUrl: "https://www.google.com/maps/search/Le+Comptoir+by+Fran%C3%A7ois+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1519915028121-7d3463d20b13?w=400&h=280&fit=crop",
        },
        {
          id: "chocoberry-london-kensington",
          name: "Chocoberry London (Kensington)",
          description: "여기 맛있나..?",
          mapsUrl: "https://www.google.com/maps/search/Chocoberry+London+Kensington+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1481391032119-d89fee407e44?w=400&h=280&fit=crop",
        },
        {
          id: "noto-gelato",
          name: "Noto Gelato",
          description: "젤라또로롱",
          mapsUrl: "https://www.google.com/maps/search/Noto+Gelato+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=400&h=280&fit=crop",
        },
      ],
    },
    {
      id: "late-night",
      label: "야간 코스",
      prompt: "아쉬우면 여기까지 골라!",
      locations: [
        {
          id: "calgary-night-viewpoint",
          name: "Go to Calgary Night Viewpoint",
          description: "야경 보다 누나 보다, 눈이 바쁘다아",
          mapsUrl: "https://www.google.com/maps/search/calgary+night+viewpoint",
          imageUrl:
            "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=400&h=280&fit=crop",
        },
        {
          id: "late-night-movie",
          name: "Late Night Movie",
          description: "재미없는 영화 틀어놓고 재미있는 누나 보기",
          mapsUrl: "https://www.google.com/maps/search/movie+theater+calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400&h=280&fit=crop",
        },
        {
          id: "princes-island-walk",
          name: "Walk Near Prince's Island Park",
          description: "밤공기 마시며 손잡고 산책(비 안오면)",
          mapsUrl: "https://www.google.com/maps/search/Prince%27s+Island+Park+Calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=280&fit=crop",
        },
        {
          id: "board-game-cafe",
          name: "Board Game Cafe",
          description: "이기면 소원 들어주기기",
          mapsUrl: "https://www.google.com/maps/search/board+game+cafe+calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=400&h=280&fit=crop",
        },
        {
          id: "karaoke-backup",
          name: "노래방",
          description: "마이크 잡고 신나게 마무으리!",
          mapsUrl: "https://www.google.com/maps/search/karaoke+calgary",
          imageUrl:
            "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=400&h=280&fit=crop",
        },
      ],
    },
  ],
};
