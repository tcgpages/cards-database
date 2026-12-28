import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "エモンガ" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "ほほの 電気袋で 作った 電気を 膜の 内側に ためて 滑空しながら 電気を 放つ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびはねる" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604707,
				cardmarket: 569369,
			},
		},
	],
	rarity: "None",
	dexId: [587],
}

export default card
