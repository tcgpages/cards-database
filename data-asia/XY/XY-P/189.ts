import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "オーベムBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],
	stage: "BREAK",
	evolveFrom: { ja: "オーベム" },

	attacks: [
		{
			name: { ja: "コスモサークル" },
			damage: 100,
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "自分の場のポケモンについている超エネルギーを好きなだけ選び、自分のポケモンに好きなようにつけ替える。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602093,
				cardmarket: 553653,
			},
		},
	],
	rarity: "Promo",
	dexId: [606],
}

export default card
