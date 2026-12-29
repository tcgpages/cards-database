import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーン" },
	illustrator: "PLANETA",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "腕の 先から 摂氏２０００度の 火の玉を 発射する。 火山の 火口を 住処にする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ブーバー" },

	attacks: [
		{
			name: { ja: "ニトロチャージ" },
			damage: 30,
			cost: ["Fire"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ツインボンバー" },
			damage: "80+",
			cost: ["Fire", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチに「エレキブル」がいるなら、80ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564066,
				tcgplayer: 603501,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564066 },
		},
	],
	rarity: "Uncommon",
	dexId: [467],
}

export default card
