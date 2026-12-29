import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "ロゼリア" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "グロウアップ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "ねむりごな" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784327,
				tcgplayer: 612986,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784327 },
		},
	],
	rarity: "Holo Rare",
	dexId: [315],
}

export default card
