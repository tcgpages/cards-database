import { Card } from "../../../interfaces"
import Set from "../S-P"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオV" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 210,
	types: ["Fighting"],
	stage: "Basic",
	suffix: "V",

	attacks: [
		{
			name: { ja: "クラッシュパンチ" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについている特殊エネルギーを1個選び、トラッシュする。" },
		},
		{
			name: { ja: "せんぷうきゃく" },
			damage: 120,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 597477,
				cardmarket: 671884,
			},
		},
	],
	regulationMark: "F",
	rarity: "Promo",
	dexId: [448],
}

export default card
