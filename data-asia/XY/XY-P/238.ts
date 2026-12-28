import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ファイアローBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 170,
	types: ["Fire"],
	stage: "BREAK",
	evolveFrom: { ja: "ファイアロー" },

	attacks: [
		{
			name: { ja: "フレアドライブ" },
			damage: 150,
			cost: ["Fire", "Fire"],
			effect: { ja: "このポケモンについている炎エネルギーをすべてトラッシュする。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602142,
				cardmarket: 553903,
			},
		},
	],
	rarity: "Promo",
	dexId: [663],
}

export default card
