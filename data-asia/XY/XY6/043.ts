import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "カイリュー" },
	illustrator: "hatachu",
	category: "Pokemon",
	hp: 160,
	types: ["Dragon"],

	description: { ja: "広い 海の どこかに 住処が あると 言われている。 難破した 船を 陸まで 導いてくれる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハクリュー" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ（デルタ）プラス" },
			effect: { ja: "このポケモンが、ワザのダメージで相手のポケモンをきぜつさせたなら、サイドを1枚多くとる。" },
		},
	],

	attacks: [
		{
			name: { ja: "かぜをまとう" },
			cost: ["Lightning"],
			effect: { ja: "自分の手札から基本エネルギーを2枚まで選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ヘビーインパクト" },
			damage: 150,
			cost: ["Grass", "Grass", "Grass", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563652,
				tcgplayer: 603819,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563652 },
		},
	],
	rarity: "Rare",
	dexId: [149],
}

export default card
