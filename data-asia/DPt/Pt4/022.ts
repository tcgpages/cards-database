import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "オムナイト" },
	illustrator: "Aya Kusube",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "かいの化石" },
	level: 38,

	attacks: [
		{
			name: { ja: "もってくる" },
			cost: ["Water"],
			effect: { ja: "自分の山札からカードを3枚引く。" },
		},
		{
			name: { ja: "くすぐる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676155,
				tcgplayer: 607700,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676155 },
		},
	],
	rarity: "Common",
	dexId: [138],
}

export default card
