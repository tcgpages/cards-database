import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ナッシー" },
	illustrator: "yuu",
	category: "Pokemon",
	hp: 150,
	types: ["Grass"],

	description: { ja: "伸び伸び 育って サイコパワーは いらなくなり 眠れる ドラゴンの 力が 覚醒 したのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "スケールアップ" },
			effect: { ja: "このポケモンに草エネルギーが6個以上ついているなら、このポケモンは最大HPが「＋250」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 150,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「50」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["30th-anniversary"],
			thirdParty: { tcgplayer: 735428 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
	dexId: [103],
}

export default card
