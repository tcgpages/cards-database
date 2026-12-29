import { Card } from "../../../interfaces"
import Set from "../XY5a"

const card: Card = {
	set: Set,
	name: { ja: "マグカルゴ" },
	illustrator: "Shigenori Negishi",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "体は いつも 波打っていて 溶岩のように 熱い。 ときどき 殻から 火の粉が漏れる。" },
	stage: "Stage1",
	evolveFrom: { ja: "マグマッグ" },

	attacks: [
		{
			name: { ja: "はじけるほのお" },
			damage: 20,
			cost: ["Fire"],
			effect: { ja: "相手のベンチポケモンを2匹選び、そのポケモンにも、それぞれ20ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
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

	retreat: 4,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563849,
				tcgplayer: 603675,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563849,
				tcgplayer: 603675,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [219],
}

export default card
