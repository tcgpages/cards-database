import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "カイリュー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 150,
	types: ["Dragon"],

	description: { ja: "広い 海の どこかに 住処が あると 言われている。 難破した 船を 陸まで 導いてくれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "まんたんのかぜ" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。自分のポケモンを1匹選び、HPをすべて回復する。" },
		},
	],

	attacks: [
		{
			name: { ja: "マッハプレス" },
			damage: 80,
			cost: ["Grass", "Lightning", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563651,
				tcgplayer: 603818,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563651,
				tcgplayer: 603818,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [149],
}

export default card
