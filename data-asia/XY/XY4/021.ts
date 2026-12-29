import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "ブルンゲル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],

	description: { ja: "体の ほとんどが 海水。 海底には ブルンゲルが 沈めた 船で できた 城が あるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "プルリル" },

	attacks: [
		{
			name: { ja: "おせっかい" },
			cost: ["Water"],
			effect: { ja: "相手のトラッシュからエネルギーを3枚選び、相手のポケモンに好きなようにつける。" },
		},
		{
			name: { ja: "からまるしぶき" },
			damage: "50+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563979,
				tcgplayer: 603588,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563979 },
		},
	],
	rarity: "Uncommon",
	dexId: [593],
}

export default card
