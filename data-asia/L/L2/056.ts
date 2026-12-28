import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "ドードー" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 50,
	types: ["Colorless"],

	description: { ja: "2つの あたまを じゅんばんに じょうげ させることで はしるときの あんていかんが アップする。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダブルヘッドバッド" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、1回でもウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669058,
				tcgplayer: 608850,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669058 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669058 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669058 },
		},
	],
	rarity: "Common",
	dexId: [84],
}

export default card
