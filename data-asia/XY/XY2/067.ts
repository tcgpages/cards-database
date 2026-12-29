import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "オタチ" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "見張り役は 鋭く 鳴いたり 尻尾で 地面を たたいたりして 仲間に 危険を 知らせる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ひっかく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しっぽでたたく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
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
				cardmarket: 564370,
				tcgplayer: 603400,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564370 },
		},
	],
	rarity: "Common",
	dexId: [161],
}

export default card
