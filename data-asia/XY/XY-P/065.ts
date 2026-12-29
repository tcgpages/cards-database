import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ルチャブル" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "体格は 小柄だが カイリキーや ハリテヤマなど 大きな ポケモンと 互角に 戦う テクニシャン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "くうちゅうさっぽう" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601970,
				cardmarket: 553039,
			},
		},
	],
	rarity: "Promo",
	dexId: [701],
}

export default card
