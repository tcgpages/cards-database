import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "カイロス" },
	illustrator: "Uninori",
	category: "Pokemon",
	hp: 120,
	types: ["Grass"],

	description: { ja: "ツノで 互いを 格付けする。 太く 立派な ツノを 持つ カイロスほど 異性に 人気。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 60,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 801233 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [127],
}

export default card
