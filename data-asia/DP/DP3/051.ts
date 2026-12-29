import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ライコウ" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "カミナリと ともに おちてきたと いわれている。せなかの あまぐもから カミナリを うちだすことが できる。" },
	stage: "Basic",
	level: 42,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "じんらい" },
			effect: {
				ja: "自分の番に1回、手札から雷エネルギーを出して、このポケモンにつけたとき、使える。相手のベンチポケモン1匹に、ダメージカウンターを1個のせる。ワザの効果によってエネルギーをつけたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "サンダークライム" },
			damage: "50+",
			cost: ["Lightning", "Lightning", "Lightning"],
			effect: {
				ja: "自分の山札のカードを上から3枚トラッシュし、その中の雷エネルギーの枚数×10ダメージを追加。その後、自分のトラッシュから、その雷エネルギーをすべて選び、自分のポケモン1匹につける。",
			},
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698819,
				tcgplayer: 605959,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 698819 },
		},
	],
	rarity: "Holo Rare",
	dexId: [243],
}

export default card
