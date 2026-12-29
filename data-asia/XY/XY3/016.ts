import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ニョロゾ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "陸でも 水中でも 暮らせる。 地上では いつも 汗をかき 皮膚を ぬめぬめ させている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ニョロモ" },

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "とどめをさす" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与えるとき、すでに相手のバトルポケモンにダメカンがのっているなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564071,
				tcgplayer: 603516,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564071 },
		},
	],
	rarity: "Common",
	dexId: [61],
}

export default card
