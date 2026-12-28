import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "デスカーン" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 100,
	types: ["Psychic"],

	description: { ja: "近づいた 人間を 飲み込んで ミイラに してしまうという ウワサ。 金塊を 好んで 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "デスマス" },

	attacks: [
		{
			name: { ja: "なげすて" },
			damage: "40×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の手札から「ポケモンのどうぐ」を好きなだけトラッシュし、トラッシュしたカードの枚数×40ダメージ。" },
		},
		{
			name: { ja: "とじこめる" },
			damage: 40,
			cost: ["Psychic", "Psychic"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンは、にげられない。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569271,
				tcgplayer: 601367,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [563],
}

export default card
