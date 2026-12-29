import { Card } from "../../../interfaces"
import Set from "../XY1a"

const card: Card = {
	set: Set,
	name: { ja: "コフーライ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "しげみの 陰に 隠れて 暮らす。 敵に 襲われると 体の 毛を 鋭く 逆立てて 威嚇する。" },
	stage: "Stage1",
	evolveFrom: { ja: "コフキムシ" },

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "しびれごな" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564497,
				tcgplayer: 603085,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564497,
				tcgplayer: 603085,
			},
		},
	],
	rarity: "Common",
	dexId: [665],
}

export default card
