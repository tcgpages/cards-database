import { Card } from "../../../interfaces"
import Set from "../SMP1"

const card: Card = {
	set: Set,
	name: { ja: "イワンコ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "よく なつくので 初心者に お勧めのポケモンと いわれるが 育つと 気性は 荒くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "いわおとし" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 565129 },
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [744],
}

export default card
