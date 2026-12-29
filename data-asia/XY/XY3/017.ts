import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ニョロボン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "強靭な 筋肉を 持つ。 太平洋を 休むことなく 泳ぎ続けることが できるのだ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニョロゾ" },

	attacks: [
		{
			name: { ja: "つきとおす" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモンを1匹選び、そのポケモンにも30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
		{
			name: { ja: "じごくぐるま" },
			damage: 130,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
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
				cardmarket: 564072,
				tcgplayer: 603517,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564072 },
		},
	],
	rarity: "Rare",
	dexId: [62],
}

export default card
