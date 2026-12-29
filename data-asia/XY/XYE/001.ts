import { Card } from "../../../interfaces"
import Set from "../XYE"

const card: Card = {
	set: Set,
	name: { ja: "ガーディ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "自分より 強くて 大きな 相手にも 恐れずに 立ち向かう 勇敢で 頼もしい 性格。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かみつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563450,
				tcgplayer: 605278,
			},
		},
	],
	rarity: "None",
	dexId: [58],
}

export default card
