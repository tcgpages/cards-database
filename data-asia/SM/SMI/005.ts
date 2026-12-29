import { Card } from "../../../interfaces"
import Set from "../SMI"

const card: Card = {
	set: Set,
	name: { ja: "カエンジシ" },
	illustrator: "Hasuno",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],

	description: { ja: "摂氏６０００度の 息を 吐き出し 激しく 相手を 威嚇する。 メスが 群れの 子供を 守る。" },
	stage: "Stage1",
	evolveFrom: { ja: "シシコ" },

	attacks: [
		{
			name: { ja: "かみくだく" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーを、1個トラッシュする。" },
		},
		{
			name: { ja: "ヒートブラスト" },
			damage: 90,
			cost: ["Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564845,
				tcgplayer: 596675,
			},
		},
	],
	regulationMark: "B",
	rarity: "None",
	dexId: [668],
}

export default card
