import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ケンホロウ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 130,
	types: ["Colorless"],

	description: { ja: "オスは 頭に 飾りを 持つ。 トレーナー 以外の 人には けっして 懐かない 性質。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハトーボー" },

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "30+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "らんきりゅう" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいのポケモン全員についているすべてのカードを、持ち主の山札にもどす。そして、それぞれ山札を切る。" },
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
				cardmarket: 563675,
				tcgplayer: 603884,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563675,
				tcgplayer: 603884,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [521],
}

export default card
