import type { WordMessage } from '../types/word';

/**
 * Christmas word library: the only library the Christmas edition ships
 * (VITE_SANTA_EXPERIENCE=true, see src/experience.ts).
 *
 * The same rules apply as in words.ts. `scripture` is quoted word for word
 * from the stated `translation` (checked against BibleGateway's current
 * editions: NIV 2011, ESV text edition 2025, NLT 2015, CSB 2017, NASB 2020,
 * NKJV 1982, KJV), with the same conventions: small-caps LORD written in
 * capitals; quotation marks belonging to a speech that continues beyond the
 * quoted verses left out; curly apostrophes and quotation marks. Never edit
 * the wording of a `scripture` string by hand.
 *
 * Entries marked "reused" copy scripture, reference and translation exactly
 * from words.ts; their titles and encouragements are new.
 *
 * `encouragement` is original writing, not Scripture, and should be reviewed
 * by church leadership before launch.
 *
 * Because Scripture is a large share of this library's text, translations are
 * mixed to keep each one inside its publisher's free-use limits. README.md
 * ("Christmas edition") has the figures: re-check them after any change.
 */
export const christmasWords: WordMessage[] = [
  /* ── The Christmas story: prophecy and nativity ── */
  {
    id: 'unto-us',
    title: 'UNTO US.',
    scripture:
      'For unto us a child is born, unto us a son is given: and the government shall be upon his shoulder: and his name shall be called Wonderful, Counsellor, The mighty God, The everlasting Father, The Prince of Peace.',
    reference: 'Isaiah 9:6',
    translation: 'KJV',
    encouragement:
      'Centuries before Bethlehem, Isaiah gave this child four names. At Christmas the promise arrived in person — a Son given to us, not earned by us.',
  },
  {
    id: 'not-too-small',
    title: 'NOT TOO SMALL.',
    scripture:
      'Bethlehem Ephrathah, you are small among the clans of Judah; one will come from you to be ruler over Israel for me. His origin is from antiquity, from ancient times.',
    reference: 'Micah 5:2',
    translation: 'CSB',
    encouragement:
      'Bethlehem was easy to overlook, yet God chose it as the birthplace of His King. Small, in God’s hands, has never meant unimportant.',
  },
  {
    id: 'god-with-us',
    title: 'GOD WITH US.',
    scripture:
      'Behold, a virgin shall be with child, and shall bring forth a son, and they shall call his name Emmanuel, which being interpreted is, God with us.',
    reference: 'Matthew 1:23',
    translation: 'KJV',
    encouragement:
      'The name says it all. At Christmas, God didn’t send help from a distance — He came to be with us, in person.',
  },
  {
    id: 'nothing-impossible',
    title: 'NOTHING IMPOSSIBLE.',
    scripture: 'For nothing will be impossible with God.',
    reference: 'Luke 1:37',
    translation: 'ESV',
    encouragement:
      'Gabriel said this to Mary when she wondered how any of it could happen. Whatever looks impossible to you, bring it to God — nothing is beyond Him.',
  },
  {
    id: 'good-news-great-joy',
    title: 'GOOD NEWS.',
    scripture:
      'And the angel said unto them, Fear not: for, behold, I bring you good tidings of great joy, which shall be to all people. For unto you is born this day in the city of David a Saviour, which is Christ the Lord.',
    reference: 'Luke 2:10–11',
    translation: 'KJV',
    encouragement:
      'The first to hear were shepherds on the night shift — ordinary people, far from the spotlight. The news was for all people, and that includes you.',
  },
  {
    id: 'peace-on-earth',
    title: 'PEACE ON EARTH.',
    scripture: 'Glory to God in the highest, and on earth peace, good will toward men.',
    reference: 'Luke 2:14',
    translation: 'KJV',
    encouragement:
      'The night Jesus was born, heaven couldn’t keep quiet. The peace the angels sang about came to earth with Him — and it’s still His to give.',
  },
  {
    id: 'worth-the-journey',
    title: 'WORTH THE JOURNEY.',
    scripture:
      'When they saw the star, they were overwhelmed with joy. Entering the house, they saw the child with Mary his mother, and falling to their knees, they worshiped him. Then they opened their treasures and presented him with gifts: gold, frankincense, and myrrh.',
    reference: 'Matthew 2:10–11',
    translation: 'CSB',
    encouragement:
      'The wise men came a long way, and when they found Jesus, joy overwhelmed them and they knelt to worship. Wherever you’re coming from this Christmas, He is worth the journey.',
  },

  /* ── Jesus: the reason for the season, and why He came ── */
  {
    id: 'the-word-came-close',
    title: 'THE WORD CAME CLOSE.',
    scripture:
      'And the Word became flesh and dwelt among us, and we have seen his glory, glory as of the only Son from the Father, full of grace and truth.',
    reference: 'John 1:14',
    translation: 'ESV',
    encouragement:
      'God didn’t love the world from a distance. At Christmas His Word became a person — close enough to see, full of grace and truth.',
  },
  {
    // Reused from words.ts ('so-loved')
    id: 'the-greatest-gift',
    title: 'THE GREATEST GIFT.',
    scripture:
      'For God so loved the world that he gave his one and only Son, that whoever believes in him shall not perish but have eternal life.',
    reference: 'John 3:16',
    translation: 'NIV',
    encouragement:
      'The first Christmas gift wasn’t wrapped in paper. God gave His Son for the whole world — and “whoever” includes you.',
  },
  {
    id: 'right-on-time',
    title: 'RIGHT ON TIME.',
    scripture:
      'But when the right time came, God sent his Son, born of a woman, subject to the law. God sent him to buy freedom for us who were slaves to the law, so that he could adopt us as his very own children.',
    reference: 'Galatians 4:4–5',
    translation: 'NLT',
    encouragement:
      'Jesus was born at the moment God chose, for a reason: to set us free and bring us into His family. Christmas means you can belong to God as His own child.',
  },
  {
    id: 'his-name-is-jesus',
    title: 'HIS NAME IS JESUS.',
    scripture:
      'She will bear a son, and you shall call his name Jesus, for he will save his people from their sins.',
    reference: 'Matthew 1:21',
    translation: 'ESV',
    encouragement:
      'His name was chosen before He was born, and it tells you why He came. Christmas isn’t only a birthday — it’s the start of a rescue.',
  },
  {
    id: 'grace-has-appeared',
    title: 'GRACE HAS APPEARED.',
    scripture: 'For the grace of God has appeared that offers salvation to all people.',
    reference: 'Titus 2:11',
    translation: 'NIV',
    encouragement:
      'At Christmas, God’s grace stopped being an idea and showed up as a baby in Bethlehem. The salvation He offers is for all people — and that means you too.',
  },
  {
    id: 'beyond-words',
    title: 'BEYOND WORDS.',
    scripture: 'Thank God for this gift too wonderful for words!',
    reference: '2 Corinthians 9:15',
    translation: 'NLT',
    encouragement:
      'Some gifts leave you lost for words. At Christmas we remember the gift of Jesus — and if all you can say is thank you, start there.',
  },
  {
    id: 'a-great-light',
    title: 'A GREAT LIGHT.',
    scripture:
      'The people who walked in darkness have seen a great light; those who dwelt in a land of deep darkness, on them has light shone.',
    reference: 'Isaiah 9:2',
    translation: 'ESV',
    encouragement:
      'Isaiah saw it coming long before Bethlehem: light breaking into the darkest places. If this Christmas feels more dark than bright, the light came for exactly that.',
  },

  /* ── The Christmas spirit: joy, peace, giving, love, thanks ── */
  {
    // Reused from words.ts ('abound-in-hope')
    id: 'joy-and-peace',
    title: 'JOY AND PEACE.',
    scripture:
      'Now may the God of hope fill you with all joy and peace in believing, so that you will abound in hope by the power of the Holy Spirit.',
    reference: 'Romans 15:13',
    translation: 'NASB',
    encouragement:
      'The angels announced joy and peace at Christmas. Paul prays you’ll be filled with both until hope overflows — by the Holy Spirit’s power, not your own effort.',
  },
  {
    // Reused from words.ts ('not-as-the-world-gives')
    id: 'a-gift-of-peace',
    title: 'A GIFT OF PEACE.',
    scripture:
      'Peace I leave with you, My peace I give to you; not as the world gives do I give to you. Let not your heart be troubled, neither let it be afraid.',
    reference: 'John 14:27',
    translation: 'NKJV',
    encouragement:
      'Some Christmas peace lasts about as long as the wrapping paper. Jesus gives His own peace — the kind that can steady a troubled heart.',
  },
  {
    id: 'every-good-gift',
    title: 'EVERY GOOD GIFT.',
    scripture:
      'Every good gift and every perfect gift is from above, and comes down from the Father of lights, with whom there is no variation or shadow of turning.',
    reference: 'James 1:17',
    translation: 'NKJV',
    encouragement:
      'Look past the lights and the presents to the Giver behind them. Every good gift in your life comes from the Father of lights — and He doesn’t change.',
  },
  {
    // Reused from words.ts ('cheerful-giver')
    id: 'give-gladly',
    title: 'GIVE GLADLY.',
    scripture:
      'Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.',
    reference: '2 Corinthians 9:7',
    translation: 'NIV',
    encouragement:
      'Christmas giving can turn into pressure: the right present, the right price. God looks past the price tag to the heart — and He loves a giver who gives gladly.',
  },
  {
    // Reused from words.ts ('as-i-have-loved-you')
    id: 'love-like-him',
    title: 'LOVE LIKE HIM.',
    scripture:
      'A new command I give you: Love one another. As I have loved you, so you must love one another. By this everyone will know that you are my disciples, if you love one another.',
    reference: 'John 13:34–35',
    translation: 'NIV',
    encouragement:
      'Jesus came at Christmas to show us what love looks like up close. Now He asks us to love each other the same way — that’s how people will know we’re His.',
  },
  {
    // Reused from words.ts ('his-mercy-endures')
    id: 'give-thanks',
    title: 'GIVE THANKS.',
    scripture: 'O give thanks unto the LORD; for he is good: for his mercy endureth for ever.',
    reference: 'Psalm 136:1',
    translation: 'KJV',
    encouragement:
      'Before the presents are opened, start with thanks. The goodness behind Christmas isn’t seasonal: God’s mercy endures long after the decorations come down.',
  },
];
