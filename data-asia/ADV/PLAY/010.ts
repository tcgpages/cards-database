import { Card } from "../../../interfaces"
import Set from "../PLAY"

const card: Card = {
	set: Set,
	name: { ja: "フリーザーex" },
	illustrator: "Nakaoka",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Basic",
	suffix: "ex",

	attacks: [
		{
			name: { ja: "アイスギフト" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ひょうけつのつばさ" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をねむりにする。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "cosmos",
			thirdParty: {
				tcgplayer: 613913,
				cardmarket: 570937,
			},
		},
	],
	rarity: "Promo",
	dexId: [144],
}

export default card
