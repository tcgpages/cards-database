import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ムーランド" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 140,
	types: ["Colorless"],

	description: { ja: "長い 体毛に 包まれると 冬山でも 一晩 平気なほど 暖かく とても 心地よい。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハーデリア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ばんけん" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手は手札から「サポート」を出して使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ワイルドタックル" },
			damage: 90,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568501,
				tcgplayer: 601649,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 568501,
				tcgplayer: 601649,
			},
		},
	],
	rarity: "Rare",
	dexId: [508],
}

export default card
