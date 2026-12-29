import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "ラルトス" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 40,
	types: ["Psychic"],

	description: { ja: "赤いツノで 人や ポケモンの 温かな 気持ちを キャッチすると 全身が ほのかに 熱くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "みつめる" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "はたく" },
			damage: 20,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567606,
				tcgplayer: 602856,
			},
		},
	],
	rarity: "Common",
	dexId: [280],
}

export default card
