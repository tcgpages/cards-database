import { Card } from "../../../interfaces"
import Set from "../DPt-P"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Natsumi Nishiyama",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "さばきのつぶて" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のエネルギーをすべてトラッシュし、相手のベンチポケモン全員にも、それぞれ10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [{ type: "normal" }],
	rarity: "Promo",
	dexId: [493],
}

export default card
