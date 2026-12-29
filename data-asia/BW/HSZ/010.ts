import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "フタチマル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "流れるような 太刀さばきで ２枚の ホタチを あつかう 技は 厳しい 修業によって 身につける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミジュマル" },

	attacks: [
		{
			name: { ja: "みずかけ" },
			damage: 20,
			cost: ["Water"],
		},
		{
			name: { ja: "たきのぼり" },
			damage: 50,
			cost: ["Water", "Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 714529,
				cardmarket: 568897,
			},
		},
	],
	rarity: "None",
	dexId: [502],
}

export default card
