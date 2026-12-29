import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "チョボマキ" },
	illustrator: "USGMEN",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "敵に 襲われると 殻の 蓋を  がっちり 閉めて 身を 守る。  ただし カブルモには 開けられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふいをつく" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735175 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [616],
}

export default card
