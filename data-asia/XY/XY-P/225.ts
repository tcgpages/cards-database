import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Fire"],
	stage: "BREAK",
	evolveFrom: { ja: "ホウオウ" },

	attacks: [
		{
			name: { ja: "シャイニングフレイム" },
			damage: 160,
			cost: ["Fire", "Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「シャイニングフレイム」が使えない。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602129,
				cardmarket: 553838,
			},
		},
	],
	rarity: "Promo",
	dexId: [250],
}

export default card
