import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "シャンデラ" },
	illustrator: "Tomokazu Komiya",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "怪しげな 炎で 燃やされた 魂は 行き場を なくし この 世を 永遠に さまよう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ランプラー" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ふきつなせんたく" },
			effect: { ja: "自分の山札を上から2枚見て、どちらか1枚を選び、手札に加える。残りのカードはトラッシュする。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "デッドストック" },
			damage: "10+",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のトラッシュにあるサポートの枚数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562645,
				tcgplayer: 603210,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562645 },
		},
	],
	rarity: "Rare",
	dexId: [609],
}

export default card
