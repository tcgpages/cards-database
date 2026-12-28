import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ローブシン" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 140,
	types: ["Fighting"],

	description: { ja: "力に 頼らず 遠心力を うまく 活かして コンクリートを 振り回す 技を 使いこなせる。" },
	stage: "Stage2",
	evolveFrom: { ja: "ドテッコツ" },

	attacks: [
		{
			name: { ja: "からげんき" },
			damage: "60+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンがどくまたはやけどなら、60ダメージを追加。" },
		},
		{
			name: { ja: "ドレインパンチ" },
			damage: 80,
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568483,
				tcgplayer: 601661,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568483,
				tcgplayer: 601661,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [534],
}

export default card
