import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "チョボマキ" },
	illustrator: "Megumi Mizutani",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "敵に 襲われると 殻の 蓋を がっちり 閉めて 身を 守る。 ただし カブルモには 開けられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しるをとばす" },
			damage: 10,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570277 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [616],
}

export default card
