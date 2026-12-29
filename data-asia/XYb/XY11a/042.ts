import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "ゼルネアスBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Fairy"],
	stage: "BREAK",
	evolveFrom: { ja: "ゼルネアス" },

	attacks: [
		{
			name: { ja: "ライフストリーム" },
			damage: "20×",
			cost: ["Fairy", "Fairy"],
			effect: { ja: "自分の場のポケモンについているエネルギーの合計×20ダメージ。" },
		},
	],

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562660,
				tcgplayer: 603263,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562660 },
		},
	],
	rarity: "Double rare",
	dexId: [716],
}

export default card
