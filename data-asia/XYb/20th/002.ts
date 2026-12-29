import { Card } from "../../../interfaces"
import Set from "../20th"

const card: Card = {
	set: Set,
	name: { ja: "メガフシギバナEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 230,
	types: ["Grass"],
	stage: "MEGA",
	evolveFrom: { ja: "フシギバナEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ブルームバスター" },
			damage: 130,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のベンチポケモン全員にも、それぞれ30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563033,
				tcgplayer: 605266,
			},
		},
	],
	rarity: "None",
	dexId: [3],
}

export default card
