import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ヒノヤコマ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 70,
	types: ["Fire"],

	description: { ja: "お腹の 炎袋の 火力が 強まるほど 速く 飛べるが 点火するまで 時間が かかる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤヤコマ" },

	attacks: [
		{
			name: { ja: "つつきおとす" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563622,
				tcgplayer: 603829,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563622,
				tcgplayer: 603829,
			},
		},
	],
	rarity: "Common",
	dexId: [662],
}

export default card
