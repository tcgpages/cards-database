import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "レアコイル" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],
	stage: "Stage1",
	evolveFrom: { ja: "コイル" },
	level: 40,

	attacks: [
		{
			name: { ja: "じばきょうしん" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "場に「スタジアム」があるなら、相手のベンチポケモン2匹にも、それぞれ20ダメージ。" },
		},
		{
			name: { ja: "じりょくかいほう" },
			damage: "40+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690626,
				tcgplayer: 608182,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690626,
				tcgplayer: 608182,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [82],
}

export default card
