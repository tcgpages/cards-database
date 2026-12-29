import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヒポポタス" },
	illustrator: "HYOGONOSUKE",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "砂で 体を 覆うことで ばい菌から 身を 守る。 砂漠の 砂の 中を 移動。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801309,
				tcgplayer: 630220,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [449],
}

export default card
