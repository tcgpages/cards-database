import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガプテラEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "MEGA",
	evolveFrom: { ja: "プテラEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ロックドリルダイブ" },
			damage: 110,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "おたがいのベンチポケモン全員にも、それぞれ10ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602087,
				cardmarket: 553623,
			},
		},
	],
	rarity: "Promo",
	dexId: [142],
}

export default card
