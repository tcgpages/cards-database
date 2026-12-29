import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "メガボスゴドラEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 240,
	types: ["Metal"],
	stage: "MEGA",
	evolveFrom: { ja: "ボスゴドラEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "メガトンスラム" },
			damage: "120+",
			cost: ["Metal", "Metal", "Colorless", "Colorless"],
			effect: {
				ja: "のぞむなら、コインを1回投げてよい。オモテなら、120ダメージを追加。ウラなら、自分のベンチポケモン全員にも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］",
			},
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563880 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 563880,
				tcgplayer: 603645,
			},
		},
	],
	rarity: "Double rare",
	dexId: [306],
}

export default card
