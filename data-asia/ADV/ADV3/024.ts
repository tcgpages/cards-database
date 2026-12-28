import { Card } from "../../../interfaces"
import Set from "../ADV3"

const card: Card = {
	set: Set,
	name: { ja: "モココ" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "メリープ" },

	attacks: [
		{
			name: { ja: "エナジーリコール" },
			cost: ["Lightning"],
			effect: { ja: "自分のトラッシュから基本エネルギーを2枚まで選び出し、自分につける。" },
		},
		{
			name: { ja: "ピッカリだま" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784344 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784344,
				tcgplayer: 612990,
			},
		},
	],
	rarity: "Rare",
	dexId: [180],
}

export default card
