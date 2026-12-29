import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ケンホロウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "オスは 頭の 飾りを 揺らして 相手を 威嚇する。 メスの 飛行能力は オスを 上回る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハトーボー" },

	attacks: [
		{
			name: { ja: "そらをとぶ" },
			damage: 50,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "カッターウインド" },
			damage: 70,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570033,
				tcgplayer: 600840,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570033,
				tcgplayer: 600840,
			},
		},
	],
	rarity: "Common",
	dexId: [521],
}

export default card
