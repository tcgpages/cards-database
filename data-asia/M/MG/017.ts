import { Card } from "../../../interfaces"
import Set from "../MG"

const card: Card = {
	set: Set,
	name: { ja: "ヤブクロン" },
	illustrator: "OKUBO",
	category: "Pokemon",
	hp: 70,
	types: ["Darkness"],

	description: { ja: "不衛生な 場所を 好む。 ゲップのように 吐き出す ガスを 吸い込むと １週間 寝込む。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "よだれ" },
			damage: 10,
			cost: ["Darkness"],
		},
		{
			name: { ja: "ヘドロばくだん" },
			damage: 20,
			cost: ["Darkness", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 732905 },
		},
	],
	regulationMark: "I",
	rarity: "None",
	dexId: [568],
}

export default card
