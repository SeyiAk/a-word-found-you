import type { ChristmasPassage, WordMessage } from '../types/word';

/**
 * Christmas gift library: the only library the Christmas edition ships
 * (VITE_SANTA_EXPERIENCE=true, see src/experience.ts).
 *
 * Content from Covenant Culture's "A Gift for You" document (Christmas 2026):
 * 25 passages in five themes, each with three alternative notes, so 75
 * Scripture-and-note combinations. A gift is one passage with one of its
 * notes (see christmas/giftDeck.ts).
 *
 * `title` is the document's heading for the passage. `notes` are the
 * document's Messages A, B and C, word for word (with curly apostrophes).
 *
 * `scripture` is the King James Version, quoted word for word as BibleGateway
 * prints it, with the library's conventions (README, "The word library"):
 * words printed in small capitals (LORD, JESUS) are written in capitals, and
 * an excerpt that ends mid-sentence ends with an ellipsis in place of its last
 * punctuation mark (Hebrews 1:3, Ephesians 2:13–14, Titus 2:11–12). Verses
 * that aren't consecutive are joined with a space and the reference lists
 * them (John 1:1–3, 14). Never edit the wording of a `scripture` by hand.
 *
 * Where the document names a longer passage than a card can hold, `reference`
 * names the verses actually quoted: Isaiah 9:6 (document: 9:6–7), Luke
 * 1:30–31 (1:30–33), Matthew 1:21 (1:20–21), Hebrews 1:3 (1:1–3) and Titus
 * 2:11–12 (2:11–14).
 */
