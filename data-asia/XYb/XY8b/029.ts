import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ムウマ" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],

	description: { ja: "夜中に 人の 泣き叫ぶような 鳴き声を 出して みんなを 驚かせる いたずら好き。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "のろう" },
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンにダメカンを2個のせる。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563412,
				tcgplayer: 604100,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563412,
				tcgplayer: 604100,
			},
		},
	],
	rarity: "Common",
	dexId: [200],
}

export default card
