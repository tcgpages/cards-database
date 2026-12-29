import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "そらをとぶピカチュウ" },
	illustrator: "Toshinao Aoki",
	category: "Pokemon",
	hp: 40,
	types: ["Lightning"],

	description: { ja: "空を 飛ぶことに よって 自らの 弱点を 克服した ピカチュウだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 10,
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "そらをとぶ" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602196,
				cardmarket: 552559,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
