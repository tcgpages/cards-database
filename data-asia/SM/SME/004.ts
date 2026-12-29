import { Card } from "../../../interfaces"
import Set from "../SME"

const card: Card = {
	set: Set,
	name: { ja: "コスモウム" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "死んだように まったく 動かないが 触れると ほのかに 温かい。 大昔は 星の繭と 呼ばれた。" },
	stage: "Stage1",
	evolveFrom: { ja: "コスモッグ" },

	attacks: [
		{
			name: { ja: "テレポート" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565075 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [790],
}

export default card
