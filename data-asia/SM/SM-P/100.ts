import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "アローラ ライチュウ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 110,
	types: ["Lightning"],

	description: { ja: "アローラ地方 でのみ この姿に 進化する。 その要因の ひとつが 餌であると 研究家は 語る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ピカチュウ" },

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージ追加。" },
		},
		{
			name: { ja: "エレキサーフ" },
			damage: 70,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598177,
				cardmarket: 468874,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [26],
}

export default card
