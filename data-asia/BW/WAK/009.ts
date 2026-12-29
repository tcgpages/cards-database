import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "クイタラン" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "しっぽから 取りこんだ 空気を 炎に変えて ベロのように 使い アイアントを 溶かして 食べるぞ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひをふく" },
			damage: "10+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 30,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604745,
				cardmarket: 567911,
			},
		},
	],
	rarity: "None",
	dexId: [631],
}

export default card
