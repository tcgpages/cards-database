import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "svlt",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "全身が 筋肉になっており 子供ほどの 大きさしかないのに 大人 １００人を 投げ飛ばせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なぐる" },
			damage: 10,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735202 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [66],
}

export default card
