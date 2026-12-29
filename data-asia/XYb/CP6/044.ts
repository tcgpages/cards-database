import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ニドキングBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 180,
	types: ["Psychic"],
	stage: "BREAK",
	evolveFrom: { ja: "ニドキング" },

	attacks: [
		{
			name: { ja: "どくどくドリル" },
			damage: 120,
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。ポケモンチェックのとき、このどくでのせるダメカンの数は2個になる。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562500,
				tcgplayer: 606133,
			},
		},
	],
	rarity: "Double rare",
	dexId: [34],
}

export default card
