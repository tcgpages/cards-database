import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ドードリオ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "３つの 頭が 見ている前で わずかでも すきを 見せると クチバシで 激しく つつかれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ドードー" },

	attacks: [
		{
			name: { ja: "いかり" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "このポケモンにのっているダメカンの数×10ダメージを追加。" },
		},
		{
			name: { ja: "がむしゃら" },
			damage: "50+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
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
				cardmarket: 564474,
				tcgplayer: 603157,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564474,
				tcgplayer: 603157,
			},
		},
	],
	rarity: "Common",
	dexId: [85],
}

export default card
