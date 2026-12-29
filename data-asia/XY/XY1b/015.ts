import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "メガカメックスEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Water"],
	stage: "MEGA",
	evolveFrom: { ja: "カメックスEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ハイドロボンバード" },
			damage: 120,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564442,
				tcgplayer: 603148,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564442 },
		},
	],
	rarity: "Double rare",
	dexId: [9],
}

export default card
