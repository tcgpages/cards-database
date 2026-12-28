import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ミミロップ" },
	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "まわりの 様子を つねに 気にして 危険が およぶと 破壊力 抜群の キックを おみまいする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミミロル" },

	attacks: [
		{
			name: { ja: "うしろげり" },
			damage: 90,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801346,
				tcgplayer: 630257,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [428],
}

export default card
