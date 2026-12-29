import { Card } from "../../../interfaces"
import Set from "../SML"

const card: Card = {
	set: Set,
	name: { ja: "トランセル" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "カラの中は ドロドロの 液体。 進化に 備えて 体中の 細胞を 作りなおしている。" },
	stage: "Stage1",
	evolveFrom: { ja: "キャタピー" },

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 30,
			cost: ["Grass", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 564696 },
		},
	],
	regulationMark: "C",
	rarity: "None",
	dexId: [11],
}

export default card
