import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "クヌギダマ" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "きの かわを かさねあわせて カラを ぶあつくするのが だいすき。 おもくなっても きにしない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きあいだめ" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使う「ふいをつく」のダメージは「80」になる。" },
		},
		{
			name: { ja: "ふいをつく" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669003,
				tcgplayer: 608800,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669003 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669003,
				tcgplayer: 608881,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669003 },
		},
	],
	rarity: "Common",
	dexId: [204],
}

export default card
