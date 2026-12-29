import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "ハクリュー" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "ぜんしんが オーラに つつまれるとき まわりの てんきが いっぺんする。 うみや みずうみに すむという。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミニリュウ" },
	level: 31,

	attacks: [
		{
			name: { ja: "まきつく" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
		{
			name: { ja: "つきあげる" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Colorless", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698501,
				tcgplayer: 606895,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698501,
				tcgplayer: 606895,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [148],
}

export default card
