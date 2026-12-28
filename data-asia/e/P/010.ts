import { Card } from "../../../interfaces"
import Set from "../P"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "せいなるつばさ" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げ、「うら」なら、このワザのダメージは「20」になる。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 613709,
				cardmarket: 571191,
			},
		},
	],
	rarity: "Promo",
	dexId: [250],
}

export default card
