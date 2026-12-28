import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "ミルホッグ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "体内の 発光物質で 目玉や 体を 光らせ 襲ってきた 敵を ひるませる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミネズミ" },

	attacks: [
		{
			name: { ja: "もちものけんさ" },
			cost: ["Colorless"],
			effect: { ja: "相手の手札を見て、その中のグッズを1枚選び、相手の山札にもどす。そして山札を切る。" },
		},
		{
			name: { ja: "よくかみくだく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数ぶん、相手のバトルポケモンについているエネルギーを選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564135,
				tcgplayer: 603542,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564135 },
		},
	],
	rarity: "Common",
	dexId: [505],
}

export default card
