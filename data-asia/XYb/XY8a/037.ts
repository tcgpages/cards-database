import { Card } from "../../../interfaces"
import Set from "../XY8a"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアークBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 140,
	types: ["Darkness"],
	stage: "BREAK",
	evolveFrom: { ja: "ゾロアーク" },

	attacks: [
		{
			name: { ja: "イカサマ" },
			cost: ["Darkness"],
			effect: { ja: "相手のバトルポケモンが持っているワザを1つ選び、このワザとして使う。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563355,
				tcgplayer: 604058,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563355 },
		},
	],
	rarity: "Double rare",
	dexId: [571],
}

export default card
