import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "クリムガン" },
	illustrator: "Ryota Murayama",
	category: "Pokemon",
	hp: 110,
	types: ["Dragon"],

	description: { ja: "狭い 洞穴を 走り回り 獲物を 鋭い ツメで 捕獲。 顔の 皮膚は 岩より 硬い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "リベンジ" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、70ダメージを追加。" },
		},
		{
			name: { ja: "ドラゴンクロー" },
			damage: 80,
			cost: ["Fire", "Water", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fairy", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564359,
				tcgplayer: 603341,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564359 },
		},
	],
	rarity: "Rare",
	dexId: [621],
}

export default card
