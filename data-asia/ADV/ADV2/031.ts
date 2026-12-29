import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "サマヨール" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ヨマワル" },

	attacks: [
		{
			name: { ja: "ほろびのせんこく" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、すべてオモテなら、相手をきぜつさせる。" },
		},
		{
			name: { ja: "のろいさまよう" },
			cost: ["Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784405,
				tcgplayer: 613545,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784405 },
		},
	],
	rarity: "Holo Rare",
	dexId: [356],
}

export default card
