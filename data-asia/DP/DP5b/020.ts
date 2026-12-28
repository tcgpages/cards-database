import { Card } from "../../../interfaces"
import Set from "../DP5b"

const card: Card = {
	set: Set,
	name: { ja: "レントラー" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "Stage2",
	evolveFrom: { ja: "ルクシオ" },
	level: 51,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "とうそうしん" },
			effect: { ja: "相手の場に「ポケモンLV.X」がいるなら、このポケモンが使うワザの、バトルポケモンに与えるダメージは、すべて「+50」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "プラズマ" },
			damage: 40,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュの雷エネルギーを1枚、自分につける。" },
		},
		{
			name: { ja: "ショックボルト" },
			damage: 100,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "自分の雷エネルギーをすべてトラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698358,
				tcgplayer: 606980,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698358,
				tcgplayer: 606980,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [405],
}

export default card
