import { Card } from "../../../interfaces"
import Set from "../HS+"

const card: Card = {
	set: Set,
	name: { ja: "フタチマル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "身につけた ホタチさばきの 技は フタチマルに よって 違う。 ホタチの 手入れは 欠かさない。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミジュマル" },

	attacks: [
		{
			name: { ja: "みずでっぽう" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "シェルブレード" },
			damage: "40+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 569869 },
		},
	],
	rarity: "None",
	dexId: [502],
}

export default card
