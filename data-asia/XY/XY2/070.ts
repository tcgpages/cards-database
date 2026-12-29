import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ミミロル" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "いつも まるめている 耳を 勢いよく 伸ばすと 大きな 岩も 簡単に 壊せる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とびはねる" },
			damage: 10,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564373,
				tcgplayer: 603331,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564373 },
		},
	],
	rarity: "Common",
	dexId: [427],
}

export default card
