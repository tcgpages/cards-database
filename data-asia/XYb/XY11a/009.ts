import { Card } from "../../../interfaces"
import Set from "../XY11a"

const card: Card = {
	set: Set,
	name: { ja: "カエンジシ" },
	illustrator: "Yumi",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "摂氏６０００度の 息を 吐き出し 激しく 相手を 威嚇する。 メスが 群れの 子供を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "シシコ" },

	attacks: [
		{
			name: { ja: "ニトロチャージ" },
			damage: 60,
			cost: ["Fire", "Colorless"],
			effect: { ja: "自分の山札から炎エネルギーを1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "やきつくす" },
			damage: 90,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "ダメージを与える前に、相手のバトルポケモンについている「ポケモンのどうぐ」をトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562627,
				tcgplayer: 603242,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 562627 },
		},
	],
	rarity: "Rare",
	dexId: [668],
}

export default card
