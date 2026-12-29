import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "リリーラ" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],
	stage: "Stage1",
	evolveFrom: { ja: "ねっこの化石" },

	attacks: [
		{
			name: { ja: "おどろかす" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "相手の手札から、オモテを見ないでカードを1枚選び出し、そのカードを見る。その後、そのカードを相手の山札にもどし、その山札を切る。" },
		},
		{
			name: { ja: "ようかいえき" },
			damage: 40,
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 765679,
				tcgplayer: 609243,
			},
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765679 },
		},
	],
	rarity: "Common",
	dexId: [345],
}

export default card
