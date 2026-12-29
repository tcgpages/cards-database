import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ヒトツキ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "剣の 柄を 握った 人の 腕に 青い 布を 巻きつけて 倒れるまで 命を 吸い取る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きんぞくおん" },
			cost: ["Metal"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563884,
				tcgplayer: 603672,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563884,
				tcgplayer: 603672,
			},
		},
	],
	rarity: "Common",
	dexId: [679],
}

export default card
