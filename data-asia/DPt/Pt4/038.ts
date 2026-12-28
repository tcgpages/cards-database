import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "ルクシオ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "コリンク" },
	level: 25,

	attacks: [
		{
			name: { ja: "キック" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ほうでん" },
			damage: "40×",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の雷エネルギーをすべてトラッシュし、トラッシュしたエネルギーの枚数ぶんコインを投げ、オモテ×40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676171,
				tcgplayer: 607693,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 676171 },
		},
	],
	rarity: "Uncommon",
	dexId: [404],
}

export default card
