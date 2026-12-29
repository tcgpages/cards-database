import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ライチュウ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "電気が たまってくると 筋肉が 刺激され いつもより 攻撃的に なってしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "エレキボール" },
			damage: 80,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601907,
				cardmarket: 552504,
			},
		},
	],
	rarity: "Promo",
	dexId: [26],
}

export default card
