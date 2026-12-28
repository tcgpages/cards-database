import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "シビビール" },
	illustrator: "match",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "食欲 旺盛な ポケモン。 獲物を 見つけると 襲いかかり 電気で しびれさせてから 食べる。" },
	stage: "Stage1",
	evolveFrom: { ja: "シビシラス" },

	attacks: [
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "バリバリかいてん" },
			damage: "30×",
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "コインを4回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563791,
				tcgplayer: 603741,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563791,
				tcgplayer: 603741,
			},
		},
	],
	rarity: "Common",
	dexId: [603],
}

export default card
