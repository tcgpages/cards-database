import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ハネッコ" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手を「ねむり」状態にする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613710,
				cardmarket: 571218,
			},
		},
	],
	rarity: "Promo",
	dexId: [187],
}

export default card
