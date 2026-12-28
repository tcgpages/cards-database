import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "POKÉMON with YOUワゴンは東北のみんなに笑顔をとどけるとっても楽しい車だよ！" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ともだちのわ" },
			damage: "10×",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [{ type: "normal" }],
	rarity: "Promo",
	dexId: [25],
}

export default card
