import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン LV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 130,
	types: ["Fighting"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ヒポポタス" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "サンドリセット" },
			effect: {
				ja: "対戦中に1回だけ、自分の番に使える。おたがいのプレイヤーは、それぞれ、自分の場のポケモン以外のカードをすべて山札にもどす（場に出ている「サポーター」はのぞく）。その後、山札を切る。この対戦中に、すでに自分のポケモンの「サンドリセット」を使っていたなら、このパワーは使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ダブルシュート" },
			cost: ["Fighting", "Fighting", "Colorless", "Colorless"],
			effect: { ja: "自分の闘エネルギーを2個トラッシュし、相手のベンチポケモン2匹に、それぞれ40ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 678136 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678136 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [450],
}

export default card
