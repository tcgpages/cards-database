import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ビブラーバ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],

	description: { ja: "はねを はげしく しんどうさせて ちょうおんぱを だす。にんげんも ずつうを おこすほど きょうりょく。" },
	stage: "Stage1",
	evolveFrom: { ja: "ナックラー" },
	level: 37,

	attacks: [
		{
			name: { ja: "すなかぜ" },
			cost: ["Fighting"],
			effect: { ja: "相手のポケモン全員に、それぞれ10ダメージ。" },
		},
		{
			name: { ja: "はかいこうせん" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+20" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698854,
				tcgplayer: 605995,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698854,
				tcgplayer: 605995,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [329],
}

export default card
