import { Card } from "../../../interfaces"
import Set from "../SGG"

const card: Card = {
	set: Set,
	name: { ja: "モルペコ" },
	illustrator: "Teeziro",
	category: "Pokemon",
	hp: 50,
	types: ["Darkness"],

	description: { ja: "空腹ホルモンで 性質が 変化。 お腹が 満たされるまで 悪の 限りを つくす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ふまんばくはつ" },
			damage: "30×",
			cost: ["Darkness"],
			effect: { ja: "このポケモンにのっているダメカンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564244,
				tcgplayer: 593918,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [877],
}

export default card
