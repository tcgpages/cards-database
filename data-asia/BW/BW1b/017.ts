import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "バチュル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],

	description: { ja: "体の 大きな ポケモンに 取りついて 静電気を 吸い取り 蓄電袋に 電気を ためる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きゅうけつ" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンに与えたダメージぶん、このポケモンのHPを回復する。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569939,
				tcgplayer: 600860,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569939,
				tcgplayer: 600860,
			},
		},
	],
	rarity: "Common",
	dexId: [595],
}

export default card
