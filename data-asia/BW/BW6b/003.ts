import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ストライク" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 70,
	types: ["Grass"],

	description: { ja: "両手の 鋭い カマは 硬いものを 切れば切るほど さらに 切れ味を 増していく。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "するどいカマ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568386,
				tcgplayer: 601627,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 568386 },
		},
	],
	rarity: "Common",
	dexId: [123],
}

export default card
