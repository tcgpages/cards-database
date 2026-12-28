import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ウォーグル" },
	illustrator: "Kyoko Umemoto",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "仲間のため 危険を かえりみず 戦う。 自動車を つかんだまま 大空を 舞う ことが できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ワシボン" },

	attacks: [
		{
			name: { ja: "おそいかかる" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、50ダメージを追加。" },
		},
		{
			name: { ja: "フリーフォール" },
			damage: "120-",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンのにげるために必要なエネルギーの数×20ダメージぶん、このワザのダメージは小さくなる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562606,
				tcgplayer: 603271,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562606 },
		},
	],
	rarity: "Uncommon",
	dexId: [628],
}

export default card
