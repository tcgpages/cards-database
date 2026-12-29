import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ダゲキ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],

	description: { ja: "ダゲキが 修業する 山から 大岩や 大木に こぶしを 打ちつける 音が 聞こえてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ローキック" },
			damage: 20,
			cost: ["Fighting"],
		},
		{
			name: { ja: "せいけんづき" },
			damage: 40,
			cost: ["Fighting", "Fighting"],
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570023,
				tcgplayer: 600827,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570023,
				tcgplayer: 600827,
			},
		},
	],
	rarity: "Common",
	dexId: [539],
}

export default card
