import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ナッシー" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 160,
	types: ["Grass"],

	description: { ja: "伸び伸び 育って サイコパワーは いらなくなり 眠れる ドラゴンの 力が 覚醒 したのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマタマ" },

	attacks: [
		{
			name: { ja: "トロピカルシェイク" },
			damage: "20+",
			cost: ["Grass"],
			effect: { ja: "自分のトラッシュにある基本エネルギーのタイプの数×20ダメージ追加。追加できるダメージはタイプ5種類ぶんまで。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598278,
				cardmarket: 469549,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [103],
}

export default card
