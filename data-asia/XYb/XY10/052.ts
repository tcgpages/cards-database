import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "プリン" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Fairy"],

	description: { ja: "大きく 体を ふくらませてから 歌う 子守歌は いつもより 長くて ぜったいに 眠くなる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "はたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562994,
				tcgplayer: 602936,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562994 },
		},
	],
	rarity: "Common",
	dexId: [39],
}

export default card
