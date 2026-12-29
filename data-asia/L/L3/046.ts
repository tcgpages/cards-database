import { Card } from "../../../interfaces"
import Set from "../L3"

const card: Card = {
	set: Set,
	name: { ja: "カラカラ" },
	illustrator: "kawayoo",
	category: "Pokemon",
	hp: 40,
	types: ["Fighting"],

	description: { ja: "かなしいとき さみしいとき かぶっている ホネが ゆれて はかなく せつない おとがする。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ロンリーボーン" },
			effect: { ja: "このポケモンが受けるワザのダメージは、自分のトラッシュの「ガラガラ」の枚数×20ダメージぶん小さくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ボーンラッシュ" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテ×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 668831,
				tcgplayer: 608422,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 668831 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 668831 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 668831 },
		},
	],
	rarity: "Common",
	dexId: [104],
}

export default card
