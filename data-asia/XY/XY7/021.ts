import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 130,
	types: ["Water"],

	description: { ja: "めったに 姿を 現さないが ひとたび 暴れ出すと 大きな 都市が 壊滅するときもある。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Θ（シータ）ダブル" },
			effect: { ja: "このポケモンは、「ポケモンのどうぐ」を2枚までつけられる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ぎゃくしゅう" },
			damage: "30+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のベンチの「コイキング」全員にのっているダメカンの数×30ダメージを追加。" },
		},
		{
			name: { ja: "あばれる" },
			damage: "100+",
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。ウラなら、このポケモンにも30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563533,
				tcgplayer: 603932,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 563533 },
		},
	],
	rarity: "Rare",
	dexId: [130],
}

export default card
