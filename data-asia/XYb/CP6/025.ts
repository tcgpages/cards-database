import { Card } from "../../../interfaces"
import Set from "../CP6"

const card: Card = {
	set: Set,
	name: { ja: "ニョロボン" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 140,
	types: ["Water"],

	description: { ja: "泳ぎが 得意で クロールや バタフライが できる。 オリンピックの 選手も かなわないほど 速い。" },
	stage: "Stage2",
	evolveFrom: { ja: "ニョロゾ" },
	level: 48,

	attacks: [
		{
			name: { ja: "とびだしパンチ" },
			damage: "50+",
			cost: ["Water"],
			effect: { ja: "この番、このポケモンがベンチからバトル場に出ていたなら、50ダメージを追加。" },
		},
		{
			name: { ja: "うずしお" },
			damage: 80,
			cost: ["Water", "Water", "Water"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562481,
				tcgplayer: 606149,
			},
		},
	],
	rarity: "Rare",
	dexId: [62],
}

export default card
