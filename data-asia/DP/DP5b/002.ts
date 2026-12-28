import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "クサイハナ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "くちから たれている ミツは ２キロ はなれていても はなが まがるほど もうれつに くさい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナゾノクサ" },
	level: 22,

	attacks: [
		{
			name: { ja: "ねむりごな" },
			damage: 20,
			cost: ["Grass"],
			effect: { ja: "相手をねむりにする。" },
		},
		{
			name: { ja: "やつあたり" },
			cost: ["Grass", "Colorless"],
			effect: { ja: "ダメージカウンターがのっていない相手のポケモン1匹に、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698312,
				tcgplayer: 606968,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698312,
				tcgplayer: 606968,
			},
		},
	],
	rarity: "Common",
	dexId: [44],
}

export default card
