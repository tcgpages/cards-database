import { Card } from "../../../interfaces"
import Set from "../XY10"

const card: Card = {
	set: Set,
	name: { ja: "ファイヤー" },
	illustrator: "OOYAMA",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "伝説の とりポケモンの １匹。 ファイヤーが 姿を 見せると 春が 訪れると 言われている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "フレアバード" },
			damage: "80+",
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、40ダメージを追加してよい。その場合、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562950,
				tcgplayer: 602892,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562950 },
		},
	],
	rarity: "Uncommon",
	dexId: [146],
}

export default card
