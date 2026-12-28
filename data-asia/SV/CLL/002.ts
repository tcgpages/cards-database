import { Card } from "../../../interfaces"
import Set from "../CLL"

const card: Card = {
	set: Set,
	name: { ja: "リザード" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒトカゲ" },

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 50,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 744593,
				tcgplayer: 591910,
			},
		},
	],
	rarity: "None",
	dexId: [5],
}

export default card
