import { Card } from "../../../interfaces"
import Set from "../CP4"

const card: Card = {
	set: Set,
	name: { ja: "メガルカリオEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Fighting"],
	stage: "MEGA",
	evolveFrom: { ja: "ルカリオEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ライジングフィスト" },
			damage: 140,
			cost: ["Fighting", "Fighting", "Fighting"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 562754 },
		},
	],
	rarity: "None",
	dexId: [448],
}

export default card
