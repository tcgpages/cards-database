import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ポリゴン2" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "惑星開発用の プログラムが インストールされている。 真空の 宇宙でも 活動できるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ポリゴン" },

	attacks: [
		{
			name: { ja: "かくばる" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "トライアタック" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563577,
				tcgplayer: 603960,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563577 },
		},
	],
	rarity: "Common",
	dexId: [233],
}

export default card
