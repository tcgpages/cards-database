import { Card } from "../../../interfaces"
import Set from "../LL"

const card: Card = {
	set: Set,
	name: { ja: "マネネ" },
	illustrator: "Noriko Hotta",
	category: "Pokemon",
	hp: 30,
	types: ["Psychic"],
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "てんしのねがお" },
			effect: { ja: "このポケモンは、ねむりならワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ねぼけロスト" },
			cost: [],
			effect: { ja: "相手の山札を上から1枚、ロストゾーンにおく。このポケモンをねむりにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 668950 },
		},
	],
	rarity: "Uncommon",
	dexId: [439],
}

export default card
