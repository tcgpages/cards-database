import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ウインディBREAK" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Fire"],
	stage: "BREAK",
	evolveFrom: { ja: "ウインディ" },

	attacks: [
		{
			name: { ja: "ターボフレイム" },
			damage: 80,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを2枚選び、ベンチポケモン1匹につける。" },
		},
	],

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 602171,
				cardmarket: 554048,
			},
		},
	],
	rarity: "Promo",
	dexId: [59],
}

export default card
