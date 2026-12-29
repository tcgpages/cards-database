import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "ゴースト" },
	illustrator: "Takashi Yamaguchi",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ゴース" },

	attacks: [
		{
			name: { ja: "そっとのせる" },
			cost: ["Psychic"],
			effect: { ja: "相手のポケモン1匹に、ダメカンを2個のせる。" },
		},
		{
			name: { ja: "ねむけどく" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくとねむりにする。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 668948,
				tcgplayer: 608633,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [93],
}

export default card
