import { Card } from "../../../interfaces"
import Set from "../MMB-S"

const card: Card = {
	set: Set,
	name: { ja: "パールル" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "頑丈な 殻に 守られて 一生の うちに １個だけ 見事な 真珠を 作る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "カラまもり" },
			cost: ["Water"],
			effect: { ja: "次の相手の番、このポケモンは「50」以下のワザのダメージを受けない。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 792315,
				tcgplayer: 606482,
			},
		},
	],
	rarity: "None",
	dexId: [366],
}

export default card
