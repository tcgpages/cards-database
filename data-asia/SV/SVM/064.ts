import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "リオル" },
	illustrator: "Tika Matsuno",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "喜びや 怒りと いった 感情を 波の形 として 見分ける 不思議な力を 持つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801307,
				tcgplayer: 630218,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [447],
}

export default card
