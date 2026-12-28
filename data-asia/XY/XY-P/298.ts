import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガサチコEX" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 240,
	types: ["Fairy"],
	stage: "MEGA",
	evolveFrom: { ja: "小林幸子EX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ギャラクシーボイス" },
			damage: "10×",
			cost: ["Fairy", "Fairy", "Fairy", "Fairy"],
			effect: { ja: "途切れるまで「あー♪」と声を出し続け、その秒数×10ダメージ。（声を出している間、相手がその秒数を数える。正確に！）" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602202,
				cardmarket: 552589,
			},
		},
	],
	rarity: "Promo",
}

export default card
