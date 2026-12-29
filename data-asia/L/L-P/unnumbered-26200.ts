import { Card } from "../../../interfaces"
import Set from "../L-P"

const card: Card = {
	set: Set,
	name: { ja: "幻影のゾロアーク" },
	illustrator: "2010 Pikachu Project",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "クライシスクロー" },
			damage: "50+",
			cost: ["Darkness", "Darkness", "Colorless"],
			effect: { ja: "相手のバトルポケモンが闘ポケモンなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [{ type: "normal" }],
	rarity: "Promo",
	dexId: [571],
}

export default card
