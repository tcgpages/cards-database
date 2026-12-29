import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "デデンネ" },
	illustrator: "Shibuzoh.",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "上の ヒゲは 辺りを 探る センサーで 下に 生えた ヒゲは 電気を 放つ 器官 なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "マッドパーティ" },
			damage: "20×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにある、ワザ「マッドパーティ」を持つポケモンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570306 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [702],
}

export default card
