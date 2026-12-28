import { Card } from "../../../interfaces"
import Set from "../ADV4"

const card: Card = {
	set: Set,
	name: { ja: "マグマ団のザングース" },
	illustrator: "Zu-Ka",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],
	stage: "Basic",

	attacks: [
		{
			name: { ja: "なかまをよぶ" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "チームプレイ" },
			damage: "10×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいの場の「マグマ団のポケモン」の数×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784263 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 784263 },
		},
	],
	rarity: "Rare",
	dexId: [335],
}

export default card
