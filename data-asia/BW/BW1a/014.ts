import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "バスラオ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "赤と 青の バスラオは すぐに ケンカするほど 仲が 悪い。 とても 乱暴な ポケモン。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "じたばた" },
			damage: "10×",
			cost: ["Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージ。" },
		},
		{
			name: { ja: "いのちがけ" },
			damage: 80,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてウラなら、このポケモンにも80ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570004,
				tcgplayer: 600789,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570004,
				tcgplayer: 600789,
			},
		},
	],
	rarity: "Common",
	dexId: [550],
}

export default card
