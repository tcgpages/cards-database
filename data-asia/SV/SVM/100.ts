import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "カクレオン" },
	illustrator: "0313",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "身体の 色を 変えて 景色に  溶け込む。 長く かまわないでいると  スネて 姿を 見せなくなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ステルスアタック" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801343,
				tcgplayer: 630254,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [352],
}

export default card
