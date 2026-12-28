import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "シャワーズ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "オーロラビーム" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "アクアソニック" },
			damage: 50,
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の抵抗力に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784224,
				tcgplayer: 612848,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784224 },
		},
	],
	rarity: "Holo Rare",
	dexId: [134],
}

export default card
