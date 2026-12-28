import { Card } from "../../../interfaces"
import Set from "../DP1b"

const card: Card = {
	set: Set,
	name: { ja: "ワンリキー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "ゴローンを なんども あげおろしして ぜんしんの きんにくを きたえる。あらゆる かくとうぎを つかう。" },
	stage: "Basic",
	level: 20,

	attacks: [
		{
			name: { ja: "けたぐり" },
			damage: 20,
			cost: ["Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [66],
}

export default card
