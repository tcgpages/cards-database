import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "左右の 耳を 丸めているときは 体や 心の 不調が 原因なので ケアが 必要。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "けとばす" },
			damage: 20,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801345,
				tcgplayer: 630256,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [427],
}

export default card
