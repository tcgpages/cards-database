import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ロトム" },
	illustrator: "Mizue",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "プラズマで できた 体を 持つ。 電化製品に 潜りこみ 悪さを することで 知られている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "エレキボール" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "いたずらでんき" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数ぶん、相手の手札からオモテを見ないでカードを選ぶ。その後、そのカードを見てから相手の山札にもどし、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563541,
				tcgplayer: 603970,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563541 },
		},
	],
	rarity: "Common",
	dexId: [479],
}

export default card
