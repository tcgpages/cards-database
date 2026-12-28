import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ムックル" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "むしポケモンを ねらって 野山を 大勢の 群れで 飛び回る。 鳴き声が とても やかましい。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むれをよぶ" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「ムックル」を好きなだけ選び、ベンチに出す。そして山札を切る。" },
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
				cardmarket: 563434,
				tcgplayer: 604120,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563434 },
		},
	],
	rarity: "Common",
	dexId: [396],
}

export default card
