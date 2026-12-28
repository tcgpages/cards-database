import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "ルチャブル" },
	illustrator: "miki kudo",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "翼を 使い 空中で 姿勢を コントロール。 防ぎにくい 頭上から 攻撃を 仕掛ける。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "でたとこサイクロン" },
			effect: { ja: "この特性は、このカードを手札からベンチに出したとき、1回使える。相手のバトルポケモンをベンチポケモンと入れ替える（バトル場に出すポケモンは相手が選ぶ）。" },
		},
	],

	attacks: [
		{
			name: { ja: "アクロバット" },
			damage: "20+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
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
				cardmarket: 562607,
				tcgplayer: 603283,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562607 },
		},
	],
	rarity: "Common",
	dexId: [701],
}

export default card
