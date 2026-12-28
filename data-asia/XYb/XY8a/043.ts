import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "フラージェスBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Fairy"],
	stage: "BREAK",
	evolveFrom: { ja: "フラージェス" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "フラワーブリーズ" },
			effect: { ja: "自分のバトルポケモンのHPを「30」回復し、特殊状態も1つ回復する。この特性は、自分の番に1回使える。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563361,
				tcgplayer: 604009,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563361,
				tcgplayer: 604009,
			},
		},
	],
	rarity: "Double rare",
	dexId: [671],
}

export default card
