import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "タブンネ" },
	illustrator: "Minahamu",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "優れた 聴覚を 持っている。 2キロ先で 転がった 小石の 音も 聴き取ることが できる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "まねきよせる" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュからサポートを1枚選び、相手に見せて、手札に加える。" },
		},
		{
			name: { ja: "しねんのずつき" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801349,
				tcgplayer: 630260,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [531],
}

export default card
