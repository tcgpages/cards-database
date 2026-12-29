import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "グライガー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "ねらった 獲物に はりついて 驚き戸惑っている あいだに しっぽの トゲを 刺しこんでくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 10,
			cost: ["Fighting"],
		},
		{
			name: { ja: "じごくづき" },
			damage: 20,
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568663,
				tcgplayer: 601556,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568663,
				tcgplayer: 601556,
			},
		},
	],
	rarity: "Common",
	dexId: [207],
}

export default card
