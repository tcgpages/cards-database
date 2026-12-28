import { Card } from "../../../interfaces"
import Set from "../DP4a"

const card: Card = {
	set: Set,
	name: { ja: "ドゴーム" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "おおごえの しょうげきはで トラックを ひっくりかえしてしまう。 あしを ふみならして パワーアップ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゴニョニョ" },
	level: 31,

	attacks: [
		{
			name: { ja: "じゅうていおん" },
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、20ダメージ。" },
		},
		{
			name: { ja: "ふみつけ" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698713,
				tcgplayer: 606771,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698713,
				tcgplayer: 606771,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [294],
}

export default card
