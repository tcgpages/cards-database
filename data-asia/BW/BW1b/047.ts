import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ウォーグル" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 100,
	types: ["Colorless"],

	description: { ja: "勇猛果敢な 大空の戦士。 体の 傷が 多いほど 仲間から 尊敬されるという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワシボン" },

	attacks: [
		{
			name: { ja: "つばさでうつ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "ブレイブバード" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569981,
				tcgplayer: 600847,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569981,
				tcgplayer: 600847,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [628],
}

export default card
