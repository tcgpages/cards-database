import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "グライガー" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "顔面 めがけて 飛んでくる。 張りつかれた 獲物が 驚く あいだに 毒針を 刺しこむ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しんけいどく" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをどくとマヒにする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563641,
				tcgplayer: 603836,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563641,
				tcgplayer: 603836,
			},
		},
	],
	rarity: "Common",
	dexId: [207],
}

export default card
