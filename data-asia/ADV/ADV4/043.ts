import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "ヨマワル" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のろう" },
			cost: ["Psychic"],
			effect: { ja: "相手にダメージカウンターを1個のせる。" },
		},
		{
			name: { ja: "ナイトヘッド" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784245,
				tcgplayer: 612828,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784245,
				tcgplayer: 612828,
			},
		},
	],
	rarity: "Common",
	dexId: [355],
}

export default card
