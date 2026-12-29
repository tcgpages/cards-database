import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "テールナー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 80,
	types: ["Fire"],

	description: { ja: "木の枝を 尻尾に 挿している。 尻尾の 毛の 摩擦熱で 枝に 火をつけて 戦う。" },
	stage: "Stage1",
	evolveFrom: { ja: "フォッコ" },

	attacks: [
		{
			name: { ja: "ひをふく" },
			damage: "20+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
		{
			name: { ja: "ほのおのしっぽ" },
			damage: 60,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564562,
				tcgplayer: 606184,
			},
		},
	],
	rarity: "None",
	dexId: [654],
}

export default card
