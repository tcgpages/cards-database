import { Card } from "../../../interfaces"
import Set from "../MEM"

const card: Card = {
	set: Set,
	name: { ja: "ミニーブ" },
	illustrator: "Kanami Ogata",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "栄養を オイルにして 頭の 実に 蓄える。 飲まず食わずでも １週間は へっちゃら。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しるをとばす" },
			damage: 20,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709146 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [928],
}

export default card
