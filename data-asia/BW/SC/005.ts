import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "アチャモ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "体内で 炎が 燃えているので 抱きしめると とても 温かい。 １０００度の 火の玉を 飛ばす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Fire"],
		},
		{
			name: { ja: "ひだね" },
			damage: 20,
			cost: ["Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567603,
				tcgplayer: 602846,
			},
		},
	],
	rarity: "Common",
	dexId: [255],
}

export default card
