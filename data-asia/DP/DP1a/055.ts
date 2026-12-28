import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ソーナンス" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "くろい しっぽを ひっしになって かくすのは しっぽに ひみつがある しょうこだと かんぐられている。" },
	stage: "Basic",
	level: 25,

	attacks: [
		{
			name: { ja: "おかえし" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分のダメージカウンターをすべてとり、相手にのせる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Rare",
	dexId: [202],
}

export default card
