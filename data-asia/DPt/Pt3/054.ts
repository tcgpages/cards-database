import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "マンキー" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 50,
	types: ["Fighting"],
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "ジョルトパンチ" },
			damage: "10+",
			cost: ["Fighting"],
			effect: { ja: "相手が「ポケモンLV.X」なら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677605,
				tcgplayer: 607381,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 677605 },
		},
	],
	rarity: "Common",
	dexId: [56],
}

export default card
