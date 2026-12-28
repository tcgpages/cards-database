import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "エビワラー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "うでを ねじりながら くりだす パンチは コンクリートも ふんさい。 ３ぷん たたかうと ひとやすみする。" },
	stage: "Basic",
	level: 27,

	attacks: [
		{
			name: { ja: "カウンターパンチ" },
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、自分にワザのダメージを与えたポケモンに、ダメージカウンターを4個のせる（この効果は、自分のHPがなくなってもはたらく）。" },
		},
		{
			name: { ja: "こんじょうづき" },
			damage: 30,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "自分の進化前に「バルキー」のカードがあるなら、このワザのダメージは「60」になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698400,
				tcgplayer: 606970,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698400,
				tcgplayer: 606970,
			},
		},
	],
	rarity: "Common",
	dexId: [107],
}

export default card
