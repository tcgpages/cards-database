import { Card } from "../../../interfaces"
import Set from "../XY2"

const card: Card = {
	set: Set,
	name: { ja: "カメテテ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 70,
	types: ["Fighting"],

	description: { ja: "２匹の カメテテが ひとつの 岩で 暮らす。 ケンカすると どちらかが 他の 岩に 移る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ダブルひっかき" },
			damage: "30×",
			cost: ["Fighting", "Fighting"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564346,
				tcgplayer: 603329,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564346,
				tcgplayer: 603329,
			},
		},
	],
	rarity: "Common",
	dexId: [688],
}

export default card
