import { Card } from "../../../interfaces"
import Set from "../DP5a"

const card: Card = {
	set: Set,
	name: { ja: "メノクラゲ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 50,
	types: ["Water"],

	description: { ja: "からだの ほとんどが すいぶん。 すいしょうのような めだまから ふしぎな ビームを はっしゃする。" },
	stage: "Basic",
	level: 16,

	attacks: [
		{
			name: { ja: "クリスタルバリア" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザのダメージや効果を受けない。" },
		},
		{
			name: { ja: "ふしぎなビーム" },
			cost: ["Water"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698470,
				tcgplayer: 606934,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698470,
				tcgplayer: 606934,
			},
		},
	],
	rarity: "Common",
	dexId: [72],
}

export default card
