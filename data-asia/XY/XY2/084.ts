import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "ガルーラEX" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 180,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "トリプルドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を3枚引く。" },
		},
		{
			name: { ja: "おやこキック" },
			damage: "70+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564387,
				tcgplayer: 603365,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 564387 },
		},
	],
	rarity: "Ultra Rare",
	dexId: [115],
}

export default card
