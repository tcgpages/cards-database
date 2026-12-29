import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ヨクバリス" },
	illustrator: "Jerky",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "体の 約２倍の 長さの 尻尾で 木から 落とした 木の実を ごっそり 包んで 持ち去るぞ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホシガリス" },

	attacks: [
		{
			name: { ja: "ごうよくテール" },
			damage: 60,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分の山札を2枚引く。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801361,
				tcgplayer: 630272,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [820],
}

export default card
