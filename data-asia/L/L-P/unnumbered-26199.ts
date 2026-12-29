import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "幻影のゾロア" },
	illustrator: "2010 Pikachu Project",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ぞろぞろアタック" },
			damage: "10×",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分の場のポケモンの数ぶんコインを投げ、オモテ×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [{ type: "normal" }],
	rarity: "Promo",
	dexId: [570],
}

export default card
