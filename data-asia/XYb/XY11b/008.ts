import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "メガヤンマBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],
	stage: "BREAK",
	evolveFrom: { ja: "メガヤンマ" },

	attacks: [
		{
			name: { ja: "ペネトレイト" },
			damage: 100,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザのダメージは、弱点・抵抗力と、相手のバトルポケモンにかかっている効果の計算をしない。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562567,
				tcgplayer: 603319,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 562567,
				tcgplayer: 603319,
			},
		},
	],
	rarity: "Double rare",
	dexId: [469],
}

export default card
