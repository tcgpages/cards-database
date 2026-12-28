import { Card } from "../../../interfaces"
import Set from "../DP1a"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "まるめた みみを いきおいよく のばして あいてに たたきつける。おとなでも とびあがるほど いたい。" },
	stage: "Basic",
	level: 11,

	attacks: [
		{
			name: { ja: "はねる" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "とびげり" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
		},
		{ type: "normal" },
	],
	rarity: "Common",
	dexId: [427],
}

export default card
