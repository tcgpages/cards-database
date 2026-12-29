import { Card } from "../../../interfaces"
import Set from "../PCG10"

const card: Card = {
	set: Set,
	name: { ja: "カブト" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],
	stage: "Stage1",
	evolveFrom: { ja: "なにかの化石" },

	attacks: [
		{
			name: { ja: "しんかそくせい" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「進化カード」を1枚選び出し、相手プレイヤーに見せてから、手札に加える。その後、その山札を切る。" },
		},
		{
			name: { ja: "ダブルひっかき" },
			damage: "20×",
			cost: ["Fighting", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 765721 },
		},
		{
			type: "normal",
			subtype: "unlimited",
			thirdParty: { cardmarket: 765721 },
		},
	],
	rarity: "Common",
	dexId: [140],
}

export default card
