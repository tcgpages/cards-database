import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "カエンジシBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],
	stage: "BREAK",
	evolveFrom: { ja: "カエンジシ" },

	attacks: [
		{
			name: { ja: "カイザータックル" },
			damage: 180,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンにも50ダメージ。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562628,
				tcgplayer: 603243,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562628 },
		},
	],
	rarity: "Double rare",
	dexId: [668],
}

export default card
