import { Card } from "../../../interfaces"
import Set from "../ADV5"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 100,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },

	attacks: [
		{
			name: { ja: "スプラッシュ" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
		{
			name: { ja: "ふしぎなはどう" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手のダメージカウンターを3個とりのぞく。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 784022 },
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784022,
				tcgplayer: 612505,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [350],
}

export default card
