import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "ヘイガニ" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "どんな 環境にも 適応する 強い 生命力の 持ち主。 挟んだ 獲物は 離さない。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はさむ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "はたきおとす" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手の手札からオモテを見ないで1枚選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563775,
				tcgplayer: 603736,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563775,
				tcgplayer: 603736,
			},
		},
	],
	rarity: "Common",
	dexId: [341],
}

export default card
