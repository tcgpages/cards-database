import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "カビゴンGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "GX",

	attacks: [
		{
			name: { ja: "たおれこむ" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。" },
		},
		{
			name: { ja: "とどろくいびき" },
			damage: 180,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザは、このポケモンがねむりなら、使える。このポケモンがねむりでないなら、このワザは失敗。" },
		},
		{
			name: { ja: "ほんきをだすGX" },
			damage: 210,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンをねむりにする。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598078,
				cardmarket: 468359,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [143],
}

export default card
