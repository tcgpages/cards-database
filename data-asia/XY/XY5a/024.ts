import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 100,
	types: ["Lightning"],

	description: { ja: "たてがみから 放電している。 頭上に 雷雲を 作り 稲妻を 落として 攻撃する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },

	attacks: [
		{
			name: { ja: "ライトニングターン" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンをベンチポケモンと入れ替える。" },
		},
		{
			name: { ja: "サンダーショック" },
			damage: 70,
			cost: ["Lightning", "Lightning", "Colorless"],
			effect: { ja: "このポケモンについている雷エネルギーをすべてトラッシュし、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 563858 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563858 },
		},
	],
	rarity: "Rare",
	dexId: [310],
}

export default card
