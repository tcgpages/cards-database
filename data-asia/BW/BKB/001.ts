import { Card } from "../../../interfaces"
import Set from "../BKB"

const card: Card = {
	set: Set,
	name: { ja: "ゼニガメ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "甲羅に 閉じこもり 身を守る。 相手の すきを 見逃さず 水を 吹き出して 反撃する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604953,
				cardmarket: 568013,
			},
		},
	],
	rarity: "None",
	dexId: [7],
}

export default card
