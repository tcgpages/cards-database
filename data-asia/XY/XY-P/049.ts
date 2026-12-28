import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "カメテテ" },
	illustrator: "Kanako Eo",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "２匹の カメテテが ひとつの 岩で 暮らす。 ケンカすると どちらかが 他の 岩に 移る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "すなかけ" },
			cost: ["Fighting"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "どろかけ" },
			damage: 40,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601954,
				cardmarket: 552944,
			},
		},
	],
	rarity: "Promo",
	dexId: [688],
}

export default card
