import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ハピナス" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "ハピナスの 産む タマゴには 幸せが つまっていて ひとくち 食べると だれでも 笑顔になれる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラッキー" },

	attacks: [
		{
			name: { ja: "おうふくビンタ" },
			damage: "40×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×40ダメージ。" },
		},
		{
			name: { ja: "ナースのタマゴ" },
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモン全員のHPを、それぞれ「100」回復する。その後、このポケモンについているエネルギーを2個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601992,
				cardmarket: 553154,
			},
		},
	],
	rarity: "Promo",
	dexId: [242],
}

export default card