export const christmasPassages: readonly ChristmasPassage[] = [
  /* ── Theme 1. The promise of His coming ── */
  {
    id: 'unto-us-a-child',
    title: 'Unto us a Child is born',
    scripture:
      'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.',
    reference: 'Isaiah 9:6',
    translation: 'KJV',
    notes: [
      'This Christmas, remember that the One who carries the government of the world is also able to carry every concern of your heart. May you find rest in His unfailing strength.',
      'A child was born, a Son was given, and hope entered the world. May this season remind you that God’s greatest gifts often come wrapped in unexpected ways.',
      'Whatever lies ahead, you can face the future with confidence because the government rests upon His shoulders. Merry Christmas!',
    ],
  },
  {
    id: 'emmanuel',
    title: 'His name shall be called Emmanuel',
    scripture:
      'Therefore the Lord himself shall give you a sign; Behold, a virgin shall conceive, and bear a son, and shall call his name Immanuel.',
    reference: 'Isaiah 7:14',
    translation: 'KJV',
    notes: [
      'This Christmas, be reminded that you are never alone. Emmanuel means God is with us, and His presence is your assurance through every season of life.',
      'May the reality of Emmanuel fill your heart with peace. God is with you in your beginnings, your becoming and everything in between.',
      'You are deeply loved and never abandoned. This Christmas, celebrate the gift of a God who chose to dwell with humanity.',
    ],
  },
  {
    id: 'ruler-from-bethlehem',
    title: 'The promised Ruler from Bethlehem',
    scripture:
      'But thou, Bethlehem Ephratah, though thou be little among the thousands of Judah, yet out of thee shall he come forth unto me that is to be ruler in Israel; whose goings forth have been from of old, from everlasting.',
    reference: 'Micah 5:2',
    translation: 'KJV',
    notes: [
      'Never underestimate what God can bring out of an unlikely place. The Saviour of the world came from Bethlehem. May you remain expectant about what God can do through your life.',
      'God’s promises are never limited by the size of your beginnings. May this Christmas renew your confidence in His perfect plans for your life.',
      'The greatest King came through the humblest beginnings. May Christ teach you to recognise God’s greatness even in life’s simplest moments.',
    ],
  },
  {
    id: 'coming-saviour',
    title: 'The promise of the coming Saviour',
    scripture:
      'And I will put enmity between thee and the woman, and between thy seed and her seed; it shall bruise thy head, and thou shalt bruise his heel.',
    reference: 'Genesis 3:15',
    translation: 'KJV',
    notes: [
      'Christmas is a celebration of God’s redemptive plan, set in motion long before we could imagine it. Rejoice, because through Christ, sin and the power of the enemy do not have the final word.',
      'From the beginning, God had a plan to restore humanity. This Christmas, celebrate the Saviour through whom that promise became reality.',
      'Your story is part of a much bigger story of God’s love and redemption. May the victory of Christ give you courage and hope.',
    ],
  },
  {
    id: 'righteous-branch',
    title: 'The Righteous Branch',
    scripture:
      'Behold, the days come, saith the LORD, that I will raise unto David a righteous Branch, and a King shall reign and prosper, and shall execute judgment and justice in the earth. In his days Judah shall be saved, and Israel shall dwell safely: and this is his name whereby he shall be called, THE LORD OUR RIGHTEOUSNESS.',
    reference: 'Jeremiah 23:5–6',
    translation: 'KJV',
    notes: [
      'This Christmas, celebrate the King whose reign is founded on righteousness and justice. May His wisdom guide your decisions and His righteousness shape your life.',
      'Jesus is the King who brings salvation and righteousness. May your heart find confidence in His leadership over every area of your life.',
      'The world needs the righteousness of Christ, and you get to reflect His nature wherever you go. May this Christmas inspire you to live differently.',
    ],
  },

  /* ── Theme 2. The birth of Jesus ── */
  {
    id: 'call-his-name-jesus',
    title: 'You shall call His name Jesus',
    scripture:
      'And the angel said unto her, Fear not, Mary: for thou hast found favour with God. And, behold, thou shalt conceive in thy womb, and bring forth a son, and shalt call his name JESUS.',
    reference: 'Luke 1:30–31',
    translation: 'KJV',
    notes: [
      'Jesus came because God’s love for humanity is immeasurable. This Christmas, be confident in the love that sought you, found you and gave everything to redeem you.',
      'His name is Jesus, and His coming changed the course of human history. May the reality of His salvation fill your heart with gratitude and joy.',
      'The birth of Jesus is proof that God keeps His promises. May you approach the coming year with renewed confidence in His faithfulness.',
    ],
  },
  {
    id: 'save-his-people',
    title: 'He shall save His people from their sins',
    scripture:
      'And she shall bring forth a son, and thou shalt call his name JESUS: for he shall save his people from their sins.',
    reference: 'Matthew 1:21',
    translation: 'KJV',
    notes: [
      'This Christmas, rejoice in the freedom Christ has purchased for you. Your past does not have to define your future because Jesus came to save.',
      'You don’t have to carry the weight of yesterday. Through Jesus, forgiveness is available and a new beginning is possible. Celebrate the gift of His salvation!',
      'The greatest gift of Christmas is the salvation we have through Jesus. May you live every day conscious of the freedom and new life He has given you.',
    ],
  },
  {
    id: 'good-tidings',
    title: 'Good tidings of great joy',
    scripture:
      'And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord.',
    reference: 'Luke 2:10–11',
    translation: 'KJV',
    notes: [
      'Christmas is good news! May the joy of knowing Jesus fill your heart and overflow into every relationship and responsibility entrusted to you.',
      'The birth of Christ is good news for every person, in every place and in every season. May His joy become your strength today and always.',
      'You have a reason to rejoice because the Saviour has come! May your Christmas be filled with the unshakeable joy that comes from knowing Him.',
    ],
  },
  {
    id: 'saviour-in-a-manger',
    title: 'The Saviour in a manger',
    scripture:
      'And she brought forth her firstborn son, and wrapped him in swaddling clothes, and laid him in a manger; because there was no room for them in the inn.',
    reference: 'Luke 2:7',
    translation: 'KJV',
    notes: [
      'The King of glory entered the world in humility. May His example inspire you to live with a heart that values service, love and humility.',
      'God’s greatest expression of love came in the humblest of forms. This Christmas, may you discover the beauty of a life shaped by Christ.',
      'Never confuse humble beginnings with insignificant destinies. The child in the manger was the Saviour of the world. May you never lose sight of what God can do.',
    ],
  },
  {
    id: 'glory-to-god',
    title: 'Glory to God in the highest',
    scripture:
      'And suddenly there was with the angel a multitude of the heavenly host praising God, and saying, Glory to God in the highest, and on earth peace, good will toward men.',
    reference: 'Luke 2:13–14',
    translation: 'KJV',
    notes: [
      'May your heart be filled with worship this Christmas. The birth of Jesus gives us every reason to glorify God and celebrate His goodness.',
      'The arrival of Jesus announced peace to the world. May His peace guard your heart and mind through every circumstance.',
      'Christmas reminds us that all glory belongs to God. May your life continually become an expression of His goodness and grace.',
    ],
  },
  {
    id: 'exceeding-great-joy',
    title: 'They rejoiced with exceeding great joy',
    scripture:
      'When they saw the star, they rejoiced with exceeding great joy. And when they were come into the house, they saw the young child with Mary his mother, and fell down, and worshipped him: and when they had opened their treasures, they presented unto him gifts; gold, and frankincense and myrrh.',
    reference: 'Matthew 2:10–11',
    translation: 'KJV',
    notes: [
      'May your heart rediscover the wonder of Jesus this Christmas. There is no greater treasure than knowing the One who came to give us life.',
      'Just as the wise men rejoiced when they found Jesus, may your greatest joy always be found in Him.',
      'May this season awaken fresh wonder, gratitude and excitement in your walk with Christ. He is worth celebrating!',
    ],
  },

  /* ── Theme 3. The identity and mission of Christ ── */
  {
    id: 'word-became-flesh',
    title: 'The Word became flesh',
    scripture:
      'In the beginning was the Word, and the Word was with God, and the Word was God. The same was in the beginning with God. All things were made by him; and without him was not any thing made that was made. And the Word was made flesh, and dwelt among us, (and we beheld his glory, the glory as of the only begotten of the Father,) full of grace and truth.',
    reference: 'John 1:1–3, 14',
    translation: 'KJV',
    notes: [
      'The God who created the universe chose to dwell among us. This Christmas, remember that you are loved by a God who desires a relationship with you.',
      'Jesus is God’s Word made flesh, the visible expression of His nature and love. May you grow in the knowledge of Him and reflect His life everywhere you go.',
      'Christmas is the story of heaven reaching out to humanity. May your life continually reflect the wonder of having Christ dwell within you.',
    ],
  },
  {
    id: 'god-so-loved',
    title: 'God so loved the world',
    scripture:
      'For God so loved the world, that he gave his only begotten Son, that whosoever believeth in him should not perish, but have everlasting life. For God sent not his Son into the world to condemn the world; but that the world through him might be saved.',
    reference: 'John 3:16–17',
    translation: 'KJV',
    notes: [
      'You are the recipient of an extraordinary love. This Christmas, remember that God gave His Son because He desires that you have eternal life.',
      'The greatest expression of love was God’s gift of Jesus. May you receive this love afresh and become an expression of it to everyone around you.',
      'Christmas is God’s love in action. May the knowledge of His love give you confidence, security and a heart that loves generously.',
    ],
  },
  {
    id: 'god-sent-forth-his-son',
    title: 'God sent forth His Son',
    scripture:
      'But when the fulness of the time was come, God sent forth his Son, made of a woman, made under the law, To redeem them that were under the law, that we might receive the adoption of sons.',
    reference: 'Galatians 4:4–5',
    translation: 'KJV',
    notes: [
      'God’s timing is perfect, and His promises never fail. As you look ahead, may you find confidence in the God who makes all things beautiful in their time.',
      'Jesus came at the appointed time to redeem us and bring us into God’s family. This Christmas, celebrate the privilege of being a child of God.',
      'You have been brought into God’s family through Christ. May you live with the confidence, identity and inheritance that belong to a child of God.',
    ],
  },
  {
    id: 'before-all-things',
    title: 'Christ is before all things',
    scripture:
      'Who is the image of the invisible God, the firstborn of every creature: For by him were all things created, that are in heaven, and that are in earth, visible and invisible, whether they be thrones, or dominions, or principalities, or powers: all things were created by him, and for him: And he is before all things, and by him all things consist.',
    reference: 'Colossians 1:15–17',
    translation: 'KJV',
    notes: [
      'The One who holds all creation together is more than capable of sustaining you. This Christmas, find confidence in the supremacy and sufficiency of Christ.',
      'Jesus is before all things, and in Him all things consist. May He remain at the centre of your ambitions, relationships and decisions.',
      'Everything finds its meaning and purpose in Christ. May your life become a beautiful expression of His wisdom, power and glory.',
    ],
  },
  {
    id: 'brightness-of-his-glory',
    title: 'The brightness of God’s glory',
    scripture:
      'Who being the brightness of his glory, and the express image of his person, and upholding all things by the word of his power, when he had by himself purged our sins, sat down on the right hand of the Majesty on high…',
    reference: 'Hebrews 1:3',
    translation: 'KJV',
    notes: [
      'In Jesus, we see the very nature and glory of God. May this Christmas deepen your desire to know Him and become more like Him.',
      'Jesus is the exact expression of God’s nature. As you celebrate His birth, may your life increasingly reflect His character and glory.',
      'The Saviour who came into the world is the radiance of God’s glory. May His light illuminate your path and give direction to your future.',
    ],
  },
  {
    id: 'came-to-save-sinners',
    title: 'Christ Jesus came into the world to save sinners',
    scripture:
      'This is a faithful saying, and worthy of all acceptation, that Christ Jesus came into the world to save sinners; of whom I am chief.',
    reference: '1 Timothy 1:15',
    translation: 'KJV',
    notes: [
      'Jesus came for you, and His love is greater than your past. May you walk confidently in the mercy, forgiveness and new life available through Him.',
      'Christmas is a celebration of the Saviour who came to rescue humanity. May gratitude for His mercy continually shape the way you live.',
      'You are never beyond the reach of God’s redeeming love. Celebrate Jesus, the Saviour who came to give humanity a new beginning.',
    ],
  },

  /* ── Theme 4. The light, life and hope He brings ── */
  {
    id: 'light-shines-in-darkness',
    title: 'The Light shines in darkness',
    scripture:
      'In him was life; and the life was the light of men. And the light shineth in darkness; and the darkness comprehended it not.',
    reference: 'John 1:4–5',
    translation: 'KJV',
    notes: [
      'The light of Christ shines brighter than every darkness. May His life illuminate your path and give you clarity, courage and hope.',
      'No darkness can overcome the light of Jesus. This Christmas, be encouraged that His presence brings hope even in life’s most uncertain moments.',
      'Christ has called you into His marvellous light. May you shine brightly and bring His love, truth and goodness into your world.',
    ],
  },
  {
    id: 'light-of-the-world',
    title: 'I am the Light of the world',
    scripture:
      'Then spake Jesus again unto them, saying, I am the light of the world: he that followeth me shall not walk in darkness, but shall have the light of life.',
    reference: 'John 8:12',
    translation: 'KJV',
    notes: [
      'You don’t have to navigate life without direction. Jesus is your light, and as you follow Him, He leads you into the fullness of life.',
      'May the light of Christ guide your choices, illuminate your opportunities and strengthen your walk with God in the coming year.',
      'This Christmas, celebrate the One who brings light to the world. May you never lose sight of the life and direction found in Him.',
    ],
  },
  {
    id: 'rich-became-poor',
    title: 'Though He was rich, yet for your sakes He became poor',
    scripture:
      'For ye know the grace of our Lord Jesus Christ, that, though he was rich, yet for your sakes he became poor, that ye through his poverty might be rich.',
    reference: '2 Corinthians 8:9',
    translation: 'KJV',
    notes: [
      'Jesus gave up everything so that you could receive the riches of His grace. May you continually live conscious of the immeasurable riches you have in Him.',
      'Christmas reminds us of the generosity of God’s heart. May you experience the fullness of His grace and become increasingly generous towards others.',
      'The gift of Christ has made available a life of spiritual abundance. May you discover and enjoy all that God has provided for you in Him.',
    ],
  },
  {
    id: 'spared-not-his-son',
    title: 'He that spared not His own Son',
    scripture:
      'He that spared not his own Son, but delivered him up for us all, how shall he not with him also freely give us all things?',
    reference: 'Romans 8:32',
    translation: 'KJV',
    notes: [
      'If God has given you His Son, you can trust His heart towards you. May this Christmas strengthen your confidence in His goodness and provision.',
      'God’s gift of Jesus is the greatest assurance of His love for you. Whatever you face, remember that you are held by a faithful Father.',
      'Never doubt God’s commitment to your good. Christmas is a reminder of the extraordinary lengths to which His love has gone for you.',
    ],
  },
  {
    id: 'he-is-our-peace',
    title: 'He is our peace',
    scripture:
      'But now in Christ Jesus ye who sometimes were far off are made nigh by the blood of Christ. For he is our peace, who hath made both one, and hath broken down the middle wall of partition between us…',
    reference: 'Ephesians 2:13–14',
    translation: 'KJV',
    notes: [
      'Jesus is your peace, even when life feels uncertain. May His presence quiet every fear and fill your heart with confidence.',
      'Through Christ, we have been brought near to God. This Christmas, celebrate the reconciliation, access and peace that His coming has made possible.',
      'May the peace Christ has made available shape your relationships, strengthen your community and fill your heart throughout this season.',
    ],
  },

  /* ── Theme 5. The gift and the response ── */
  {
    id: 'grace-has-appeared',
    title: 'The grace of God has appeared',
    scripture:
      'For the grace of God that bringeth salvation hath appeared to all men, Teaching us that, denying ungodliness and worldly lusts, we should live soberly, righteously, and godly, in this present world…',
    reference: 'Titus 2:11–12',
    translation: 'KJV',
    notes: [
      'Christmas is the celebration of God’s grace appearing to humanity. May that same grace teach, strengthen and empower you to live a life that honours Christ.',
      'God’s grace does more than save us. It transforms us. May the life of Christ find expression through your character, choices and conduct.',
      'The grace that brought salvation is also the grace that empowers godly living. May you grow in grace and reflect Christ more fully every day.',
    ],
  },
  {
    id: 'god-sent-his-son',
    title: 'God sent His Son',
    scripture:
      'In this was manifested the love of God toward us, because that God sent his only begotten Son into the world, that we might live through him. Herein is love, not that we loved God, but that he loved us, and sent his Son to be the propitiation for our sins.',
    reference: '1 John 4:9–10',
    translation: 'KJV',
    notes: [
      'God’s love is not merely something He says. It is something He demonstrated by sending Jesus. May you always live secure in this unchanging love.',
      'Before you ever reached out to God, He reached out to you through Jesus. May this Christmas remind you of the depth of His love.',
      'You are loved beyond measure. May the love demonstrated through the coming of Jesus inspire you to love God and people wholeheartedly.',
    ],
  },
  {
    id: 'morning-star',
    title: 'The Bright and Morning Star',
    scripture:
      'I Jesus have sent mine angel to testify unto you these things in the churches. I am the root and the offspring of David, and the bright and morning star.',
    reference: 'Revelation 22:16',
    translation: 'KJV',
    notes: [
      'Jesus is the Bright and Morning Star, the hope that never fades. May His light fill your heart with expectation for all that lies ahead.',
      'As you celebrate the birth of Christ, remember that He is the eternal King. May your hope remain firmly anchored in Him through every season.',
      'The story of Jesus does not end in a manger. He is the risen and reigning King. May you live every day with the hope of His eternal kingdom.',
    ],
  },
];

/** The document's Messages A, B and C. */
const NOTE_LETTERS = ['a', 'b', 'c'] as const;

/** One passage with one of its notes, as the WordMessage the shared save and share code takes. */
export function giftFor(passage: ChristmasPassage, note: number): WordMessage {
  return {
    id: `${passage.id}-${NOTE_LETTERS[note]}`,
    title: passage.title,
    scripture: passage.scripture,
    reference: passage.reference,
    translation: passage.translation,
    encouragement: passage.notes[note],
  };
}

/** Every Scripture-and-note combination (75). Marked pure so the standard build can drop it. */
export const christmasGifts: readonly WordMessage[] = /* @__PURE__ */ christmasPassages.flatMap((passage) =>
  passage.notes.map((_, note) => giftFor(passage, note)),
);
