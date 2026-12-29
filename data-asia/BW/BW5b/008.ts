import { Card } from "../../../interfaces"
import Set from "../BW5b"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーン" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "摂氏２０００度の 火の玉を 撃ち出すとき ブーバーンの 体は 熱のため ほのかに 白くなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブーバー" },

	attacks: [
		{
			name: { ja: "フレイムバリア" },
			damage: 40,
			cost: ["Fire"],
			effect: { ja: "次の相手の番、このポケモンが受けるワザのダメージは「-20」される。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 90,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 569082 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 569082 },
		},
	],
	rarity: "Uncommon",
	dexId: [467],
}

export default card
