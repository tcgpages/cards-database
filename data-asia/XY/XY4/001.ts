import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "コンパン" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "小さな 目が たくさん 集まって 大きな 目に なっている。 夜になると 明かりに 集まる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しびれごな" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563959,
				tcgplayer: 603633,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563959 },
		},
	],
	rarity: "Common",
	dexId: [48],
}

export default card
