import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "アサナン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Psychic"],
	stage: "Basic",
	level: 22,

	attacks: [
		{
			name: { ja: "サイコショット" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "からてチョップ" },
			damage: "30-",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "このワザのダメージは、自分のダメージカウンター×10ダメージぶん、小さくなる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677590,
				tcgplayer: 607382,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 677590,
				tcgplayer: 607382,
			},
		},
	],
	rarity: "Common",
	dexId: [307],
}

export default card
