import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーン" },
	illustrator: "sui",
	category: "Pokemon",
	hp: 100,
	types: ["Fire"],

	description: { ja: "腕の先から 摂氏２０００度の 火の玉を 撃ちだすとき 体は 熱のため ほのかに 白くなる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブーバー" },

	attacks: [
		{
			name: { ja: "マグマパンチ" },
			damage: 20,
			cost: ["Fire"],
		},
		{
			name: { ja: "ほのおのうず" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567909 },
		},
	],
	rarity: "None",
	dexId: [467],
}

export default card
