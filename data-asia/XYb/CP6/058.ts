import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "カイリキーBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Fighting"],
	stage: "BREAK",
	evolveFrom: { ja: "カイリキー" },

	attacks: [
		{
			name: { ja: "ブーメランラリアット" },
			damage: 100,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "次の自分の番、このポケモンが使うワザの、相手のバトルポケモンへのダメージは「+100」される。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562514,
				tcgplayer: 606117,
			},
		},
	],
	rarity: "Double rare",
	dexId: [68],
}

export default card
