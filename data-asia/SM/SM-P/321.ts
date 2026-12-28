import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "メルタン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "とろりと 溶けた 鋼の 体。 地中の 鉄分や 金属を 溶かして 吸収する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はがねとかし" },
			damage: "10+",
			cost: ["Metal"],
			effect: { ja: "相手のバトルポケモンが鋼ポケモンなら、40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598398,
				cardmarket: 470164,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [808],
}

export default card
