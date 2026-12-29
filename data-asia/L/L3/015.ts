import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "ふしぎな ちからを ひめているが つかった きおくが ないので いつも くびを かしげている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ずっこけヘッド" },
			cost: ["Water"],
			effect: {
				ja: "コインを1回投げオモテなら、相手のポケモン1匹に、30ダメージ。ウラなら、自分のポケモン1匹に、30ダメージ。［ベンチへのダメージは弱点・抵抗力の計算をしない。］",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668800,
				tcgplayer: 608391,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668800 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668800 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668800 },
		},
	],
	rarity: "Common",
	dexId: [54],
}

export default card
