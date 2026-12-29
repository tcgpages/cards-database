import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "スワンナ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "夜明けと ともに スワンナたちは 踊りはじめる。 真ん中で 踊る スワンナが 群れの リーダー。" },
	stage: "Stage1",
	evolveFrom: { ja: "コアルヒー" },

	attacks: [
		{
			name: { ja: "フェザーダンス" },
			cost: ["Colorless"],
			effect: { ja: "次の自分の番、このポケモンが使うワザのダメージは「+40」される。" },
		},
		{
			name: { ja: "アクアリング" },
			damage: 40,
			cost: ["Water", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570006,
				tcgplayer: 600834,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570006,
				tcgplayer: 600834,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [581],
}

export default card
