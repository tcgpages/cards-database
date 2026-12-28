import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "バルジーナ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 90,
	types: ["Darkness"],

	description: { ja: "空から 地上を 観察して 弱った 獲物に 襲いかかる。 骨で 着飾る 習性。" },
	stage: "Stage1",
	evolveFrom: { ja: "バルチャイ" },

	attacks: [
		{
			name: { ja: "ボーンラッシュ" },
			damage: "30×",
			cost: ["Darkness"],
			effect: { ja: "ウラが出るまでコインを投げ続け、オモテの数×30ダメージ。" },
		},
		{
			name: { ja: "あくのはどう" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "自分のポケモンについている悪エネルギーの合計×10ダメージを追加。" },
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
				cardmarket: 569284,
				tcgplayer: 601402,
			},
		},
	],
	rarity: "Common",
	dexId: [630],
}

export default card
